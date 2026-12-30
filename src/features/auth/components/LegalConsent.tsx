import React from 'react';
import { Alert, Linking } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Text } from '@/components/AppText';

// The legal pages live on the public marketing site.
export const TERMS_URL = 'https://www.stockmachine.online/terms';
export const PRIVACY_URL = 'https://www.stockmachine.online/privacy';

/** The sentence under Create Account: creating an account accepts the terms and privacy policy. */
export function LegalConsent() {
  const { t } = useTranslation();
  // The links stay on screen, so a failed open can simply be tapped again.
  const open = (url: string) => Linking.openURL(url).catch(() => Alert.alert(t('common.error'), t('auth.linkFailed')));
  return (
    <Text className="text-center text-xs text-theme-textSecondary mb-4" testID="legal-consent">
      {t('auth.agreeStart')}
      <Text className="underline text-theme-text" accessibilityRole="link" onPress={() => open(TERMS_URL)}>
        {t('auth.terms')}
      </Text>
      {t('auth.agreeAnd')}
      <Text className="underline text-theme-text" accessibilityRole="link" onPress={() => open(PRIVACY_URL)}>
        {t('auth.privacy')}
      </Text>
      {t('auth.agreeEnd')}
    </Text>
  );
}
