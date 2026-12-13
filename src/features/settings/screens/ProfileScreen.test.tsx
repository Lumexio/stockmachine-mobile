import React from 'react';
import { Linking } from 'react-native';
import { render, fireEvent, screen } from '@testing-library/react-native';
import { ProfileScreen } from './ProfileScreen';

let mockUser: Record<string, unknown> | null = null;

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string, params?: { plan?: string }) => (params?.plan ? `${key}:${params.plan}` : key) }),
}));
jest.mock('@store/auth-store', () => {
  const useAuthStore: any = () => ({ user: mockUser, logout: jest.fn(), updateUser: jest.fn(), isOffline: false });
  useAuthStore.getState = () => ({ setHasSeenWelcome: jest.fn(), setOffline: jest.fn() });
  return { useAuthStore };
});
jest.mock('@store/theme-store', () => ({
  useThemeStore: () => ({
    colors: { background: '#fff', surface: '#fff', card: '#fff', text: '#000', textSecondary: '#666', border: '#ccc' }, // ds-allow-hardcode: test fixture colours, never rendered to users
  }),
}));
jest.mock('@api/axios-client', () => ({ apiClient: { get: jest.fn(), post: jest.fn() } }));
jest.mock('@stripe/stripe-react-native', () => ({ useStripe: () => ({ initPaymentSheet: jest.fn(), presentPaymentSheet: jest.fn() }) }));
jest.mock('expo-image-picker', () => ({}));
jest.mock('@react-native-async-storage/async-storage', () => ({ getItem: jest.fn(), setItem: jest.fn(), clear: jest.fn() }));
jest.mock('@react-native-picker/picker', () => {
  const Picker: any = () => null;
  Picker.Item = () => null;
  return { Picker };
});
jest.mock('@features/auth/components/ChangePasswordForm', () => ({ ChangePasswordForm: () => null }));
jest.mock('../confirm-logout', () => ({ confirmLogout: jest.fn() }));

const user = (role: string) => ({ id: 1, name: 'Ann', email: 'a@x.io', role, organization: { plan_id: 'pro' } });

describe('ProfileScreen plan and team buttons', () => {
  beforeEach(() => jest.restoreAllMocks());

  it('sends the owner to the web profile to manage the plan, and lets them invite', async () => {
    mockUser = user('owner');
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);
    await render(<ProfileScreen />);

    expect(screen.getByText('billing.planOnWeb:PRO')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('manage-plan'));
    expect(open).toHaveBeenCalledWith('https://app.stockmachine.online/profile');
    expect(screen.getByTestId('open-invite')).toBeTruthy();
  });

  it('shows admins the invite button but not billing, and members neither', async () => {
    mockUser = user('admin');
    await render(<ProfileScreen />);
    expect(screen.getByTestId('open-invite')).toBeTruthy();
    expect(screen.queryByTestId('manage-plan')).toBeNull();

    mockUser = user('member');
    await render(<ProfileScreen />);
    expect(screen.queryByTestId('open-invite')).toBeNull();
    expect(screen.queryByTestId('manage-plan')).toBeNull();
  });

  it('shows the Supporter badge and opens the coffee link tagged with the user id', async () => {
    mockUser = { ...user('member'), id: 5, supporter_since: '2026-12-13T00:00:00.000Z' };
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);
    await render(<ProfileScreen />);

    expect(screen.getByTestId('supporter-badge')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('buy-coffee'));
    expect(open).toHaveBeenCalledWith('https://buy.stripe.com/aFa3cw4SR4iKerM8TgdnW00?client_reference_id=5');
  });
});

