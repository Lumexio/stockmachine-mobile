import React, { useState } from 'react';
import { View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Text, TextInput } from '@/components/AppText';
import { useTranslation } from 'react-i18next';
import * as SecureStore from 'expo-secure-store';
import { apiClient, ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from '@api/axios-client';
import { useThemeStore } from '@store/theme-store';
import { Colors } from '@constants/theme';

type Message = { kind: 'success' | 'error'; text: string } | null;

export function ChangePasswordForm() {
  const { t } = useTranslation();
  const { colors } = useThemeStore();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<Message>(null);

  const inputProps = {
    className: 'rounded-lg px-3 py-2 mb-3',
    style: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, color: colors.text },
    placeholderTextColor: colors.textSecondary,
    secureTextEntry: true,
  };
  const fail = (key: string) => setMessage({ kind: 'error', text: t(key) });

  const submit = async () => {
    setMessage(null);
    if (!current) return fail('forms.validation.required');
    if (next.length < 8) return fail('auth.reset.tooShort');
    if (next !== confirm) return fail('auth.reset.mismatch');

    setSaving(true);
    try {
      const res = await apiClient.post('/auth/change-password', { currentPassword: current, newPassword: next });
      // The server signs out every other session and hands this device a new pair.
      const tokens = res?.data?.data;
      if (tokens?.access_token && tokens?.refresh_token) {
        await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, tokens.access_token);
        await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, tokens.refresh_token);
      }
      setCurrent('');
      setNext('');
      setConfirm('');
      setMessage({ kind: 'success', text: t('auth.changePassword.success') });
    } catch (e: any) {
      const serverMessage = String(e?.response?.data?.message ?? '');
      if (serverMessage.includes('Current password')) fail('auth.changePassword.wrongCurrent');
      else if (serverMessage === 'PASSWORD_RESET_REQUIRED') fail('auth.resetRequired');
      else fail('auth.reset.failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <View className="rounded-3xl p-4" style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border }}>
      <Text className="text-base font-bold mb-4" style={{ color: colors.text }}>
        {t('auth.changePassword.title')}
      </Text>
      <TextInput
        {...inputProps}
        placeholder={t('auth.changePassword.currentPassword')}
        value={current}
        onChangeText={setCurrent}
        testID="current-password"
      />
      <TextInput
        {...inputProps}
        placeholder={t('auth.reset.newPassword')}
        value={next}
        onChangeText={setNext}
        testID="new-password"
      />
      <TextInput
        {...inputProps}
        placeholder={t('auth.reset.confirmPassword')}
        value={confirm}
        onChangeText={setConfirm}
        testID="confirm-password"
      />
      {!!message && (
        <Text
          className="text-sm mb-3"
          style={{ color: message.kind === 'error' ? colors.error : colors.text }}
          testID="password-message"
        >
          {message.text}
        </Text>
      )}
      <TouchableOpacity
        onPress={submit}
        disabled={saving}
        className="rounded-lg p-3 items-center"
        style={{ backgroundColor: Colors.primary, opacity: saving ? 0.6 : 1 }}
        testID="password-submit"
      >
        {saving ? (
          <ActivityIndicator color={colors.card} />
        ) : (
          <Text className="font-bold" style={{ color: colors.card }}>
            {t('auth.changePassword.submit')}
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
}
