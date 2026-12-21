import React, { useEffect, useState } from 'react';
import { Modal, View, TouchableOpacity, Alert } from 'react-native';
import { Text } from '@/components/AppText';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuthStore } from '@store/auth-store';
import { useThemeStore } from '@store/theme-store';
import { useTranslation } from 'react-i18next';

export function OnboardingConfigModal() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const { isAuthenticated, isOffline, user } = useAuthStore();
  const colors = useThemeStore((s) => s.colors);

  useEffect(() => {
    checkPreference();
  }, [isAuthenticated, isOffline, user]);

  const checkPreference = async () => {
    if (!isAuthenticated || isOffline || user?.organization?.plan_id !== 'free') {
      return;
    }
    const role = user?.role || '';
    if (!['owner', 'admin'].includes(role)) {
      return;
    }
    const pref = await AsyncStorage.getItem('storage_preference');
    if (!pref) {
      setVisible(true);
    }
  };

  const selectStorage = async (type: 'server' | 'gdrive') => {
    await AsyncStorage.setItem('storage_preference', type);
    setVisible(false);
    if (type === 'gdrive') {
      Alert.alert(
        'Google Drive',
        t('onboarding.driveOnWeb')
      );
    }
  };

  if (!visible) return null;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 }}>
        <View style={{ backgroundColor: colors.card, borderRadius: 0, padding: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
            <MaterialCommunityIcons name="cloud-sync" size={24} color={colors.error} style={{ marginRight: 8 }} />
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: colors.text }}>{t('onboarding.title')}</Text>
          </View>
          
          <Text style={{ color: colors.textSecondary, marginBottom: 20 }}>
            {t('onboarding.intro')}
          </Text>

          <TouchableOpacity
            style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 0, padding: 16, marginBottom: 12 }}
            onPress={() => selectStorage('server')}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <MaterialCommunityIcons name="server" size={24} color={colors.icon} style={{ marginRight: 8 }} />
              <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors.text }}>Comet Server</Text>
            </View>
            <Text style={{ color: colors.textSecondary }}>
              {t('onboarding.serverBody')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{ borderWidth: 2, borderColor: colors.error, borderRadius: 0, padding: 16 }}
            onPress={() => selectStorage('gdrive')}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <MaterialCommunityIcons name="google-drive" size={24} color={colors.error} style={{ marginRight: 8 }} />
              <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors.error }}>Google Drive</Text>
            </View>
            <Text style={{ color: colors.textSecondary }}>
              {t('onboarding.driveBody')} <Text style={{ color: colors.error, fontWeight: 'bold' }}>{t('onboarding.driveUnlimited')}</Text> {t('onboarding.recommended')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
