import React from 'react';
import { Linking } from 'react-native';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { TrialBanner } from './TrialBanner';

let mockUser: object | null = null;
jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string, params?: Record<string, unknown>) => (params ? `${key} ${JSON.stringify(params)}` : key) }),
}));
jest.mock('@store/auth-store', () => ({
  useAuthStore: (select: (s: object) => unknown) => select({ user: mockUser }),
}));
jest.mock('@store/theme-store', () => ({
  useThemeStore: () => ({
    colors: { card: '#fff', text: '#000', textSecondary: '#666', warning: '#b45309' }, // ds-allow-hardcode: test fixture colours, never rendered to users
  }),
}));

const inDays = (days: number) => new Date(Date.now() + days * 86_400_000 - 60_000).toISOString();
const signIn = (role: string, trialEndsAt: string | null) => {
  mockUser = { id: 1, name: 'A', email: 'a@x.io', role, org_id: 5, organization: { plan_id: 'pro', trial_ends_at: trialEndsAt } };
};

describe('TrialBanner', () => {
  it('counts down the trial for owners and opens the web plans page', async () => {
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);
    signIn('owner', inDays(10));
    await render(<TrialBanner />);
    expect(screen.getByText('trial.daysLeft {"days":10}')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('trial-choose'));
    expect(open).toHaveBeenCalledWith('https://app.stockmachine.online/profile');
  });

  it('says it is the last day, and stays hidden for members, paying and ended trials', async () => {
    signIn('admin', inDays(1));
    await render(<TrialBanner />);
    expect(screen.getByText('trial.lastDay')).toBeTruthy();

    for (const [role, ends] of [['member', inDays(10)], ['owner', null], ['owner', new Date(Date.now() - 1000).toISOString()]] as const) {
      signIn(role, ends);
      await render(<TrialBanner />);
      expect(screen.queryByTestId('trial-banner')).toBeNull();
    }
  });
});
