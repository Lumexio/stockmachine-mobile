import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, Linking } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text } from '@/components/AppText';
import { useTranslation } from 'react-i18next';
import { apiClient } from '@api/axios-client';
import { useAuthStore } from '@store/auth-store';
import { useThemeStore } from '@store/theme-store';

// Invitations, Mercado Libre and plans are handled on the web app.
const WEB = 'https://app.stockmachine.online';

type Step = { key: 'product' | 'stockEntry' | 'labels' | 'teammate' | 'mercadolibre'; done: boolean; locked: boolean };
type Checklist = { show: boolean; steps: Step[] };

/**
 * First-week checklist for owners and admins; it hides itself once every open step is done.
 * refreshKey: bump it (dashboard pull-to-refresh) to load it again.
 */
export function SetupChecklist({ refreshKey = 0, onOpenProducts }: { refreshKey?: number; onOpenProducts: () => void }) {
  const { t } = useTranslation();
  const { colors } = useThemeStore();
  const role = useAuthStore((s) => s.user?.role);
  const canSetUp = ['owner', 'admin'].includes(role ?? '');
  const [checklist, setChecklist] = useState<Checklist | null>(null);

  useEffect(() => {
    if (!canSetUp) return;
    let current = true; // a newer refresh supersedes this request, whichever finishes last
    apiClient.get<{ data: Checklist }>('/dashboard/onboarding')
      .then((res) => { if (current) setChecklist(res.data.data); })
      .catch(() => { if (current) setChecklist(null); }); // offline or older server: the dashboard works without it
    return () => { current = false; };
  }, [refreshKey, canSetUp]);

  if (!canSetUp || !checklist?.show) return null;
  const open = checklist.steps.filter((step) => !step.locked);
  const done = open.filter((step) => step.done).length;

  const go = (step: Step) => {
    if (step.locked || step.key === 'teammate') return Linking.openURL(`${WEB}/profile`).catch(() => null);
    if (step.key === 'mercadolibre') return Linking.openURL(`${WEB}/settings`).catch(() => null);
    return onOpenProducts();
  };

  return (
    <View className="rounded-xl p-4 mb-4 border" style={{ backgroundColor: colors.card, borderColor: colors.border }} testID="setup-checklist">
      <View className="flex-row justify-between items-center mb-3">
        <Text className="font-bold" style={{ color: colors.text }}>{t('setupChecklist.title')}</Text>
        <Text className="text-sm" style={{ color: colors.textSecondary }} testID="setup-progress">
          {t('setupChecklist.progress', { done, total: open.length })}
        </Text>
      </View>
      {checklist.steps.map((step) => (
        <TouchableOpacity
          key={step.key}
          disabled={step.done}
          onPress={() => go(step)}
          className="flex-row items-center py-2"
          accessibilityRole="button"
          accessibilityState={{ disabled: step.done, checked: step.done }}
          testID={`setup-${step.key}`}
        >
          <MaterialCommunityIcons
            name={step.done ? 'check-circle' : 'circle-outline'}
            size={22}
            color={step.done ? colors.success : colors.textSecondary}
          />
          <View className="flex-1 ml-3">
            <Text style={{ color: step.done ? colors.textSecondary : colors.text }}>
              {t(`setupChecklist.${step.key}`)}
              {step.locked ? `  · ${t('setupChecklist.pro')}` : ''}
            </Text>
            {!step.done && (
              <Text className="text-xs" style={{ color: colors.textSecondary }}>{t(`setupChecklist.${step.key}Hint`)}</Text>
            )}
          </View>
          {!step.done && <MaterialCommunityIcons name="chevron-right" size={20} color={colors.textSecondary} />}
        </TouchableOpacity>
      ))}
    </View>
  );
}
