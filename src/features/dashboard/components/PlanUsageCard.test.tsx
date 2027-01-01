import React from 'react';
import { Linking } from 'react-native';
import { render, screen, fireEvent, waitFor } from '@testing-library/react-native';
import { PlanUsageCard } from './PlanUsageCard';

const mockGet = jest.fn();
let mockRole = 'owner';
jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string, params?: Record<string, unknown>) => (params ? `${key} ${JSON.stringify(params)}` : key) }),
}));
jest.mock('@api/axios-client', () => ({ apiClient: { get: (...args: unknown[]) => mockGet(...args) } }));
jest.mock('@store/auth-store', () => ({
  useAuthStore: (select: (s: object) => unknown) => select({ user: { role: mockRole } }),
}));
jest.mock('@store/theme-store', () => ({
  useThemeStore: () => ({
    colors: { card: '#fff', text: '#000', textSecondary: '#666', border: '#ccc', warning: '#b45309', error: '#c62828' }, // ds-allow-hardcode: test fixture colours, never rendered to users
  }),
}));

const status = (plan: 'free' | 'pro' | 'max', products: number, locations = 1, accounts = 1) => {
  const [maxProducts, maxLocations, seats] = { free: [100, 1, 1], pro: [1000, 3, 10], max: [5000, 10, 50] }[plan];
  return { data: { data: { plan_id: plan, plan_name: `${plan} Plan`, limits: { maxProducts, maxLocations }, usage: { products, locations, accounts }, seats } } };
};

describe('PlanUsageCard', () => {
  beforeEach(() => { mockGet.mockReset(); mockRole = 'owner'; });

  it('shows usage quietly while far from the limits', async () => {
    mockGet.mockResolvedValue(status('pro', 120));
    await render(<PlanUsageCard />);
    await waitFor(() => expect(screen.getByTestId('usage-products')).toBeTruthy());
    expect(screen.getByTestId('usage-products').props.children.join('')).toBe('120 / 1,000');
    expect(screen.queryByTestId('usage-nudge')).toBeNull();
  });

  it('stays quiet while only some limits are full, as on a new Free account', async () => {
    mockGet.mockResolvedValue(status('free', 2));
    await render(<PlanUsageCard />);
    await waitFor(() => expect(screen.getByTestId('usage-products')).toBeTruthy());
    expect(screen.queryByTestId('usage-nudge')).toBeNull();
  });

  it('nudges once every limit is full and lets owners open the web plans page', async () => {
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);
    mockGet.mockResolvedValue(status('free', 85)); // the one location and one account are full, products still have room
    const view = await render(<PlanUsageCard />);
    await waitFor(() => expect(screen.getByText('usage.nearLimit')).toBeTruthy());
    mockGet.mockResolvedValue(status('free', 100));
    await view.rerender(<PlanUsageCard refreshKey={1} />);
    await waitFor(() => expect(screen.getByText('usage.atLimit')).toBeTruthy());
    await fireEvent.press(screen.getByTestId('usage-upgrade'));
    expect(open).toHaveBeenCalledWith('https://app.stockmachine.online/profile');
  });

  it('gives members and Max no upgrade button, and shows nothing if the status cannot load', async () => {
    mockRole = 'member';
    mockGet.mockResolvedValue(status('free', 90));
    await render(<PlanUsageCard />);
    await waitFor(() => expect(screen.getByTestId('usage-nudge')).toBeTruthy());
    expect(screen.queryByTestId('usage-upgrade')).toBeNull();

    mockGet.mockRejectedValue(new Error('offline'));
    await render(<PlanUsageCard />);
    await waitFor(() => expect(screen.queryByTestId('plan-usage')).toBeNull());
  });

  it('tells Max owners to make room instead of upgrading', async () => {
    mockGet.mockResolvedValue(status('max', 4500, 9, 45));
    await render(<PlanUsageCard />);
    await waitFor(() => expect(screen.getByText('usage.nearLimitMax')).toBeTruthy());
    expect(screen.queryByTestId('usage-upgrade')).toBeNull();
  });

  it('loads again when the dashboard refreshes, also after a failed load', async () => {
    mockGet.mockRejectedValueOnce(new Error('offline'));
    const view = await render(<PlanUsageCard refreshKey={0} />);
    await waitFor(() => expect(mockGet).toHaveBeenCalledTimes(1));
    expect(screen.queryByTestId('plan-usage')).toBeNull();

    mockGet.mockResolvedValue(status('pro', 800, 3, 10));
    await view.rerender(<PlanUsageCard refreshKey={1} />);
    await waitFor(() => expect(screen.getByText('usage.nearLimit')).toBeTruthy());
  });

  it('ignores an older request that finishes after a newer one', async () => {
    let finishOld: (value: unknown) => void = () => undefined;
    mockGet.mockReturnValueOnce(new Promise((resolve) => { finishOld = resolve; }));
    const view = await render(<PlanUsageCard refreshKey={0} />);
    mockGet.mockResolvedValueOnce(status('pro', 800, 3, 10));
    await view.rerender(<PlanUsageCard refreshKey={1} />);
    await waitFor(() => expect(screen.getByText('usage.nearLimit')).toBeTruthy());

    finishOld(status('pro', 120));
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(screen.getByTestId('usage-products').props.children.join('')).toBe('800 / 1,000');
  });
});
