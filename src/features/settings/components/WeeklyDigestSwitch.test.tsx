import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react-native';
import { WeeklyDigestSwitch } from './WeeklyDigestSwitch';

const mockPost = jest.fn();
const mockUpdateUser = jest.fn();
let mockUser: object = {};
jest.mock('react-i18next', () => ({ useTranslation: () => ({ t: (key: string) => key }) }));
jest.mock('@api/axios-client', () => ({ apiClient: { post: (...args: unknown[]) => mockPost(...args) } }));
jest.mock('@store/auth-store', () => ({
  useAuthStore: (select: (s: object) => unknown) => select({ user: mockUser, updateUser: mockUpdateUser }),
}));
jest.mock('@store/theme-store', () => ({
  useThemeStore: () => ({ colors: { card: '#fff', text: '#000', textSecondary: '#666', border: '#ccc' } }), // ds-allow-hardcode: test fixture colours, never rendered to users
}));

describe('WeeklyDigestSwitch', () => {
  beforeEach(() => { mockPost.mockReset(); mockUpdateUser.mockReset(); });

  it('is on unless the profile says otherwise, and saves the change', async () => {
    mockUser = { id: 1, role: 'owner' };
    mockPost.mockResolvedValue({});
    await render(<WeeklyDigestSwitch />);
    expect(screen.getByTestId('weekly-digest').props.value).toBe(true);

    await fireEvent(screen.getByTestId('weekly-digest'), 'valueChange', false);
    await waitFor(() => expect(mockUpdateUser).toHaveBeenCalledWith({ weekly_digest: false }));
    expect(mockPost).toHaveBeenCalledWith('/auth/profile', { weekly_digest: false });
  });

  it('goes back to the saved state when saving fails', async () => {
    mockUser = { id: 1, role: 'owner', weekly_digest: false };
    mockPost.mockRejectedValue(new Error('offline'));
    await render(<WeeklyDigestSwitch />);
    expect(screen.getByTestId('weekly-digest').props.value).toBe(false);

    await fireEvent(screen.getByTestId('weekly-digest'), 'valueChange', true);
    await waitFor(() => expect(screen.getByTestId('weekly-digest').props.value).toBe(false));
    expect(mockUpdateUser).not.toHaveBeenCalled();
  });
});
