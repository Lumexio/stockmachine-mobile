import React from 'react';
import { render, fireEvent, waitFor, screen } from '@testing-library/react-native';
import { VerifyEmailBanner } from './VerifyEmailBanner';

const mockPost = jest.fn();
const mockUpdateUser = jest.fn();
let mockUser: { email: string; email_verified?: boolean } | null = null;

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));
jest.mock('@api/axios-client', () => ({
  apiClient: { post: (...args: unknown[]) => mockPost(...args) },
}));
jest.mock('@store/auth-store', () => ({
  useAuthStore: (select: (s: object) => unknown) => select({ user: mockUser, updateUser: mockUpdateUser }),
}));
jest.mock('@store/theme-store', () => ({
  useThemeStore: () => ({
    colors: { background: '#fff', surface: '#fff', card: '#fff', text: '#000', textSecondary: '#666', border: '#ccc' }, // ds-allow-hardcode: test fixture colours, never rendered to users
  }),
}));

const httpError = (status: number) => Object.assign(new Error('Request failed'), { response: { status, data: {} } });

beforeEach(() => {
  mockPost.mockReset();
  mockUpdateUser.mockReset();
  mockUser = { email: 'ann@example.com', email_verified: false };
});

describe('VerifyEmailBanner', () => {
  it('renders nothing for confirmed accounts or servers without the flag', async () => {
    mockUser = { email: 'ann@example.com', email_verified: true };
    await render(<VerifyEmailBanner />);
    expect(screen.queryByTestId('verify-banner')).toBeNull();

    mockUser = { email: 'ann@example.com' };
    await render(<VerifyEmailBanner />);
    expect(screen.queryByTestId('verify-banner')).toBeNull();
  });

  it('confirms the email with the typed code', async () => {
    mockPost.mockResolvedValueOnce({ data: {} });
    await render(<VerifyEmailBanner />);

    await fireEvent.changeText(screen.getByTestId('verify-code'), ' abcd2345 ');
    await fireEvent.press(screen.getByTestId('verify-submit'));

    await waitFor(() => expect(mockUpdateUser).toHaveBeenCalledWith({ email_verified: true }));
    expect(mockPost).toHaveBeenCalledWith('/auth/verify-email', { code: 'abcd2345' });
  });

  it('shows the invalid-code message for a wrong code', async () => {
    mockPost.mockRejectedValueOnce(httpError(400));
    await render(<VerifyEmailBanner />);

    await fireEvent.changeText(screen.getByTestId('verify-code'), 'WRONG234');
    await fireEvent.press(screen.getByTestId('verify-submit'));

    await waitFor(() => expect(screen.getByTestId('verify-error')).toHaveTextContent('auth.verify.invalidCode'));
    expect(mockUpdateUser).not.toHaveBeenCalled();
  });

  it('asks for a new code, and explains when the server says to wait', async () => {
    mockPost.mockResolvedValueOnce({ data: {} }).mockRejectedValueOnce(httpError(429));
    await render(<VerifyEmailBanner />);

    await fireEvent.press(screen.getByTestId('verify-resend'));
    await waitFor(() => expect(screen.getByTestId('verify-info')).toHaveTextContent('auth.verify.sent'));
    expect(mockPost).toHaveBeenCalledWith('/auth/resend-verification', {});

    await fireEvent.press(screen.getByTestId('verify-resend'));
    await waitFor(() => expect(screen.getByTestId('verify-error')).toHaveTextContent('auth.verify.resendFailed'));
  });
});
