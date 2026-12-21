import React, { useCallback, useEffect } from 'react';
import { View, FlatList, TouchableOpacity, RefreshControl, Alert } from 'react-native';
import { Text } from '@/components/AppText';
import { useTranslation } from 'react-i18next';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useThemeStore } from '@store/theme-store';
import { useAuthStore } from '@store/auth-store';
import { useSuppliersStore } from '../store/suppliers-store';
import { NAV_KEYS } from '@constants/nav-keys';
import type { SuppliersStackParamList } from '../types';

type Props = NativeStackScreenProps<
  SuppliersStackParamList,
  typeof NAV_KEYS.SUPPLIER_LIST
>;

export function SupplierListScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const { colors } = useThemeStore();
  const { suppliers, loading, fetchAll, remove } = useSuppliersStore();
  const currentLocationId = useAuthStore(s => s.currentLocationId);

  useEffect(() => {
    fetchAll();
  }, [fetchAll, currentLocationId]);

  const onRefresh = useCallback(() => {
    fetchAll();
  }, [fetchAll]);

  const handleDelete = (id: number) => {
    Alert.alert(t('actions.delete'), t('modals.deleteConfirm'), [
      { text: t('actions.cancel'), style: 'cancel' },
      {
        text: t('actions.delete'),
        style: 'destructive',
        onPress: () => remove(id),
      },
    ]);
  };

  return (
    <View className="flex-1" style={{ backgroundColor: colors.background }}>
      <FlatList
        data={suppliers}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={onRefresh} />
        }
        contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
        ListEmptyComponent={
          !loading ? (
            <Text className="text-center text-theme-textSecondary mt-12">
              {t('common.noData')}
            </Text>
          ) : null
        }
        renderItem={({ item }) => (
          <View className="rounded-3xl p-4 mb-3  flex-row items-center" style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }}>
            <View className="flex-1">
              <Text className="text-base font-medium" style={{ color: colors.text }}>
                {item.name}
              </Text>
              {item.contact_name ? (
                <Text className="text-sm mt-1" style={{ color: colors.textSecondary }}>
                  {item.contact_name}
                </Text>
              ) : null}
              {item.email ? (
                <Text className="text-sm mt-1" style={{ color: colors.textSecondary }}>
                  {item.email}
                </Text>
              ) : null}
              {item.phone ? (
                <Text className="text-sm mt-1" style={{ color: colors.textSecondary }}>
                  {item.phone}
                </Text>
              ) : null}
            </View>
            <View className="flex-row" style={{ gap: 8 }}>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate(NAV_KEYS.SUPPLIER_FORM, { id: item.id })
                }
                className="px-3 py-1 border border-theme-error rounded-lg"
              >
                <Text className="text-theme-error text-sm">
                  {t('actions.edit')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleDelete(item.id)}
                className="px-3 py-1 bg-primary-tint border border-theme-error rounded-lg"
              >
                <Text className="text-theme-error text-sm">
                  {t('actions.delete')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <TouchableOpacity
        onPress={() => {
          if (!currentLocationId) {
            import('react-native').then(rn => rn.Alert.alert(t('common.error'), t('messages.error.noLocation') || 'Please create or select a location first.'));
            return;
          }
          navigation.navigate(NAV_KEYS.SUPPLIER_FORM, {})
        }}
        className="absolute bottom-6 right-6 bg-primary w-14 h-14 rounded-full items-center justify-center shadow-lg"
        testID="add-supplier-button"
      >
        <Text
          className="text-white text-3xl font-light"
          style={{ lineHeight: 36 }}
        >
          +
        </Text>
      </TouchableOpacity>
    </View>
  );
}
