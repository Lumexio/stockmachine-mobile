import React, { useCallback, useEffect, useState } from 'react';
import { View, FlatList, TouchableOpacity, RefreshControl, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text, TextInput } from '@/components/AppText';
import { useTranslation } from 'react-i18next';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useThemeStore } from '@store/theme-store';
import { useAuthStore } from '@store/auth-store';
import { useProductsStore } from '../store/products-store';
import { NAV_KEYS } from '@constants/nav-keys';
import type { ProductsStackParamList } from '../types';
import { BarcodeScanner } from '../components/BarcodeScanner';
import * as Print from 'expo-print';
import { ensureCodes, labelSheetHtml } from '../labels';

type Props = NativeStackScreenProps<
  ProductsStackParamList,
  typeof NAV_KEYS.PRODUCT_LIST
>;

export function ProductListScreen({ navigation, route }: Props) {
  const { t } = useTranslation();
  const { colors } = useThemeStore();
  const { products, loading, error, fetchAll, update } = useProductsStore();
  const currentLocationId = useAuthStore(s => s.currentLocationId);
  const user = useAuthStore(s => s.user);
  const [search, setSearch] = useState('');
  const [scanning, setScanning] = useState(false);
  // Label mode: rows toggle a selection instead of opening the product; null means off.
  const [picked, setPicked] = useState<Set<number> | null>(null);

  const filterMode = route.params?.filter;

  useEffect(() => {
    if (filterMode === 'low_stock') {
      navigation.setOptions({ title: t('dashboard.lowStock') });
    }
  }, [navigation, filterMode, t]);

  const currentPlan = user?.organization?.plan_id || 'free';
  const itemsLimitReached = 
    (currentPlan === 'free' && products.length >= 50) ||
    (currentPlan === 'pro' && products.length >= 150) ||
    (currentPlan === 'max' && products.length >= 500);

  useEffect(() => {
    fetchAll();
  }, [fetchAll, currentLocationId]);

  const onRefresh = useCallback(() => {
    fetchAll();
  }, [fetchAll]);

  /** New product, with the same location and plan checks as the + button; barcode comes from a scan. */
  const startCreate = (barcode?: string) => {
    if (!currentLocationId) {
      Alert.alert(t('common.error'), t('messages.error.noLocation'));
      return;
    }
    if (itemsLimitReached) {
      Alert.alert(t('products.limitTitle'), t('products.limitBody'));
      return;
    }
    navigation.navigate(NAV_KEYS.PRODUCT_FORM, barcode ? { barcode } : {});
  };

  const togglePicked = (id: number) =>
    setPicked((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });

  /** Prints a sticker sheet for the picked products, giving codes to those without a barcode first. */
  const printLabels = async () => {
    const chosen = products.filter((p) => picked?.has(p.id));
    if (!chosen.length) return;
    const labelled = await ensureCodes(chosen, products, update);
    await Print.printAsync({ html: await labelSheetHtml(labelled) });
    setPicked(null);
  };

  // Matches the products already on the phone, so scanning works offline.
  const onScanned = (code: string) => {
    setScanning(false);
    const match = products.find((p) => p.barcode?.trim() === code);
    if (match) {
      navigation.navigate(NAV_KEYS.PRODUCT_DETAIL, { id: match.id });
      return;
    }
    Alert.alert(t('scan.notFoundTitle'), t('scan.notFoundBody', { code }), [
      { text: t('actions.cancel'), style: 'cancel' },
      { text: t('scan.create'), onPress: () => startCreate(code) },
    ]);
  };

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    if (filterMode === 'low_stock') {
      return matchSearch && (p.quantity || 0) <= (p.min_stock || 0);
    }
    return matchSearch;
  });

  return (
    <View className="flex-1" style={{ backgroundColor: colors.background }}>
      <View className="px-4 pt-4 pb-2">
        <TextInput
          className="border rounded-full px-4 py-2"
          style={{ backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }}
          placeholderTextColor={colors.textSecondary}
          placeholder={t('common.search')}
          value={search}
          onChangeText={setSearch}
          testID="search-input"
        />
        {picked === null && (
          <TouchableOpacity onPress={() => setPicked(new Set())} className="flex-row items-center mt-2 py-2" testID="labels-mode-button">
            <MaterialCommunityIcons name="qrcode" size={20} color={colors.text} />
            <Text className="ml-2" style={{ color: colors.text }}>{t('labels.printMany')}</Text>
          </TouchableOpacity>
        )}
        {error ? (
          <Text className="mt-2 text-sm" style={{ color: colors.error }} testID="products-error">
            {error}
          </Text>
        ) : null}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={onRefresh} />
        }
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 80 }}
        ListEmptyComponent={
          !loading ? (
            <Text className="text-center text-theme-textSecondary mt-12">
              {t('common.noData')}
            </Text>
          ) : null
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              picked ? togglePicked(item.id) : navigation.navigate(NAV_KEYS.PRODUCT_DETAIL, { id: item.id })
            }
            accessibilityState={picked ? { checked: picked.has(item.id) } : undefined}
            className="rounded-3xl p-4 mb-3 "
            style={{ backgroundColor: colors.card, borderColor: picked?.has(item.id) ? colors.error : colors.border, borderWidth: picked?.has(item.id) ? 2 : 1 }}
            testID={`product-item-${item.id}`}
          >
            <View className="flex-row items-center">
              {picked && (
                <MaterialCommunityIcons
                  name={picked.has(item.id) ? 'checkbox-marked' : 'checkbox-blank-outline'}
                  size={22}
                  color={picked.has(item.id) ? colors.error : colors.textSecondary}
                  style={{ marginRight: 8 }}
                />
              )}
              <Text className="text-base font-medium" style={{ color: colors.text }}>
                {item.name}
              </Text>
            </View>
            <Text className="text-sm mt-1" style={{ color: colors.textSecondary }}>
              {t('tables.products.columns.quantity')}: {item.quantity}
            </Text>
          </TouchableOpacity>
        )}
      />

      {picked ? (
        <View className="absolute bottom-0 left-0 right-0 flex-row items-center p-4 bg-theme-card border-t border-theme-border" style={{ gap: 12 }}>
          <TouchableOpacity onPress={() => setPicked(new Set(filtered.map((p) => p.id)))} className="py-3 px-2" testID="labels-select-all">
            <Text style={{ color: colors.text }}>{t('labels.selectAll')}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setPicked(null)} className="py-3 px-2" testID="labels-cancel">
            <Text style={{ color: colors.textSecondary }}>{t('actions.cancel')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={printLabels}
            disabled={picked.size === 0}
            className={`flex-1 py-3 items-center ${picked.size ? 'bg-primary' : 'bg-gray-400'}`}
            testID="labels-print"
          >
            <Text className="text-white font-bold">{t('labels.printCount', { count: picked.size })}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
        <TouchableOpacity
          onPress={() => setScanning(true)}
          accessibilityLabel={t('scan.action')}
          className="absolute bottom-24 right-6 w-14 h-14 rounded-full items-center justify-center shadow-lg bg-theme-card border border-theme-border"
          testID="scan-product-button"
        >
          <MaterialCommunityIcons name="barcode-scan" size={26} color={colors.text} />
        </TouchableOpacity>

        <BarcodeScanner visible={scanning} onClose={() => setScanning(false)} onScanned={onScanned} />

        <TouchableOpacity
          onPress={() => startCreate()}
          className={`absolute bottom-6 right-6 w-14 h-14 rounded-full items-center justify-center shadow-lg ${itemsLimitReached ? 'bg-gray-400' : 'bg-primary'}`}
          testID="add-product-button"
        >
          <Text
            className="text-white text-3xl font-light"
            style={{ lineHeight: 36 }}
          >
            +
          </Text>
        </TouchableOpacity>
        </>
      )}
    </View>
  );
}
