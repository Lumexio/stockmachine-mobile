import { http, HttpResponse } from 'msw';
import { server } from '../test-utils/msw-server';
import { apiClient, ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from './axios-client';
import { useAuthStore } from '@store/auth-store';

const mockSecureStoreMap = new Map<string, string>();

jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(async (key: string) => mockSecureStoreMap.get(key) ?? null),
  setItemAsync: jest.fn(async (key: string, value: string) => {
    mockSecureStoreMap.set(key, value);
  }),
  deleteItemAsync: jest.fn(async (key: string) => {
    mockSecureStoreMap.delete(key);
  }),
}));

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

const user = { id: 1, name: 'A', email: 'a@x.io', role: 'owner', org_id: 10 } as any;

describe('apiClient', () => {
  beforeEach(() => {
    mockSecureStoreMap.clear();
    mockSecureStoreMap.set(ACCESS_TOKEN_KEY, 'old');
    mockSecureStoreMap.set(REFRESH_TOKEN_KEY, 'refresh');
    useAuthStore.setState({ user, isAuthenticated: true, currentLocationId: null });
  });

  test('sends location 0 ("Global (All Locations)") as a header (F-006)', async () => {
    let sent: string | null = null;
    server.use(
      http.get('*/products', ({ request }) => {
        sent = request.headers.get('X-Location-Id');
        return HttpResponse.json({ data: [] });
      }),
    );
    useAuthStore.setState({ currentLocationId: 0 });

    await apiClient.get('/products');

    expect(sent).toBe('0');
  });

  test('an expired session rejects every waiting request and returns to Login (F-007)', async () => {
    server.use(
      http.get('*/products', () => HttpResponse.json({ message: 'Unauthorized' }, { status: 401 })),
      http.get('*/categories', () => HttpResponse.json({ message: 'Unauthorized' }, { status: 401 })),
      http.post('*/auth/refresh', () => HttpResponse.json({ message: 'Invalid' }, { status: 401 })),
    );

    const results = await Promise.allSettled([apiClient.get('/products'), apiClient.get('/categories')]);

    expect(results.map((r) => r.status)).toEqual(['rejected', 'rejected']);
    expect(useAuthStore.getState().isAuthenticated).toBe(false);
    expect(mockSecureStoreMap.has(REFRESH_TOKEN_KEY)).toBe(false);
  });

  test('a refresh that fails for lack of network keeps the session', async () => {
    server.use(
      http.get('*/products', () => HttpResponse.json({ message: 'Unauthorized' }, { status: 401 })),
      http.post('*/auth/refresh', () => HttpResponse.error()),
    );

    await expect(apiClient.get('/products')).rejects.toThrow();

    expect(useAuthStore.getState().isAuthenticated).toBe(true);
    expect(mockSecureStoreMap.get(REFRESH_TOKEN_KEY)).toBe('refresh');
  });
});
