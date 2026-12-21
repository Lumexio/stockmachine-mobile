import React from 'react';
import { Text as RNText, TextInput as RNTextInput, type TextInputProps, type TextProps } from 'react-native';
import { Fonts } from '@constants/theme';

/*
 * React Native has no app-wide default font, so every screen imports Text and TextInput from here instead of from
 * react-native. IBM Plex Sans comes first; a style or class that sets its own fontFamily still wins. Refs pass through
 * as ordinary props (React 19).
 */
const base = { fontFamily: Fonts.sans };

export function Text({ style, ...props }: TextProps) {
  return <RNText {...props} style={[base, style]} />;
}

export function TextInput({ style, ...props }: TextInputProps & { ref?: React.Ref<RNTextInput> }) {
  return <RNTextInput {...props} style={[base, style]} />;
}
