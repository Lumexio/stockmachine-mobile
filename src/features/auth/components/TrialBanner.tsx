import React from 'react';
import { View, TouchableOpacity, Linking } from 'react-native';
import { Text } from '@/components/AppText';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@store/auth-store';
import { useThemeStore } from '@store/theme-store';
import { Colors } from '@constants/theme';

// Plans are bought on the web (one billing surface for every platform), like the profile's plan button.
const WEB_PROFILE_URL = 'https://app.stockmachine.online/profile';

/** The Pro trial countdown for owners and admins; warning colour in the last three days. */
export function TrialBanner() {
  const { t } = useTranslation();
  const { colors } = useThemeStore();
  const user = useAuthStore((s) => s.user);

  const ends = user?.organization?.trial_ends_at;
  if (!ends || !['owner', 'admin'].includes(user?.role ?? '')) return null;
  const ms = Date.parse(ends) - Date.now();
  if (!(ms > 0)) return null;
  const days = Math.max(1, Math.ceil(ms / 86_400_000));
  const accent = days <= 3 ? colors.warning : Colors.primary;

  return (
    <View className="rounded-xl p-4 mb-4 border" style={{ backgroundColor: colors.card, borderColor: accent }} testID="trial-banner">
      <Text className="font-bold mb-1" style={{ color: colors.text }}>
        {days <= 1 ? t('trial.lastDay') : t('trial.daysLeft', { days })}
      </Text>
      <Text className="text-sm mb-3" style={{ color: colors.textSecondary }}>{t('trial.body')}</Text>
      <TouchableOpacity
        onPress={() => Linking.openURL(WEB_PROFILE_URL).catch(() => null)}
        className="rounded-full py-3 items-center"
        style={{ backgroundColor: accent }}
        accessibilityRole="link"
        accessibilityHint={t('billing.opensBrowser')}
        testID="trial-choose"
      >
        <Text className="text-white font-semibold">{t('trial.choose')}</Text>
      </TouchableOpacity>
    </View>
  );
}
