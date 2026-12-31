import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';
import { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY, apiClient } from '@api/axios-client';
import { claimAccountData, clearAccountData } from './account-data';
import { unregisterFromPush } from '../notifications/push';

const BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000/api/v1';

const HAS_SEEN_WELCOME_KEY = 'sm_has_seen_welcome';
const IS_OFFLINE_KEY = 'sm_is_offline';
const LOCAL_LOCATIONS_KEY = 'sm_local_locations';
const CURRENT_LOC_ID_KEY = 'sm_current_loc_id';
// Thrown by login and register when the server ended the session while they ran; the forms show auth.sessionExpired.
export const SESSION_ENDED = 'SESSION_ENDED';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: string;
  org_id: number | null;
  photo_url?: string | null;
  account_type?: 'individual' | 'team';
  // false until the emailed code is entered; older servers omit it.
  email_verified?: boolean;
  // Date of the first "Buy the dev a coffee" payment; null or missing otherwise.
  supporter_since?: string | null;
  // Monday summary email; older servers omit it (treated as on).
  weekly_digest?: boolean;
  organization?: {
    plan_id: string;
    // Set while the organisation is on its Pro trial (plan_id reads 'pro' until then).
    trial_ends_at?: string | null;
  } | null;
}

export interface Location {
  id: number;
  name: string;
  org_id: number;
}

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  hasSeenWelcome: boolean;
  isOffline: boolean;
  pendingInviteCode: string | null;
  currentLocationId: number | null;
  locations: Location[];
  login: (email: string, password: string) => Promise<void>;
  register: (dto: {
    name: string;
    email: string;
    password: string;
    org_name?: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  setOffline: (offline: boolean) => void;
  setPendingInviteCode: (code: string | null) => void;
  processPendingInvite: (token: string) => Promise<void>;
  setHasSeenWelcome: () => void;
  loadFromStorage: () => Promise<void>;
  updateUser: (updates: Partial<AuthUser>) => void;
  setCurrentLocationId: (id: number | null) => void;
  fetchLocations: () => Promise<void>;
  addLocalLocation: (name: string) => Promise<void>;
}

const storeTokens = async (accessToken: string, refreshToken: string) => {
  await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken);
  await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken);
};

const clearTokens = async () => {
  await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
  await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  hasSeenWelcome: false,
  isOffline: false,
  pendingInviteCode: null,
  currentLocationId: null,
  locations: [],

  setCurrentLocationId: (id) => {
    if (id !== null) {
      AsyncStorage.setItem(CURRENT_LOC_ID_KEY, String(id)).catch(() => null);
    } else {
      AsyncStorage.removeItem(CURRENT_LOC_ID_KEY).catch(() => null);
    }
    set({ currentLocationId: id });
  },

  addLocalLocation: async (name) => {
    const newLoc = { id: Date.now() * -1, name, org_id: 0 };
    const state = get();
    const newLocations = [...state.locations, newLoc];
    await AsyncStorage.setItem(LOCAL_LOCATIONS_KEY, JSON.stringify(newLocations)).catch(() => null);
    await AsyncStorage.setItem(CURRENT_LOC_ID_KEY, String(newLoc.id)).catch(() => null);
    set({
      locations: newLocations,
      currentLocationId: newLoc.id
    });
  },

  fetchLocations: async () => {
    const orgId = get().user?.org_id;
    if (!orgId) return;
    try {
      // apiClient refreshes an expired access token (they last minutes, not days).
      const { data } = await apiClient.get(`/organizations/${orgId}/locations`);
      const locations = data?.data || [];
      set({ locations });
      // A stored location that is gone (deleted, or another account's) would make inventory calls 404; 0 is "all".
      const current = get().currentLocationId;
      if (current !== 0 && !locations.some((l: { id: number }) => l.id === current)) {
        get().setCurrentLocationId(locations[0]?.id ?? null);
      }
    } catch (e) {
      console.warn('Failed to fetch locations', e);
    }
  },

  setPendingInviteCode: (code) => set({ pendingInviteCode: code }),

  processPendingInvite: async (token: string) => {
    const { pendingInviteCode } = get();
    if (!pendingInviteCode) return;
    try {
      const res = await fetch(`${BASE_URL}/invitations/accept`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ code: pendingInviteCode })
      });
      if (res.ok) {
        set({ pendingInviteCode: null });
        // The token still names the old organisation; a refreshed token names the new one,
        // and the old organisation's location must not be kept.
        const refreshToken = await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
        const refreshRes = await fetch(`${BASE_URL}/auth/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refresh_token: refreshToken }),
        });
        if (refreshRes.ok) {
          const { data } = await refreshRes.json();
          token = data.access_token as string;
          await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, token);
        }
        await AsyncStorage.removeItem(CURRENT_LOC_ID_KEY);
        set({ currentLocationId: null, locations: [] });
        const meRes = await fetch(`${BASE_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (meRes.ok) {
          const { data } = await meRes.json();
          set({ user: data });
        }
      }
    } catch (e) {
      console.warn('Failed to accept pending invite on mobile', e);
    }
  },

  login: async (email, password) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(
        (err as { message?: string }).message ?? `HTTP ${res.status}`,
      );
    }
    const { data } = await res.json();
    await storeTokens(data.access_token, data.refresh_token);
    await AsyncStorage.setItem(IS_OFFLINE_KEY, 'false');
    claimAccountData(data.user.id);
    set({ user: data.user, isOffline: false });
    await get().processPendingInvite(data.access_token);
    await get().fetchLocations();
    // A refresh the server rejected (axios-client) cleared the user meanwhile; signing in now would reopen that session.
    if (!get().user) throw new Error(SESSION_ENDED);
    // Only now: the main screens must not render with an empty location list, which opened "create a location".
    set({ isAuthenticated: true });
  },

  register: async (dto) => {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(
        (err as { message?: string }).message ?? `HTTP ${res.status}`,
      );
    }
    const { data } = await res.json();
    await storeTokens(data.access_token, data.refresh_token);
    await AsyncStorage.setItem(IS_OFFLINE_KEY, 'false');
    claimAccountData(data.user.id);
    set({ user: data.user, isOffline: false });
    await get().processPendingInvite(data.access_token);
    await get().fetchLocations();
    // A refresh the server rejected (axios-client) cleared the user meanwhile; signing in now would reopen that session.
    if (!get().user) throw new Error(SESSION_ENDED);
    // Only now: the main screens must not render with an empty location list, which opened "create a location".
    set({ isAuthenticated: true });
  },

  logout: async () => {
    try {
      // Before the session ends: removing this phone's push token needs it.
      await unregisterFromPush();
      const token = await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
      if (token) {
        await fetch(`${BASE_URL}/auth/logout`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
      }
    } catch {
      // Best-effort server logout; always clear local tokens
    } finally {
      await clearTokens();
      await AsyncStorage.setItem(IS_OFFLINE_KEY, 'false');
      await AsyncStorage.removeItem(LOCAL_LOCATIONS_KEY);
      await AsyncStorage.removeItem(CURRENT_LOC_ID_KEY);
      clearAccountData();
      set({ user: null, isAuthenticated: false, isOffline: false, currentLocationId: null, locations: [] });
    }
  },

  setOffline: (offline) => {
    AsyncStorage.setItem(IS_OFFLINE_KEY, offline ? 'true' : 'false').catch(() => null);
    set({ isOffline: offline });
  },

  setHasSeenWelcome: () => {
    AsyncStorage.setItem(HAS_SEEN_WELCOME_KEY, 'true').catch(() => null);
    set({ hasSeenWelcome: true });
  },

  /** Restore session from SecureStore on app start. */
  loadFromStorage: async () => {
    try {
      // Load onboarding / offline preferences
      const seen = await AsyncStorage.getItem(HAS_SEEN_WELCOME_KEY);
      const offline = await AsyncStorage.getItem(IS_OFFLINE_KEY);
      
      const localLocsRaw = await AsyncStorage.getItem(LOCAL_LOCATIONS_KEY);
      const localLocs = localLocsRaw ? JSON.parse(localLocsRaw) : [];
      const currentLocIdRaw = await AsyncStorage.getItem(CURRENT_LOC_ID_KEY);
      const currentLocId = currentLocIdRaw ? Number(currentLocIdRaw) : null;
      
      set({
        hasSeenWelcome: seen === 'true',
        isOffline: offline === 'true',
        locations: localLocs,
        currentLocationId: currentLocId,
      });
    } catch {
      // ignore preferences load failures
    }

    const token = await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
    if (!token) return;
    try {
      // apiClient refreshes an expired access token; only a refresh the server rejects ends the session.
      const { data } = await apiClient.get('/auth/me');
      set({ user: data.data, isOffline: false });
      await get().fetchLocations();
      // Not if a rejected refresh ended the session while locations loaded.
      if (get().user) set({ isAuthenticated: true });
    } catch {
      // Network unavailable — remain unauthenticated until next online check
    }
  },


  updateUser: (updates) => set((state) => ({ user: state.user ? { ...state.user, ...updates } : null })),
}));
