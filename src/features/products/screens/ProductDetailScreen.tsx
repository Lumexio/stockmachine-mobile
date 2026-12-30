import React, { useCallback, useEffect, useState } from 'react';
import { View, ScrollView, TouchableOpacity, ActivityIndicator, Alert, RefreshControl, Modal } from 'react-native';
import { SvgXml } from 'react-native-svg';
import * as Print from 'expo-print';
import { Text } from '@/components/AppText';
import { useTranslation } from 'react-i18next';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useThemeStore } from '@store/theme-store';
import { useProductsStore } from '../store/products-store';
import { StockActionSheet, StockAction } from '../components/StockActionSheet';
import { NAV_KEYS } from '@constants/nav-keys';
import type { ProductsStackParamList } from '../types';
import { ensureCodes, labelSheetHtml, qrSvg } from '../labels';

type Props = NativeStackScreenProps<
  ProductsStackParamList,
  typeof NAV_KEYS.PRODUCT_DETAIL
>;

export function ProductDetailScreen({ route, navigation }: Props) {
  const { t } = useTranslation();
  const { colors } = useThemeStore();
  const { id } = route.params;
  const { selectedProduct, loading, fetchById, entry, withdrawal, remove, products, update } =
    useProductsStore();
  const [sheetAction, setSheetAction] = useState<StockAction | null>(null);
  const [qr, setQr] = useState<{ svg: string; code: string } | null>(null);

  // A product without a barcode gets one here, so its sticker scans back to it.
  const showQr = async () => {
    if (!selectedProduct) return;
    const [labelled] = await ensureCodes([selectedProduct], products, update);
    setQr({ svg: await qrSvg(labelled.barcode), code: labelled.barcode });
  };

  const printQr = async () => {
    if (!selectedProduct || !qr) return;
    // Android's print dialog also offers "Save as PDF".
    await Print.printAsync({ html: await labelSheetHtml([{ name: selectedProduct.name, barcode: qr.code }]) });
  };

  const loadProduct = useCallback(() => {
    fetchById(id);
  }, [id, fetchById]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  const handleStockAction = async (quantity: number, notes: string) => {
    if (sheetAction === 'entry') {
      await entry(id, { quantity, notes });
    } else if (sheetAction === 'withdrawal') {
      await withdrawal(id, { quantity, notes });
    }
  };

  const handleDelete = () => {
    Alert.alert(t('actions.delete'), t('modals.deleteConfirm'), [
      { text: t('actions.cancel'), style: 'cancel' },
      {
        text: t('actions.delete'),
        style: 'destructive',
        onPress: async () => {
          await remove(id);
          navigation.goBack();
        },
      },
    ]);
  };

  if (loading || selectedProduct === null || selectedProduct.id !== id) {
    return (
      <View className="flex-1 items-center justify-center" style={{ backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.error} />
      </View>
    );
  }

  // A suggestion worth showing: there was recent use and it differs from the minimum set now.
  const suggestion = selectedProduct.suggested_min_stock != null && selectedProduct.suggested_min_stock !== selectedProduct.min_stock
    ? selectedProduct.suggested_min_stock
    : null;

  return (
    <ScrollView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={loadProduct} />
      }
    >
      <View className="p-4">
        <View className="rounded-3xl p-5 mb-4 " style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }}>
          <Text className="text-xl font-bold mb-1" style={{ color: colors.text }}>
            {selectedProduct.name}
          </Text>
          <View className="flex-row items-baseline mt-2">
            <Text className="text-4xl font-bold text-theme-error">
              {selectedProduct.quantity}
            </Text>
            <Text className="ml-2 text-sm" style={{ color: colors.textSecondary }}>
              {t('common.quantity')}
            </Text>
          </View>
        </View>

        {suggestion !== null && (
          <View className="rounded-3xl p-4 mb-4 flex-row items-center" style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }} testID="reorder-suggestion">
            <View className="flex-1 mr-3">
              <Text className="font-semibold" style={{ color: colors.text }}>
                {t('reorder.suggested', { count: suggestion, current: selectedProduct.min_stock })}
              </Text>
              <Text className="text-xs mt-1" style={{ color: colors.textSecondary }}>
                {t('reorder.basis', { use: selectedProduct.avg_daily_use, days: selectedProduct.lead_time_days ?? 7 })}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => update(selectedProduct.id, { min_stock: suggestion })}
              className="bg-primary rounded-full px-4 py-2"
              testID="apply-suggestion"
            >
              <Text className="text-white font-semibold">{t('reorder.apply')}</Text>
            </TouchableOpacity>
          </View>
        )}

        <View className="flex-row mb-4" style={{ gap: 12 }}>
          <TouchableOpacity
            onPress={() => setSheetAction('entry')}
            className="flex-1 bg-fill-success rounded-3xl py-4 items-center"
            testID="entry-button"
          >
            <Text className="text-white font-semibold">
              {t('actions.entry')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setSheetAction('withdrawal')}
            className="flex-1 bg-fill-warning rounded-3xl py-4 items-center"
            testID="withdrawal-button"
          >
            <Text className="text-white font-semibold">
              {t('actions.withdrawal')}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={showQr}
          className="border border-theme-border rounded-3xl py-3 items-center mb-3"
          testID="qr-button"
        >
          <Text className="font-medium" style={{ color: colors.text }}>
            {t('labels.showQr')}
          </Text>
        </TouchableOpacity>

        <View className="flex-row" style={{ gap: 12 }}>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate(NAV_KEYS.PRODUCT_FORM, {
                id: selectedProduct.id,
              })
            }
            className="flex-1 border border-theme-error rounded-3xl py-3 items-center"
            testID="edit-button"
          >
            <Text className="text-theme-error font-medium">
              {t('actions.edit')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleDelete}
            className="flex-1 border border-theme-error rounded-3xl py-3 items-center"
            testID="delete-button"
          >
            <Text className="text-theme-error font-medium">
              {t('actions.delete')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <StockActionSheet
        visible={sheetAction !== null}
        action={sheetAction}
        onClose={() => setSheetAction(null)}
        onConfirm={handleStockAction}
      />

      <Modal visible={qr !== null} transparent animationType="fade" onRequestClose={() => setQr(null)}>
        <View className="flex-1 justify-center items-center bg-black/50 p-6">
          <View className="w-full p-6 items-center bg-theme-card" style={{ gap: 12 }} testID="qr-modal">
            {/* White behind the QR in every theme: scanners need dark modules on a light background. */}
            <View style={{ backgroundColor: '#FFFFFF', padding: 12 }}>
              {qr && <SvgXml xml={qr.svg} width={220} height={220} />}
            </View>
            <Text className="text-lg font-bold text-center" style={{ color: colors.text }}>{selectedProduct.name}</Text>
            <Text style={{ color: colors.textSecondary, fontVariant: ['tabular-nums'] }} testID="qr-code-text">{qr?.code}</Text>
            <TouchableOpacity onPress={printQr} className="bg-primary w-full py-3 items-center" testID="qr-print-button">
              <Text className="text-white font-bold">{t('labels.print')}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setQr(null)} className="w-full py-3 items-center">
              <Text style={{ color: colors.textSecondary }}>{t('actions.close')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}
