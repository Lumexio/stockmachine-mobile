import * as SecureStore from 'expo-secure-store';
import { useAuthStore } from '@store/auth-store';

export const ACCESS_TOKEN_KEY = 'sm_access_token';
export const REFRESH_TOKEN_KEY = 'sm_refresh_token';

const BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? 'https://api.stockmachine.online/api/v1';

let refreshing: Promise<string> | null = null;

/**
 * One refresh for every request that got a 401 meanwhile. Only a refresh the server rejects
 * ends the session (back to Login); a network failure keeps the tokens so the app stays usable offline.
 * The offline queue is kept either way, for this user to sync after signing in again.
 */
function refreshAccessToken(): Promise<string> {
  refreshing ??= (async () => {
    const refreshToken = await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
    const res = refreshToken
      ? await fetch(`${BASE_URL}/auth/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refresh_token: refreshToken }),
        })
      : null;
    if (res && !res.ok && res.status !== 401 && res.status !== 403) {
      const error: any = new Error('Refresh failed'); // server trouble, not an expired session
      error.response = { status: res.status, data: null };
      throw error;
    }
    if (!res?.ok) {
      await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
      await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
      useAuthStore.setState({ isAuthenticated: false, user: null });
      const error: any = new Error('Session expired');
      error.response = { status: 401, data: null };
      throw error;
    }
    const { data } = await res.json();
    await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, data.access_token);
    return data.access_token as string;
  })().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

async function fetchWithInterceptor(url: string, options: RequestInit = {}, retry = false): Promise<any> {
  const token = await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
  const locationId = useAuthStore.getState().currentLocationId;
  
  const headers = new Headers(options.headers);
  headers.set('Content-Type', 'application/json');
  if (token) headers.set('Authorization', `Bearer ${token}`);
  // A caller's X-Location-Id (a queued operation's) wins over the current location.
  // 0 is "Global (All Locations)" and must be sent too.
  if (locationId != null && !headers.has('X-Location-Id')) headers.set('X-Location-Id', locationId.toString());

  const config: RequestInit = { ...options, headers };
  
  let response = await fetch(`${BASE_URL}${url}`, config);
  
  if (response.status === 401 && !retry) {
    headers.set('Authorization', `Bearer ${await refreshAccessToken()}`);
    response = await fetch(`${BASE_URL}${url}`, { ...config, headers });
  }

  if (!response.ok) {
    const error: any = new Error('Request failed');
    error.response = { status: response.status, data: await response.json().catch(() => null) };
    throw error;
  }
  
  const data = await response.json().catch(() => null);
  return { data };
}

// T is the response body type callers expect; it is not checked at runtime.
type ApiResponse<T> = Promise<{ data: T }>;

export const apiClient = {
  defaults: { baseURL: BASE_URL },
  get: <T = any>(url: string, config?: any): ApiResponse<T> => fetchWithInterceptor(url, { method: 'GET', ...config }),
  post: <T = any>(url: string, data?: any, config?: any): ApiResponse<T> => fetchWithInterceptor(url, { method: 'POST', body: JSON.stringify(data), ...config }),
  put: <T = any>(url: string, data?: any, config?: any): ApiResponse<T> => fetchWithInterceptor(url, { method: 'PUT', body: JSON.stringify(data), ...config }),
  patch: <T = any>(url: string, data?: any, config?: any): ApiResponse<T> => fetchWithInterceptor(url, { method: 'PATCH', body: JSON.stringify(data), ...config }),
  delete: <T = any>(url: string, config?: any): ApiResponse<T> => fetchWithInterceptor(url, { method: 'DELETE', ...config })
};
