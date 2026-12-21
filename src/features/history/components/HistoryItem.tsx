import React from 'react';
import { parseServerDate } from '../../../utils/server-date';
import { View } from 'react-native';
import { Text } from '@/components/AppText';
import { useTranslation } from 'react-i18next';
import { useThemeStore, type ColorSchemeConfig } from '@store/theme-store';
import type { HistoryRecord } from '../api/history-api';

// Theme status colours, readable on cards in every scheme (see constants/theme.test.ts).
const OPERATION_COLORS: Record<string, keyof ColorSchemeConfig> = {
  entry: 'success',
  withdrawal: 'error',
  create: 'info',
  update: 'warning',
  delete: 'textSecondary',
};

interface HistoryItemProps {
  record: HistoryRecord;
}

export function HistoryItem({ record }: HistoryItemProps) {
  const { t } = useTranslation();
  const colors = useThemeStore((s) => s.colors);
  const badgeColor = colors[OPERATION_COLORS[record.operation] ?? 'textSecondary'];
  const date = parseServerDate(record.created_at).toLocaleDateString();

  const qtyChange =
    record.quantity_before !== null && record.quantity_after !== null
      ? `${record.quantity_before} → ${record.quantity_after}`
      : null;

  return (
    <View className="bg-theme-card rounded-3xl p-4 mb-3 ">
      <View className="flex-row items-center justify-between mb-2">
        <View
          className="px-2 rounded"
          style={{ paddingVertical: 2, backgroundColor: `${badgeColor}22` }}
        >
          <Text
            className="text-xs font-semibold capitalize"
            style={{ color: badgeColor }}
          >
            {t(`history.operations.${record.operation}`, { defaultValue: record.operation })}
          </Text>
        </View>
        <Text className="text-xs text-theme-textSecondary">{date}</Text>
      </View>

      <Text className="text-sm text-theme-text">
        {t('history.entity')}: {t(`history.entities.${record.entity_type}`, { defaultValue: record.entity_type })} #{record.entity_id}
      </Text>

      {qtyChange !== null && (
        <Text className="text-sm text-theme-textSecondary mt-1">
          {t('history.quantityBefore')} / {t('history.quantityAfter')}:{' '}
          {qtyChange}
        </Text>
      )}

      {record.notes !== null && record.notes.length > 0 && (
        <Text className="text-xs text-theme-textSecondary mt-1 italic">
          {record.notes}
        </Text>
      )}
    </View>
  );
}
