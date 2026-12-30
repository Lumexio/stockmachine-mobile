import React from 'react';
import { Alert, Linking } from 'react-native';
import { render, fireEvent, screen, waitFor } from '@testing-library/react-native';
import { LegalConsent, PRIVACY_URL, TERMS_URL } from './LegalConsent';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

describe('LegalConsent', () => {
  afterEach(() => jest.restoreAllMocks());

  it('opens the terms and the privacy policy on the marketing site', async () => {
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);
    await render(<LegalConsent />);
    await fireEvent.press(screen.getByText('auth.terms'));
    await fireEvent.press(screen.getByText('auth.privacy'));
    await waitFor(() => expect(open.mock.calls).toEqual([[TERMS_URL], [PRIVACY_URL]]));
    expect(TERMS_URL).toBe('https://www.stockmachine.online/terms');
    expect(PRIVACY_URL).toBe('https://www.stockmachine.online/privacy');
  });

  it('tells the user when the page cannot be opened', async () => {
    jest.spyOn(Linking, 'openURL').mockRejectedValue(new Error('no browser'));
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    await render(<LegalConsent />);
    await fireEvent.press(screen.getByText('auth.terms'));
    await waitFor(() => expect(alert).toHaveBeenCalledWith('common.error', 'auth.linkFailed'));
  });
});
