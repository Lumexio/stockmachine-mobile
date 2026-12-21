import React from 'react';
import { render, fireEvent, waitFor, screen } from '@testing-library/react-native';
import { ForgotPasswordModal } from './ForgotPasswordModal';
import { ChangePasswordForm } from './ChangePasswordForm';
import en from '../../../i18n/locales/en';
import es from '../../../i18n/locales/es';
import fr from '../../../i18n/locales/fr';
import ja from '../../../i18n/locales/ja';
import ru from '../../../i18n/locales/ru';

const mockPost = jest.fn();

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));
const mockSetItem = jest.fn();
jest.mock('@api/axios-client', () => ({
  apiClient: { post: (...args: unknown[]) => mockPost(...args) },
  ACCESS_TOKEN_KEY: 'sm_access_token',
  REFRESH_TOKEN_KEY: 'sm_refresh_token',
}));
jest.mock('expo-secure-store', () => ({ setItemAsync: (...args: unknown[]) => mockSetItem(...args) }));
// ds-allow-hardcode: test fixture colours, never rendered to users
jest.mock('@store/theme-store', () => ({
  useThemeStore: () => ({
    colors: { background: '#fff', surface: '#fff', card: '#fff', text: '#000', textSecondary: '#666', border: '#ccc' },
  }),
}));

const httpError = (status: number, message: string) =>
  Object.assign(new Error('Request failed'), { response: { status, data: { message } } });

beforeEach(() => mockPost.mockReset());

describe('ForgotPasswordModal', () => {
  it('requests a code, then resets with the typed code in upper case', async () => {
    mockPost.mockResolvedValue({ data: {} });
    const onDone = jest.fn();
    await render(
      <ForgotPasswordModal visible initialEmail="ann@example.com" onClose={jest.fn()} onDone={onDone} />,
    );

    await fireEvent.press(screen.getByTestId('reset-submit'));
    await waitFor(() => expect(screen.getByTestId('reset-code')).toBeTruthy());
    expect(mockPost).toHaveBeenCalledWith('/auth/forgot-password', { email: 'ann@example.com' });

    await fireEvent.changeText(screen.getByTestId('reset-code'), ' abcd2345 ');
    await fireEvent.changeText(screen.getByTestId('reset-password'), 'new-password');
    await fireEvent.changeText(screen.getByTestId('reset-confirm'), 'new-password');
    await fireEvent.press(screen.getByTestId('reset-submit'));

    await waitFor(() => expect(onDone).toHaveBeenCalledWith('ann@example.com'));
    expect(mockPost).toHaveBeenLastCalledWith('/auth/reset-password', {
      email: 'ann@example.com',
      code: 'ABCD2345',
      password: 'new-password',
    });
  });

  it('shows the invalid-code message on a 400', async () => {
    mockPost.mockResolvedValueOnce({ data: {} }).mockRejectedValueOnce(httpError(400, 'Invalid or expired reset code'));
    await render(
      <ForgotPasswordModal visible initialEmail="ann@example.com" onClose={jest.fn()} onDone={jest.fn()} />,
    );
    await fireEvent.press(screen.getByTestId('reset-submit'));
    await waitFor(() => expect(screen.getByTestId('reset-code')).toBeTruthy());

    await fireEvent.changeText(screen.getByTestId('reset-code'), 'WRONG234');
    await fireEvent.changeText(screen.getByTestId('reset-password'), 'new-password');
    await fireEvent.changeText(screen.getByTestId('reset-confirm'), 'new-password');
    await fireEvent.press(screen.getByTestId('reset-submit'));

    await waitFor(() => expect(screen.getByTestId('reset-error').props.children).toBe('auth.reset.invalidCode'));
  });
});

describe('ChangePasswordForm', () => {
  const fill = async (current: string, next: string, confirm = next) => {
    await fireEvent.changeText(screen.getByTestId('current-password'), current);
    await fireEvent.changeText(screen.getByTestId('new-password'), next);
    await fireEvent.changeText(screen.getByTestId('confirm-password'), confirm);
    await fireEvent.press(screen.getByTestId('password-submit'));
  };

  it('sends the current and new password', async () => {
    mockPost.mockResolvedValueOnce({ data: {} });
    await render(<ChangePasswordForm />);
    await fill('old-password', 'new-password');

    await waitFor(() =>
      expect(screen.getByTestId('password-message').props.children).toBe('auth.changePassword.success'),
    );
    expect(mockPost).toHaveBeenCalledWith('/auth/change-password', {
      currentPassword: 'old-password',
      newPassword: 'new-password',
    });
  });

  it('keeps this device signed in with the new tokens the server returns', async () => {
    mockPost.mockResolvedValueOnce({ data: { data: { access_token: 'new-access', refresh_token: 'new-refresh' } } });
    await render(<ChangePasswordForm />);
    await fill('old-password', 'new-password');

    await waitFor(() => expect(mockSetItem).toHaveBeenCalledWith('sm_refresh_token', 'new-refresh'));
    expect(mockSetItem).toHaveBeenCalledWith('sm_access_token', 'new-access');
  });

  it('blocks a mismatched confirmation without calling the API', async () => {
    await render(<ChangePasswordForm />);
    await fill('old-password', 'new-password', 'other-password');

    expect(screen.getByTestId('password-message').props.children).toBe('auth.reset.mismatch');
    expect(mockPost).not.toHaveBeenCalled();
  });

  it('explains a wrong current password', async () => {
    mockPost.mockRejectedValueOnce(httpError(400, 'Current password is incorrect'));
    await render(<ChangePasswordForm />);
    await fill('wrong', 'new-password');

    await waitFor(() =>
      expect(screen.getByTestId('password-message').props.children).toBe('auth.changePassword.wrongCurrent'),
    );
  });
});

describe('password translations', () => {
  it('exist in every supported language', () => {
    for (const locale of [en, es, fr, ja, ru] as any[]) {
      expect(locale.auth.resetRequired).toBeTruthy();
      expect(Object.keys(locale.auth.reset)).toHaveLength(14);
      expect(Object.keys(locale.auth.changePassword)).toHaveLength(5);
    }
  });
});
