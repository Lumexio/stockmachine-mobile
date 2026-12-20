import { BorderRadius, Colors } from './theme';
import { useThemeStore } from '../store/theme-store';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'));

// WCAG relative luminance and contrast ratio for #rrggbb colours.
const luminance = (hex: string) => {
  const [r, g, b] = (hex.match(/\w\w/g) as string[])
    .map((x) => parseInt(x, 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

const SCHEMES = Object.keys(Colors).filter((key) => typeof (Colors as Record<string, unknown>)[key] === 'object') as Array<keyof typeof Colors>;

describe('theme (quiet CPM, same family as web and desktop)', () => {
  it('keeps body and secondary text readable on cards in every scheme', () => {
    expect(SCHEMES).toHaveLength(8);
    for (const scheme of SCHEMES) {
      const colors = Colors[scheme] as { card: string; text: string; textSecondary: string };
      expect(contrast(colors.text, colors.card)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(colors.textSecondary, colors.card)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('uses square corners and opens on the dark scheme', () => {
    expect([BorderRadius.sm, BorderRadius.md, BorderRadius.lg, BorderRadius.xl]).toEqual([0, 0, 0, 0]);
    const state = useThemeStore.getState();
    expect(state.scheme).toBe('default-dark');
    expect(state.colors).toBe(Colors['default-dark']);
    expect(state.isDarkActive).toBe(true);
  });
});
