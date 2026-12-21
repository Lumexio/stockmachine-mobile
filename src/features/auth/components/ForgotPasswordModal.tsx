import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, ActivityIndicator, Modal } from 'react-native';
import { Text, TextInput } from '@/components/AppText';
import { useTranslation } from 'react-i18next';
import { apiClient } from '@api/axios-client';
import { useThemeStore } from '@store/theme-store';
import { Colors } from '@constants/theme';

type Props = {
  visible: boolean;
  initialEmail?: string;
  onClose: () => void;
  onDone: (email: string) => void;
};

export function ForgotPasswordModal({ visible, initialEmail = '', onClose, onDone }: Props) {
  const { t } = useTranslation();
  const { colors } = useThemeStore();
  const inputProps = {
    className: 'border rounded-lg px-4 py-3 mb-3',
    style: { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text },
    placeholderTextColor: colors.textSecondary,
  };
  const [step, setStep] = useState<'request' | 'reset'>('request');
  const [email, setEmail] = useState(initialEmail);
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Each opening starts fresh with the email typed on the login screen.
  useEffect(() => {
    if (!visible) return;
    setStep('request');
    setEmail(initialEmail);
    setCode('');
    setPassword('');
    setConfirm('');
    setError('');
  }, [visible, initialEmail]);

  const requestCode = async () => {
    setError('');
    if (!email.trim()) return setError(t('forms.validation.required'));
    setLoading(true);
    try {
      await apiClient.post('/auth/forgot-password', { email: email.trim() });
      setStep('reset');
    } catch {
      setError(t('auth.reset.failed'));
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async () => {
    setError('');
    if (!code.trim()) return setError(t('forms.validation.required'));
    if (password.length < 8) return setError(t('auth.reset.tooShort'));
    if (password !== confirm) return setError(t('auth.reset.mismatch'));
    setLoading(true);
    try {
      await apiClient.post('/auth/reset-password', {
        email: email.trim(),
        code: code.trim().toUpperCase(),
        password,
      });
      onDone(email.trim());
    } catch (e: any) {
      setError(e?.response?.status === 400 ? t('auth.reset.invalidCode') : t('auth.reset.failed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View className="flex-1 justify-center items-center bg-black/50 px-6">
        <View className="rounded-2xl p-6 w-full" style={{ backgroundColor: colors.card }}>
          <Text className="text-lg font-bold mb-2" style={{ color: colors.text }}>{t('auth.reset.title')}</Text>
          <Text className="text-sm mb-4" style={{ color: colors.textSecondary }}>
            {step === 'request' ? t('auth.reset.intro') : t('auth.reset.codeSent')}
          </Text>

          {step === 'request' ? (
            <TextInput
              {...inputProps}
              placeholder={t('auth.email')}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              testID="reset-email"
            />
          ) : (
            <>
              <TextInput
                {...inputProps}
                placeholder={t('auth.reset.code')}
                value={code}
                onChangeText={setCode}
                autoCapitalize="characters"
                autoComplete="one-time-code"
                testID="reset-code"
              />
              <TextInput
                {...inputProps}
                placeholder={t('auth.reset.newPassword')}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                testID="reset-password"
              />
              <TextInput
                {...inputProps}
                placeholder={t('auth.reset.confirmPassword')}
                value={confirm}
                onChangeText={setConfirm}
                secureTextEntry
                testID="reset-confirm"
              />
            </>
          )}

          {!!error && (
            <Text className="text-sm mb-3" style={{ color: colors.error }} testID="reset-error">
              {error}
            </Text>
          )}

          <TouchableOpacity
            onPress={step === 'request' ? requestCode : resetPassword}
            disabled={loading}
            className="rounded-lg py-3 items-center mb-3"
            style={{ backgroundColor: Colors.primary, opacity: loading ? 0.6 : 1 }}
            testID="reset-submit"
          >
            {loading ? (
              <ActivityIndicator color={colors.card} />
            ) : (
              <Text className="text-white font-semibold">
                {step === 'request' ? t('auth.reset.sendCode') : t('auth.reset.submit')}
              </Text>
            )}
          </TouchableOpacity>

          <View className="flex-row justify-between">
            {step === 'reset' ? (
              <TouchableOpacity onPress={() => setStep('request')}>
                <Text className="text-sm" style={{ color: colors.error }}>{t('auth.reset.resend')}</Text>
              </TouchableOpacity>
            ) : (
              <View />
            )}
            <TouchableOpacity onPress={onClose}>
              <Text className="text-sm" style={{ color: colors.textSecondary }}>{t('actions.cancel')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
