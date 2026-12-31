import React, { useState } from 'react';
import { View, Switch } from 'react-native';
import { Text } from '@/components/AppText';
import { useTranslation } from 'react-i18next';
import { apiClient } from '@api/axios-client';
import { useAuthStore } from '@store/auth-store';
import { useThemeStore } from '@store/theme-store';
import { Colors } from '@constants/theme';

/** Turns the Monday summary email on or off (owners and admins get it). */
export function WeeklyDigestSwitch() {
  const { t } = useTranslation();
  const { colors } = useThemeStore();
  const user = useAuthStore((s) => s.user);
  const updateUser = useAuthStore((s) => s.updateUser);
  // Shows the saved preference (older servers omit it: on), or the value being saved until the server answers.
  const [pending, setPending] = useState<boolean | null>(null);
  const enabled = pending ?? user?.weekly_digest !== false;

  const save = async (value: boolean) => {
    setPending(value);
    try {
      await apiClient.post('/auth/profile', { weekly_digest: value });
      updateUser({ weekly_digest: value });
    } catch {
      // nothing saved: the switch goes back to the stored value
    } finally {
      setPending(null);
    }
  };

  return (
    <View className="rounded-3xl p-4 flex-row items-center" style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border }}>
      <View className="flex-1 mr-3">
        <Text className="font-bold" style={{ color: colors.text }}>{t('digest.label')}</Text>
        <Text className="text-xs mt-1" style={{ color: colors.textSecondary }}>{t('digest.hint')}</Text>
      </View>
      <Switch
        value={enabled}
        onValueChange={save}
        disabled={pending !== null}
        trackColor={{ true: Colors.primary }}
        accessibilityLabel={t('digest.label')}
        testID="weekly-digest"
      />
    </View>
  );
}
