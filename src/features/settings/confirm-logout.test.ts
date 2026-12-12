import { Alert, Share } from 'react-native';
import { confirmLogout } from './confirm-logout';
import { useSyncStore } from '@store/sync-store';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

const t = ((key: string, opts?: { count?: number }) => (opts?.count ? `${key}:${opts.count}` : key)) as any;
type Button = { text: string; onPress?: () => void };
const buttons = () => (Alert.alert as jest.Mock).mock.calls[0][2] as Button[];

describe('confirmLogout (F-004)', () => {
  beforeEach(() => {
    jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    jest.spyOn(Share, 'share').mockResolvedValue({ action: 'sharedAction' } as any);
    useSyncStore.setState({ queue: [], runSync: jest.fn(async () => {}) } as any);
  });

  afterEach(() => jest.restoreAllMocks());

  test('with nothing queued, asks the usual confirmation', async () => {
    await confirmLogout(t, jest.fn());
    expect((Alert.alert as jest.Mock).mock.calls[0][0]).toBe('auth.logout');
  });

  test('with queued changes, warns with the count and can export them before logging out', async () => {
    const queued = { id: 'q1', operation: 'withdrawal', endpoint: 'products', payload: { id: 9, quantity: 3 } };
    useSyncStore.setState({ queue: [queued] } as any);
    const logout = jest.fn();

    await confirmLogout(t, logout);

    expect((Alert.alert as jest.Mock).mock.calls[0][1]).toBe('sync.unsyncedBody:1');
    buttons().find((b) => b.text === 'sync.exportChanges')!.onPress!();
    expect(Share.share).toHaveBeenCalledWith({ message: expect.stringContaining('"withdrawal"') });
    expect(logout).not.toHaveBeenCalled();

    buttons().find((b) => b.text === 'auth.logout')!.onPress!();
    expect(logout).toHaveBeenCalled();
  });
});
