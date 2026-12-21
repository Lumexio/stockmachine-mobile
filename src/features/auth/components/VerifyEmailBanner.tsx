import React, { useState } from 'react';
import { View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Text, TextInput } from '@/components/AppText';
import { useTranslation } from 'react-i18next';
import { apiClient } from '@api/axios-client';
import { useAuthStore } from '@store/auth-store';
import { useThemeStore } from '@store/theme-store';
import { Colors } from '@constants/theme';

/** Shown until the emailed confirmation code is entered; older servers omit the flag, so no banner. */
export function VerifyEmailBanner() {
  const { t } = useTranslation();
  const { colors } = useThemeStore();
  const user = useAuthStore((s) => s.user);
  const updateUser = useAuthStore((s) => s.updateUser);
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  if (user?.email_verified !== false) return null;

  const verify = async () => {
    setError('');
    setInfo('');
    if (!code.trim()) return setError(t('forms.validation.required'));
    setLoading(true);
    try {
      await apiClient.post('/auth/verify-email', { code: code.trim() });
      updateUser({ email_verified: true });
    } catch {
      setError(t('auth.verify.invalidCode'));
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    setError('');
    setInfo('');
    try {
      await apiClient.post('/auth/resend-verification', {});
      setInfo(t('auth.verify.sent'));
    } catch {
      // Also covers the server's one-code-a-minute limit.
      setError(t('auth.verify.resendFailed'));
    }
  };

  return (
    <View
      className="rounded-xl p-4 mb-4 border"
      style={{ backgroundColor: colors.card, borderColor: Colors.primary }}
      testID="verify-banner"
    >
      <Text className="font-bold mb-1" style={{ color: colors.text }}>{t('auth.verify.title')}</Text>
      <Text className="text-sm mb-3" style={{ color: colors.textSecondary }}>
        {t('auth.verify.body')} {user.email}
      </Text>
      <TextInput
        className="border rounded-lg px-4 py-3 mb-3"
        style={{ backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }}
        placeholderTextColor={colors.textSecondary}
        placeholder={t('auth.verify.code')}
        accessibilityLabel={t('auth.verify.code')}
        value={code}
        onChangeText={setCode}
        autoCapitalize="characters"
        autoComplete="one-time-code"
        testID="verify-code"
      />
      {!!error && (
        <Text className="text-sm mb-3" style={{ color: colors.error }} accessibilityRole="alert" accessibilityLiveRegion="polite" testID="verify-error">{error}</Text>
      )}
      {!!info && !error && (
        <Text className="text-sm mb-3" style={{ color: colors.textSecondary }} accessibilityLiveRegion="polite" testID="verify-info">{info}</Text>
      )}
      <View className="flex-row items-center">
        <TouchableOpacity
          onPress={verify}
          disabled={loading}
          accessibilityRole="button"
          accessibilityLabel={t('auth.verify.submit')}
          accessibilityState={{ disabled: loading, busy: loading }}
          className="rounded-lg py-3 px-6 items-center mr-4"
          style={{ backgroundColor: Colors.primary, opacity: loading ? 0.6 : 1 }}
          testID="verify-submit"
        >
          {loading ? (
            <ActivityIndicator color={colors.card} />
          ) : (
            <Text className="font-bold" style={{ color: colors.card }}>{t('auth.verify.submit')}</Text>
          )}
        </TouchableOpacity>
        <TouchableOpacity onPress={resend} disabled={loading} accessibilityRole="button" testID="verify-resend">
          <Text className="text-sm" style={{ color: colors.error }}>{t('auth.verify.resend')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
