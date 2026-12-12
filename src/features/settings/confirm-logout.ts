import { Alert, Share } from 'react-native';
import type { TFunction } from 'i18next';
import { useSyncStore } from '@store/sync-store';

/**
 * Logging out erases this account's queued changes (F-004), so try to send them first and,
 * if some are still queued, warn and offer to export them before logging out.
 */
export async function confirmLogout(t: TFunction, logout: () => void): Promise<void> {
  await useSyncStore.getState().runSync().catch(() => null);
  const pending = useSyncStore.getState().queue;
  if (pending.length === 0) {
    Alert.alert(t('auth.logout'), `${t('auth.logout')}?`, [
      { text: t('actions.cancel'), style: 'cancel' },
      { text: t('auth.logout'), style: 'destructive', onPress: logout },
    ]);
    return;
  }
  Alert.alert(t('sync.unsyncedTitle'), t('sync.unsyncedBody', { count: pending.length }), [
    { text: t('actions.cancel'), style: 'cancel' },
    { text: t('sync.exportChanges'), onPress: () => Share.share({ message: JSON.stringify(pending, null, 2) }) },
    { text: t('auth.logout'), style: 'destructive', onPress: logout },
  ]);
}
