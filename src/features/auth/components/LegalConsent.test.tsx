import React from 'react';
import { Linking } from 'react-native';
import { render, fireEvent, screen } from '@testing-library/react-native';
import { LegalConsent, PRIVACY_URL, TERMS_URL } from './LegalConsent';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

describe('LegalConsent', () => {
  it('opens the terms and the privacy policy on the marketing site', async () => {
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);
    await render(<LegalConsent />);
    fireEvent.press(screen.getByText('auth.terms'));
    fireEvent.press(screen.getByText('auth.privacy'));
    expect(open.mock.calls).toEqual([[TERMS_URL], [PRIVACY_URL]]);
    expect(TERMS_URL).toBe('https://www.stockmachine.online/terms');
    expect(PRIVACY_URL).toBe('https://www.stockmachine.online/privacy');
  });
});
