import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Text } from '@/components/AppText';
import { useThemeStore } from '@store/theme-store';
import { Fonts } from '@constants/theme';

interface KpiCardProps {
  label: string;
  value: number | string;
  accent?: string;
  onPress?: () => void;
}

export function KpiCard({ label, value, accent, onPress }: KpiCardProps) {
  const { colors } = useThemeStore();
  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container
      onPress={onPress}
      className="rounded-3xl  p-4"
      style={{ flex: 1, margin: 4, minWidth: '45%', backgroundColor: colors.surface }}
    >
      <Text className="text-xs mb-1" style={{ color: colors.textSecondary }}>{label}</Text>
      <Text className="text-2xl font-bold" style={{ color: accent ?? colors.text, fontFamily: Fonts.mono, fontVariant: ['tabular-nums'] }}>
        {value}
      </Text>
    </Container>
  );
}
