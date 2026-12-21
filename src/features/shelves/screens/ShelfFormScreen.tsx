import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { Text, TextInput } from '@/components/AppText';
import { useTranslation } from 'react-i18next';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useThemeStore } from '@store/theme-store';
import { Colors } from '@constants/theme';
import { useShelvesStore } from '../store/shelves-store';
import { NAV_KEYS } from '@constants/nav-keys';
import type { ShelvesStackParamList } from '../types';

type Props = NativeStackScreenProps<
  ShelvesStackParamList,
  typeof NAV_KEYS.SHELF_FORM
>;

export function ShelfFormScreen({ route, navigation }: Props) {
  const { t } = useTranslation();
  const { colors } = useThemeStore();
  const { id } = route.params;
  const isEdit = id !== undefined;
  const { selectedShelf, create, update, fetchById } = useShelvesStore();

  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (isEdit && id !== undefined) {
      fetchById(id);
    }
  }, [id, isEdit, fetchById]);

  useEffect(() => {
    if (isEdit && selectedShelf) {
      setName(selectedShelf.name);
    }
  }, [isEdit, selectedShelf]);

  const handleSave = async () => {
    if (!name.trim()) {
      setFormError(t('forms.validation.required'));
      return;
    }
    setFormError('');
    setSaving(true);
    try {
      if (isEdit && id !== undefined) {
        await update(id, { name: name.trim() });
      } else {
        await create({ name: name.trim() });
      }
      navigation.goBack();
    } catch (error: any) {
      const msg = error?.response?.data?.message || error?.message || t('messages.error.create');
      setFormError(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView className="flex-1" style={{ backgroundColor: colors.background }}>
        {!!formError && (
          <View style={{ backgroundColor: `${Colors.primary}20`, padding: 12, borderRadius: 0, marginBottom: 16, marginTop: 16, marginHorizontal: 16 }}>
            <Text style={{ color: colors.error, fontSize: 14 }}>{formError}</Text>
          </View>
        )}
      <View className="p-4" style={{ gap: 16 }}>
        <View>
          <Text className="text-sm mb-1" style={{ color: colors.text }}>
            {t('forms.label.shelves.name')}
          </Text>
          <TextInput
            className="border rounded-full px-4 py-3"
            style={{ backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }}
            placeholderTextColor={colors.textSecondary}
            value={name}
            onChangeText={setName}
            placeholder={t('forms.placeholders.name')}
            testID="name-input"
          />
        </View>

        <TouchableOpacity
          onPress={handleSave}
          disabled={saving}
          className="bg-primary rounded-3xl py-4 items-center mt-2"
          testID="save-button"
        >
          {saving ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white font-semibold text-base">
              {t('actions.save')}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
