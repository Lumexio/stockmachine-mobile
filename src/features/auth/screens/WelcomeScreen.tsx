import React from 'react';
import { View, TouchableOpacity, SafeAreaView } from 'react-native';
import { Text } from '@/components/AppText';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useThemeStore } from '@store/theme-store';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '@navigation/AppNavigator';
import { useAuthStore } from '@store/auth-store';
import { NAV_KEYS } from '@constants/nav-keys';

type Props = NativeStackScreenProps<AuthStackParamList, typeof NAV_KEYS.WELCOME>;

export function WelcomeScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const colors = useThemeStore((s) => s.colors);
  const setOffline = useAuthStore((s) => s.setOffline);
  const setHasSeenWelcome = useAuthStore((s) => s.setHasSeenWelcome);

  const handleOffline = () => {
    setHasSeenWelcome();
    setOffline(true);
  };

  const handleLogin = () => {
    setHasSeenWelcome();
    navigation.navigate(NAV_KEYS.LOGIN);
  };

  const handleRegister = () => {
    setHasSeenWelcome();
    navigation.navigate(NAV_KEYS.REGISTER);
  };

  return (
    <SafeAreaView className="flex-1 bg-theme-card">
      <View className="flex-1 justify-between px-6 py-12">
        {/* Header Content */}
        <View className="flex-1 justify-center items-center">
          <View className="mb-6 p-6 bg-primary-tint rounded-full">
            <MaterialCommunityIcons
              name="package-variant-closed"
              size={80}
              color={colors.error}
            />
          </View>
          <Text className="text-3xl font-extrabold text-theme-text text-center mb-3">
            {t('welcome.title')}
          </Text>
          <Text className="text-base text-theme-textSecondary text-center px-4 leading-6">
            {t('welcome.subtitle')}
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={{ gap: 12 }}>
          {/* Log In */}
          <TouchableOpacity
            onPress={handleLogin}
            className="bg-primary rounded-3xl py-4 flex-row justify-center items-center "
            testID="welcome-login-btn"
          >
            <MaterialCommunityIcons
              name="login"
              size={20}
              color="white"
              style={{ marginRight: 8 }}
            />
            <Text className="text-white font-bold text-base">
              {t('welcome.loginBtn')}
            </Text>
          </TouchableOpacity>

          {/* Register Online */}
          <TouchableOpacity
            onPress={handleRegister}
            className="border border-theme-error rounded-3xl py-4 flex-row justify-center items-center"
            testID="welcome-register-btn"
          >
            <MaterialCommunityIcons
              name="open-in-new"
              size={20}
              color={colors.error}
              style={{ marginRight: 8 }}
            />
            <Text className="text-theme-error font-bold text-base">
              {t('welcome.registerBtn')}
            </Text>
          </TouchableOpacity>

          {/* Continue Offline */}
          <TouchableOpacity
            onPress={handleOffline}
            className="rounded-3xl py-4 flex-row justify-center items-center"
            testID="welcome-offline-btn"
          >
            <MaterialCommunityIcons
              name="wifi-off"
              size={20}
              color={colors.textSecondary}
              style={{ marginRight: 8 }}
            />
            <Text className="text-theme-textSecondary font-semibold text-base">
              {t('welcome.offlineBtn')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
