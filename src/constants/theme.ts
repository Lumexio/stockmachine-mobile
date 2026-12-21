import { Platform } from 'react-native';

// Same palette family as the web and desktop apps; secondary text and the status colours (success, warning,
// error, info: the web app's values) read at 4.5:1 or more on cards in every scheme.
export const Colors = {
  primary: '#C62828',
  primaryLight: '#EF5350',
  primaryDark: '#B71C1C',

  'default-light': {
    background: '#FBF6EA',
    surface: '#FFFFFF',
    card: '#FFFFFF',
    text: '#1C1917',
    textSecondary: '#5F5A52',
    border: '#CFC8B8',
    icon: '#5F5A52',
    success: '#2E7D32',
    warning: '#B45309',
    error: '#B71C1C',
    info: '#1565C0',
    statusBar: 'dark' as const,
  },
  'default-dark': {
    background: '#16181D',
    surface: '#1E2128',
    card: '#1E2128',
    text: '#E8E9ED',
    textSecondary: '#A6ABB5',
    border: '#3A3E47',
    icon: '#A6ABB5',
    success: '#4CAF50',
    warning: '#F5A524',
    error: '#FF7A7A',
    info: '#64B5F6',
    statusBar: 'light' as const,
  },
  'electron-neon-light': {
    background: '#E0F7FA',
    surface: '#FFFFFF',
    card: '#FFFFFF',
    text: '#004D40',
    textSecondary: '#0077B6',
    border: '#B2EBF2',
    icon: '#0077B6',
    success: '#2E7D32',
    warning: '#B45309',
    error: '#B71C1C',
    info: '#1565C0',
    statusBar: 'dark' as const,
  },
  'electron-neon-dark': {
    background: '#0A0F1D',
    surface: '#131B2E',
    card: '#131B2E',
    text: '#E0F7FA',
    textSecondary: '#B98CF0',
    border: '#1E2D4A',
    icon: '#B98CF0',
    success: '#4CAF50',
    warning: '#F5A524',
    error: '#FF7A7A',
    info: '#64B5F6',
    statusBar: 'light' as const,
  },
  'tokyo-day': {
    background: '#E1E2E7',
    surface: '#F2F3F7',
    card: '#F2F3F7',
    text: '#2E4C99',
    textSecondary: '#2E6F8E',
    border: '#C4C5CB',
    icon: '#2E6F8E',
    success: '#2E7D32',
    warning: '#B45309',
    error: '#B71C1C',
    info: '#1565C0',
    statusBar: 'dark' as const,
  },
  'tokyo-night': {
    background: '#1A1B26',
    surface: '#24283B',
    card: '#24283B',
    text: '#C0CAF5',
    textSecondary: '#9AA5CE',
    border: '#383E5A',
    icon: '#9AA5CE',
    success: '#4CAF50',
    warning: '#F5A524',
    error: '#FF7A7A',
    info: '#64B5F6',
    statusBar: 'light' as const,
  },
  'newspaper-light': {
    background: '#F4F4F0',
    surface: '#FFFFFF',
    card: '#FFFFFF',
    text: '#111111',
    textSecondary: '#555555',
    border: '#CCCCCC',
    icon: '#555555',
    success: '#2E7D32',
    warning: '#B45309',
    error: '#B71C1C',
    info: '#1565C0',
    statusBar: 'dark' as const,
  },
  'newspaper-dark': {
    background: '#121212',
    surface: '#1E1E1E',
    card: '#1E1E1E',
    text: '#EAEAEA',
    textSecondary: '#AAAAAA',
    border: '#333333',
    icon: '#AAAAAA',
    success: '#4CAF50',
    warning: '#F5A524',
    error: '#FF7A7A',
    info: '#64B5F6',
    statusBar: 'light' as const,
  },
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const FontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 18,
  xl: 22,
  xxl: 28,
} as const;

// Square corners, like the web and desktop apps; `full` stays for circles (camera buttons, dots).
export const BorderRadius = {
  sm: 0,
  md: 0,
  lg: 0,
  xl: 0,
  full: 9999,
} as const;

export const TOUCHABLE_SIZE = 44;

export const LOW_STOCK_THRESHOLD = 10;

// IBM Plex, like the web and desktop apps; embedded at build time by the expo-font plugin in app.json. iOS names a
// family by the font's metadata, Android by the fontFamily declared there; fontWeight picks the face on both.
export const Fonts = {
  sans: Platform.select({ ios: 'IBM Plex Sans', default: 'IBMPlexSans' }),
  mono: Platform.select({ ios: 'IBM Plex Mono', default: 'IBMPlexMono' }),
} as const;
