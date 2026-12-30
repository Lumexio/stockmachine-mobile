import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { apiClient } from '@api/axios-client';
import { registerForPush, unregisterFromPush, wantsPush } from './push';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  setNotificationChannelAsync: jest.fn(async () => null),
  getPermissionsAsync: jest.fn(async () => ({ status: 'undetermined' })),
  requestPermissionsAsync: jest.fn(async () => ({ status: 'granted' })),
  getExpoPushTokenAsync: jest.fn(async () => ({ data: 'ExponentPushToken[abc]' })),
  AndroidImportance: { HIGH: 4 },
}));
jest.mock('expo-constants', () => ({ expoConfig: { extra: { eas: { projectId: 'project-1' } } } }));
jest.mock('@api/axios-client', () => ({
  apiClient: { post: jest.fn(async () => ({ data: {} })), delete: jest.fn(async () => ({ data: {} })) },
}));

const notifications = Notifications as jest.Mocked<typeof Notifications>;
const api = apiClient as jest.Mocked<typeof apiClient>;

describe('push notifications', () => {
  beforeEach(async () => {
    jest.clearAllMocks();
    await AsyncStorage.clear();
    Platform.OS = 'android';
  });

  test('only owners and admins on Pro or Max are asked', () => {
    expect(wantsPush({ role: 'owner', organization: { plan_id: 'pro' } })).toBe(true);
    expect(wantsPush({ role: 'admin', organization: { plan_id: 'max' } })).toBe(true);
    expect(wantsPush({ role: 'member', organization: { plan_id: 'max' } })).toBe(false);
    expect(wantsPush({ role: 'owner', organization: { plan_id: 'free' } })).toBe(false);
    expect(wantsPush(null)).toBe(false);
  });

  test('creates the Android channel before asking, then registers the token with the app language', async () => {
    await registerForPush();

    expect(notifications.setNotificationChannelAsync.mock.invocationCallOrder[0])
      .toBeLessThan(notifications.requestPermissionsAsync.mock.invocationCallOrder[0]);
    expect(notifications.getExpoPushTokenAsync).toHaveBeenCalledWith({ projectId: 'project-1' });
    expect(api.post).toHaveBeenCalledWith('/notifications/push-tokens', { token: 'ExponentPushToken[abc]', locale: 'en' });
    expect(await AsyncStorage.getItem('sm_push_token')).toBe('ExponentPushToken[abc]');
  });

  test('registers nothing when the user declines', async () => {
    notifications.requestPermissionsAsync.mockResolvedValueOnce({ status: 'denied' } as never);
    await registerForPush();
    expect(notifications.getExpoPushTokenAsync).not.toHaveBeenCalled();
    expect(api.post).not.toHaveBeenCalled();
  });

  test('a failure does not throw: the in-app list still works', async () => {
    notifications.getExpoPushTokenAsync.mockRejectedValueOnce(new Error('no Play services'));
    jest.spyOn(console, 'warn').mockImplementationOnce(() => undefined);
    await expect(registerForPush()).resolves.toBeUndefined();
  });

  test('signing out removes this phone from the account', async () => {
    await AsyncStorage.setItem('sm_push_token', 'ExponentPushToken[abc]');
    await unregisterFromPush();
    expect(api.delete).toHaveBeenCalledWith('/notifications/push-tokens', { body: JSON.stringify({ token: 'ExponentPushToken[abc]' }) });
    expect(await AsyncStorage.getItem('sm_push_token')).toBeNull();

    api.delete.mockClear();
    await unregisterFromPush(); // nothing registered
    expect(api.delete).not.toHaveBeenCalled();
  });
});
