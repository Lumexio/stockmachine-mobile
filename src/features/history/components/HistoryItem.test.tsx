import React from 'react';
import { StyleSheet } from 'react-native';
import { render, screen } from '@testing-library/react-native';
import '../../../i18n';
import { Colors } from '@constants/theme';
import { useThemeStore } from '@store/theme-store';
import { HistoryItem } from './HistoryItem';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'));

const record = {
  id: 1,
  entity_type: 'product',
  entity_id: 7,
  operation: 'withdrawal',
  quantity_before: 5,
  quantity_after: 3,
  notes: null,
  created_at: '2026-12-20 10:00:00',
} as never;

describe('HistoryItem', () => {
  it('labels the operation in words and colours it with the scheme, not a fixed colour', async () => {
    useThemeStore.getState().setScheme('default-dark');
    await render(<HistoryItem record={record} />);

    const label = screen.getByText('Withdrawal');
    expect(StyleSheet.flatten(label.props.style).color).toBe(Colors['default-dark'].error);
    expect(screen.getByText(/Product #7/)).toBeTruthy();

    useThemeStore.getState().setScheme('default-light');
    await render(<HistoryItem record={record} />);
    expect(StyleSheet.flatten(screen.getByText('Withdrawal').props.style).color).toBe(Colors['default-light'].error);
  });
});
