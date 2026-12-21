import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import { Text } from '@/components/AppText';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuthStore } from '@store/auth-store';
import { useThemeStore } from '@store/theme-store';
import { Colors } from '@constants/theme';
import { NAV_KEYS } from '@constants/nav-keys';
import { LocationPicker } from './LocationPicker';

export function HeaderRight() {
  const navigation = useNavigation<any>();
  const user = useAuthStore((s) => s.user);
  const colors = useThemeStore((s) => s.colors);

  const isOffline = useAuthStore((s) => s.isOffline);

  if (!user && !isOffline) return null;

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 12, gap: 12 }}>
      <LocationPicker />
      <TouchableOpacity onPress={() => navigation.navigate(NAV_KEYS.PROFILE)}>
        <View
          style={{
            width: 28,
            height: 28,
            borderRadius: 0,
            backgroundColor: Colors.primary,
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden'
          }}
        >
          {user?.photo_url ? (
            <Image source={{ uri: user.photo_url }} style={{ width: '100%', height: '100%' }} />
          ) : user?.name ? (
            <Text style={{ color: '#FFFFFF', fontWeight: 'bold', fontSize: 12 }}>
              {user.name.slice(0, 2).toUpperCase()}
            </Text>
          ) : (
            <MaterialCommunityIcons name="account" size={16} color="white" />
          )}
        </View>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate(NAV_KEYS.SETTINGS)}>
        <MaterialCommunityIcons name="cog" size={22} color={colors.icon} />
      </TouchableOpacity>
    </View>
  );
}
