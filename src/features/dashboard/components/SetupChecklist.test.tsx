import React from 'react';
import { Linking } from 'react-native';
import { render, screen, fireEvent, waitFor } from '@testing-library/react-native';
import { SetupChecklist } from './SetupChecklist';

const mockGet = jest.fn();
let mockRole = 'owner';
jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string, params?: Record<string, unknown>) => (params ? `${key} ${JSON.stringify(params)}` : key) }),
}));
jest.mock('@expo/vector-icons', () => ({ MaterialCommunityIcons: () => null }));
jest.mock('@api/axios-client', () => ({ apiClient: { get: (...args: unknown[]) => mockGet(...args) } }));
jest.mock('@store/auth-store', () => ({
  useAuthStore: (select: (s: object) => unknown) => select({ user: { role: mockRole } }),
}));
jest.mock('@store/theme-store', () => ({
  useThemeStore: () => ({
    colors: { card: '#fff', text: '#000', textSecondary: '#666', border: '#ccc', success: '#2e7d32' }, // ds-allow-hardcode: test fixture colours, never rendered to users
  }),
}));

const KEYS = ['product', 'stockEntry', 'labels', 'teammate', 'mercadolibre'];
const reply = (show: boolean, done: string[], locked: string[] = []) => ({
  data: { data: { show, steps: KEYS.map((key) => ({ key, done: done.includes(key), locked: locked.includes(key) })) } },
});

describe('SetupChecklist', () => {
  beforeEach(() => { mockGet.mockReset(); mockRole = 'owner'; });

  it('shows progress and sends each open step to where it is done', async () => {
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);
    const onOpenProducts = jest.fn();
    mockGet.mockResolvedValue(reply(true, ['product'], ['mercadolibre']));
    await render(<SetupChecklist onOpenProducts={onOpenProducts} />);
    await waitFor(() => expect(screen.getByTestId('setup-progress')).toBeTruthy());
    expect(mockGet).toHaveBeenCalledWith('/dashboard/onboarding');
    expect(screen.getByText('setupChecklist.progress {"done":1,"total":4}')).toBeTruthy(); // the locked step is not counted

    await fireEvent.press(screen.getByTestId('setup-stockEntry'));
    expect(onOpenProducts).toHaveBeenCalled();
    await fireEvent.press(screen.getByTestId('setup-teammate'));
    expect(open).toHaveBeenLastCalledWith('https://app.stockmachine.online/profile');
    open.mockClear();
    await fireEvent.press(screen.getByTestId('setup-mercadolibre')); // locked: to the plans
    expect(open).toHaveBeenCalledTimes(1);
    expect(open).toHaveBeenCalledWith('https://app.stockmachine.online/profile');
  });

  it('stays hidden when finished, for members, and if it cannot load; reloads on refresh', async () => {
    mockGet.mockResolvedValue(reply(false, KEYS));
    const view = await render(<SetupChecklist refreshKey={0} onOpenProducts={jest.fn()} />);
    await waitFor(() => expect(mockGet).toHaveBeenCalledTimes(1));
    expect(screen.queryByTestId('setup-checklist')).toBeNull();

    mockGet.mockResolvedValue(reply(true, []));
    await view.rerender(<SetupChecklist refreshKey={1} onOpenProducts={jest.fn()} />);
    await waitFor(() => expect(screen.getByTestId('setup-checklist')).toBeTruthy());

    mockGet.mockRejectedValue(new Error('offline'));
    await view.rerender(<SetupChecklist refreshKey={2} onOpenProducts={jest.fn()} />);
    await waitFor(() => expect(screen.queryByTestId('setup-checklist')).toBeNull());

    mockGet.mockClear();
    mockRole = 'member';
    await render(<SetupChecklist onOpenProducts={jest.fn()} />);
    expect(mockGet).not.toHaveBeenCalled();
    expect(screen.queryByTestId('setup-checklist')).toBeNull();
  });
});
