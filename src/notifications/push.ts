import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import i18n, { SUPPORTED_LANGUAGES } from '@/i18n';
import { apiClient } from '@api/axios-client';

const PUSH_TOKEN_KEY = 'sm_push_token';

// Show low-stock alerts even while the app is open.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

/** Whether this account receives low-stock pushes: the server sends them to owners and admins on Pro and Max. */
export function wantsPush(user: { role?: string; organization?: { plan_id: string } | null } | null): boolean {
  return !!user && ['owner', 'admin'].includes(user.role ?? '') && ['pro', 'max'].includes(user.organization?.plan_id ?? '');
}

/** Asks permission once, then registers this phone's Expo push token for the signed-in user. */
export async function registerForPush(): Promise<void> {
  try {
    // Android 13 shows the permission prompt only once a channel exists.
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: i18n.t('notifications.channel'),
        importance: Notifications.AndroidImportance.HIGH,
      });
    }
    let { status } = await Notifications.getPermissionsAsync();
    if (status !== 'granted') ({ status } = await Notifications.requestPermissionsAsync());
    if (status !== 'granted') return;

    const projectId = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
    if (!projectId) return;
    const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId });
    const language = i18n.language?.slice(0, 2);
    const locale = (SUPPORTED_LANGUAGES as readonly string[]).includes(language) ? language : 'en';
    await apiClient.post('/notifications/push-tokens', { token, locale });
    await AsyncStorage.setItem(PUSH_TOKEN_KEY, token);
  } catch (error) {
    // No Google Play services (some emulators) or no network: the in-app low-stock list still works.
    console.warn('Push registration failed', error);
  }
}

/** On sign-out: stop sending this account's alerts to this phone. Needs the session, so call it before clearing tokens. */
export async function unregisterFromPush(): Promise<void> {
  const token = await AsyncStorage.getItem(PUSH_TOKEN_KEY);
  if (!token) return;
  await AsyncStorage.removeItem(PUSH_TOKEN_KEY);
  await apiClient.delete('/notifications/push-tokens', { body: JSON.stringify({ token }) }).catch(() => null);
}
