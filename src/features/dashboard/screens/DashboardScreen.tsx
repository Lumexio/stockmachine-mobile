import React, { useCallback, useEffect, useState } from 'react';
import { View, ScrollView, ActivityIndicator, RefreshControl } from 'react-native';
import { Text } from '@/components/AppText';
import { useTranslation } from 'react-i18next';
import { useDashboardStore } from '../store/dashboard-store';
import { KpiCard } from '../components/KpiCard';
import { MovementsChart } from '../components/MovementsChart';
import { useThemeStore } from '@store/theme-store';
import { useAuthStore } from '@store/auth-store';
import { NAV_KEYS } from '@constants/nav-keys';
import { VerifyEmailBanner } from '@features/auth/components/VerifyEmailBanner';
import { TrialBanner } from '@features/auth/components/TrialBanner';
import { PlanUsageCard } from '../components/PlanUsageCard';
import { SetupChecklist } from '../components/SetupChecklist';

import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

export function DashboardScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const { summary, movements, topProducts, loading, fetchAll } = useDashboardStore();
  const { colors } = useThemeStore();
  const currentLocationId = useAuthStore(s => s.currentLocationId);

  useEffect(() => {
    fetchAll();
  }, [fetchAll, currentLocationId]);

  const [refreshes, setRefreshes] = useState(0);
  const onRefresh = useCallback(() => {
    fetchAll();
    setRefreshes((n) => n + 1);
  }, [fetchAll]);

  const totalEntries = movements.reduce((acc, cur) => acc + cur.entries, 0);
  const totalWithdrawals = movements.reduce((acc, cur) => acc + cur.withdrawals, 0);

  if (loading && summary === null) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.error} />
      </View>
    );
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={onRefresh} />
      }
    >
      <View className="p-4">
        <VerifyEmailBanner />
        <TrialBanner />
        <SetupChecklist
          refreshKey={refreshes}
          onOpenProducts={() => navigation.navigate(NAV_KEYS.PRODUCTS_STACK, { screen: NAV_KEYS.PRODUCT_LIST })}
        />
        <PlanUsageCard refreshKey={refreshes} />
        <View className="flex-row flex-wrap">
          <KpiCard
            label={t('dashboard.totalProducts')}
            value={summary?.total_products ?? 0}
          />
          <KpiCard
            label={t('dashboard.totalStock')}
            value={summary?.total_stock ?? 0}
          />
          <KpiCard
            label={t('dashboard.totalValue')}
            value={`$${(summary?.total_value ?? 0).toFixed(2)}`}
            accent={colors.success}
          />
          <KpiCard
            label={t('dashboard.lowStock')}
            value={summary?.low_stock_count ?? 0}
            onPress={() => {
              navigation.navigate(NAV_KEYS.PRODUCTS_STACK, {
                screen: NAV_KEYS.PRODUCT_LIST,
                params: { filter: 'low_stock' }
              });
            }}
            accent={
              (summary?.low_stock_count ?? 0) > 0 ? colors.warning : colors.text
            }
          />
          <KpiCard
            label={t('dashboard.movementsToday')}
            value={summary?.movements_today ?? 0}
          />
          <KpiCard
            label={t('dashboard.totalEntries')}
            value={totalEntries}
            accent={colors.info}
          />
          <KpiCard
            label={t('dashboard.totalWithdrawals')}
            value={totalWithdrawals}
            accent={colors.error}
          />
        </View>
      </View>

      {movements.length > 0 && (
        <MovementsChart data={movements} label={t('dashboard.movements')} />
      )}

      <View className="px-4 pb-8">
        <Text className="text-base font-semibold mb-2" style={{ color: colors.text }}>
          {t('dashboard.topProducts')}
        </Text>
        {topProducts.map((p) => (
          <View
            key={p.id}
            className="flex-row justify-between items-center py-3 border-b"
            style={{ borderBottomColor: colors.border }}
          >
            <Text className="flex-1" style={{ color: colors.text }}>{p.name}</Text>
            <Text className="text-sm" style={{ color: colors.textSecondary }}>{p.quantity}</Text>
          </View>
        ))}
        {topProducts.length === 0 && (
          <Text className="text-center mt-4" style={{ color: colors.textSecondary }}>
            {t('common.noData')}
          </Text>
        )}
      </View>
    </ScrollView>
  );
}
