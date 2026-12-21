import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Text } from '@/components/AppText';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NAV_KEYS } from '@constants/nav-keys';
import { useThemeStore } from '@store/theme-store';
import { Colors, Fonts } from '@constants/theme';

// ── Feature screens & navigators ─────────────────────────────────────────────
import { LoginScreen, RegisterScreen, WelcomeScreen } from '@features/auth';
import { DashboardScreen } from '@features/dashboard';
import { ProductsNavigator } from '@features/products';
import { CategoriesNavigator } from '@features/categories';
import { ShelvesNavigator } from '@features/shelves';
import { RacksNavigator } from '@features/racks';
import { SuppliersNavigator } from '@features/suppliers';
import { HistoryScreen } from '@features/history';
import { SettingsScreen, ProfileScreen, MenuScreen } from '@features/settings/screens';
import { useAuthStore } from '@store/auth-store';

import { HeaderRight } from '../components/HeaderRight';
import { OnboardingConfigModal } from '../components/OnboardingConfigModal';
import { useTranslation } from 'react-i18next';

// ── Auth navigator ────────────────────────────────────────────────────────────
export type AuthStackParamList = {
  [NAV_KEYS.WELCOME]: undefined;
  [NAV_KEYS.LOGIN]: undefined;
  [NAV_KEYS.REGISTER]: undefined;
};
const AuthStack = createNativeStackNavigator<AuthStackParamList>();

function AuthNavigator() {
  const hasSeenWelcome = useAuthStore((s) => s.hasSeenWelcome);
  return (
    <AuthStack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName={hasSeenWelcome ? NAV_KEYS.LOGIN : NAV_KEYS.WELCOME}
    >
      <AuthStack.Screen name={NAV_KEYS.WELCOME} component={WelcomeScreen} />
      <AuthStack.Screen name={NAV_KEYS.LOGIN} component={LoginScreen} />
      <AuthStack.Screen name={NAV_KEYS.REGISTER} component={RegisterScreen} />
    </AuthStack.Navigator>
  );
}

// ── Main tab navigator ────────────────────────────────────────────────────────
export type MainTabsParamList = {
  [NAV_KEYS.DASHBOARD]: undefined;
  [NAV_KEYS.PRODUCTS_STACK]: undefined;
  [NAV_KEYS.CATEGORIES_STACK]: undefined;
  [NAV_KEYS.SHELVES_STACK]: undefined;
  [NAV_KEYS.RACKS_STACK]: undefined;
  [NAV_KEYS.SUPPLIERS_STACK]: undefined;
  [NAV_KEYS.MENU]: undefined;
};
const MainTabs = createBottomTabNavigator<MainTabsParamList>();

function MainNavigator() {
  const { t } = useTranslation();
  const colors = useThemeStore((s) => s.colors);

  return (
    <MainTabs.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.error, // the readable red in every scheme
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: { backgroundColor: colors.card },
        headerStyle: { backgroundColor: colors.card },
        headerTintColor: colors.text,
        headerRight: () => <HeaderRight />,
      }}
    >
      <MainTabs.Screen
        name={NAV_KEYS.DASHBOARD}
        component={DashboardScreen}
        options={{
          title: t('navigation.dashboard'),
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="view-dashboard" size={size} color={color} />,
        }}
      />
      <MainTabs.Screen
        name={NAV_KEYS.PRODUCTS_STACK}
        component={ProductsNavigator}
        options={{
          title: t('navigation.products'),
          headerShown: false,
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="package-variant" size={size} color={color} />,
        }}
      />
      <MainTabs.Screen
        name={NAV_KEYS.CATEGORIES_STACK}
        component={CategoriesNavigator}
        options={{
          title: t('navigation.categories'),
          headerShown: false,
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="shape" size={size} color={color} />,
        }}
      />
      <MainTabs.Screen
        name={NAV_KEYS.SHELVES_STACK}
        component={ShelvesNavigator}
        options={{
          title: t('navigation.shelves'),
          headerShown: false,
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="bookshelf" size={size} color={color} />,
        }}
      />
      <MainTabs.Screen
        name={NAV_KEYS.RACKS_STACK}
        component={RacksNavigator}
        options={{
          title: t('navigation.racks'),
          headerShown: false,
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="server" size={size} color={color} />,
        }}
      />
      <MainTabs.Screen
        name={NAV_KEYS.SUPPLIERS_STACK}
        component={SuppliersNavigator}
        options={{
          title: t('navigation.suppliers'),
          headerShown: false,
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="account-group" size={size} color={color} />,
        }}
      />
      <MainTabs.Screen
        name={NAV_KEYS.MENU}
        component={MenuScreen}
        options={{
          title: t('common.menu'),
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="menu" size={size} color={color} />
          ),
        }}
      />
    </MainTabs.Navigator>
  );
}

// ── Root navigator ────────────────────────────────────────────────────────────
export type RootStackParamList = {
  [NAV_KEYS.AUTH_STACK]: undefined;
  [NAV_KEYS.MAIN_TABS]: undefined;
  [NAV_KEYS.HISTORY]: undefined;
  [NAV_KEYS.PROFILE]: undefined;
  [NAV_KEYS.SETTINGS]: undefined;
};
const RootStack = createNativeStackNavigator<RootStackParamList>();

interface AppNavigatorProps {
  isAuthenticated: boolean;
  isOffline: boolean;
}

export function AppNavigator({ isAuthenticated, isOffline }: AppNavigatorProps) {
  const { t } = useTranslation();
  const colors = useThemeStore((s) => s.colors);

  return (
    <NavigationContainer
      theme={{
        dark: useThemeStore.getState().isDarkActive,
        colors: {
          primary: Colors.primary,
          background: colors.background,
          card: colors.card,
          text: colors.text,
          border: colors.border,
          notification: Colors.primary,
        },
        // As on the web: Plex Sans for labels, Plex Mono for header titles.
        fonts: {
          regular: { fontFamily: Fonts.sans, fontWeight: '400' },
          medium: { fontFamily: Fonts.sans, fontWeight: '500' },
          bold: { fontFamily: Fonts.mono, fontWeight: '600' },
          heavy: { fontFamily: Fonts.mono, fontWeight: '700' },
        },
      }}
    >
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated || isOffline ? (
          <RootStack.Group>
            <RootStack.Screen
              name={NAV_KEYS.MAIN_TABS}
              component={MainNavigator}
            />
            <RootStack.Screen
              name={NAV_KEYS.HISTORY}
              component={HistoryScreen}
              options={{ headerShown: true, title: t('navigation.history') }}
            />
            <RootStack.Screen
              name={NAV_KEYS.PROFILE}
              component={ProfileScreen}
              options={{ headerShown: true, title: t('auth.profile') }}
            />
            <RootStack.Screen
              name={NAV_KEYS.SETTINGS}
              component={SettingsScreen}
              options={{ headerShown: true, title: t('navigation.settings') }}
            />
          </RootStack.Group>
        ) : (
          <RootStack.Screen
            name={NAV_KEYS.AUTH_STACK}
            component={AuthNavigator}
          />
        )}
      </RootStack.Navigator>
      <OnboardingConfigModal />
    </NavigationContainer>
  );
}
