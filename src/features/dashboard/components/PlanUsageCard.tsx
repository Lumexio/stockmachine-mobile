import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, Linking } from 'react-native';
import { Text } from '@/components/AppText';
import { useTranslation } from 'react-i18next';
import { apiClient } from '@api/axios-client';
import { useAuthStore } from '@store/auth-store';
import { useThemeStore } from '@store/theme-store';
import { Colors } from '@constants/theme';

// Plans are bought on the web (one billing surface for every platform), like the profile's plan button.
const WEB_PROFILE_URL = 'https://app.stockmachine.online/profile';

type Status = {
  plan_id: 'free' | 'pro' | 'max';
  plan_name: string;
  limits: { maxProducts: number; maxLocations: number };
  usage: { products: number; locations: number; accounts: number };
  seats: number;
};

/** Usage against each plan limit, with a nudge once every limit is at 80% (on Free one location and one account are full from day one). */
/** refreshKey: bump it (dashboard pull-to-refresh) to load the status again, also after a failed load. */
export function PlanUsageCard({ refreshKey = 0 }: { refreshKey?: number }) {
  const { t } = useTranslation();
  const { colors } = useThemeStore();
  const role = useAuthStore((s) => s.user?.role);
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    let current = true; // a newer refresh supersedes this request, whichever finishes last
    apiClient.get<{ data: Status }>('/billing/subscription')
      .then((res) => { if (current) setStatus(res.data.data); })
      .catch(() => { if (current) setStatus(null); }); // offline or older server: the dashboard works without it
    return () => { current = false; };
  }, [refreshKey]);

  if (!status?.usage) return null;
  const meters = [
    { key: 'products', used: status.usage.products, limit: status.limits.maxProducts },
    { key: 'locations', used: status.usage.locations, limit: status.limits.maxLocations },
    { key: 'accounts', used: status.usage.accounts, limit: status.seats },
  ].map((meter) => {
    const percent = meter.limit ? Math.min(100, (meter.used / meter.limit) * 100) : 0;
    return { ...meter, percent, color: percent >= 100 ? colors.error : percent >= 80 ? colors.warning : Colors.primary };
  });
  // Only a full product limit stops new items; on Free one location and one account are full from day one.
  const atLimit = meters[0]?.percent >= 100;
  const nearLimit = meters.every((meter) => meter.percent >= 80);
  const canUpgrade = status.plan_id !== 'max' && ['owner', 'admin'].includes(role ?? '');

  return (
    <View className="rounded-xl p-4 mb-4 border" style={{ backgroundColor: colors.card, borderColor: colors.border }} testID="plan-usage">
      <Text className="font-bold mb-3" style={{ color: colors.text }}>{t('usage.title', { plan: status.plan_name })}</Text>
      {meters.map((meter) => (
        <View key={meter.key} className="mb-3">
          <View className="flex-row justify-between mb-1">
            <Text className="text-sm" style={{ color: colors.textSecondary }}>{t(`usage.${meter.key}`)}</Text>
            <Text className="text-sm" style={{ color: colors.text }} testID={`usage-${meter.key}`}>
              {meter.used.toLocaleString()} / {meter.limit.toLocaleString()}
            </Text>
          </View>
          <View
            className="h-2 rounded-full overflow-hidden"
            style={{ backgroundColor: colors.border }}
            accessibilityRole="progressbar"
            accessibilityLabel={t(`usage.${meter.key}`)}
            accessibilityValue={{ min: 0, max: meter.limit, now: meter.used }}
          >
            <View className="h-2 rounded-full" style={{ width: `${meter.percent}%`, backgroundColor: meter.color }} />
          </View>
        </View>
      ))}
      {nearLimit && (
        <View testID="usage-nudge">
          <Text className="text-sm mb-3" style={{ color: atLimit ? colors.error : colors.warning }}>
            {t(`usage.${atLimit ? 'atLimit' : 'nearLimit'}${status.plan_id === 'max' ? 'Max' : ''}`)}
          </Text>
          {canUpgrade && (
            <TouchableOpacity
              onPress={() => Linking.openURL(WEB_PROFILE_URL).catch(() => null)}
              className="rounded-full py-3 items-center bg-primary"
              accessibilityRole="link"
              accessibilityHint={t('billing.opensBrowser')}
              testID="usage-upgrade"
            >
              <Text className="text-white font-semibold">{t('usage.seePlans')}</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
}
