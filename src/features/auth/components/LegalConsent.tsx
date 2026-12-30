import React from 'react';
import { Linking } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Text } from '@/components/AppText';

// The legal pages live on the public marketing site.
export const TERMS_URL = 'https://www.stockmachine.online/terms';
export const PRIVACY_URL = 'https://www.stockmachine.online/privacy';

/** The sentence under Create Account: creating an account accepts the terms and privacy policy. */
export function LegalConsent() {
  const { t } = useTranslation();
  return (
    <Text className="text-center text-xs text-theme-textSecondary mb-4" testID="legal-consent">
      {t('auth.agreeStart')}
      <Text className="underline text-theme-text" accessibilityRole="link" onPress={() => Linking.openURL(TERMS_URL)}>
        {t('auth.terms')}
      </Text>
      {t('auth.agreeAnd')}
      <Text className="underline text-theme-text" accessibilityRole="link" onPress={() => Linking.openURL(PRIVACY_URL)}>
        {t('auth.privacy')}
      </Text>
      {t('auth.agreeEnd')}
    </Text>
  );
}
