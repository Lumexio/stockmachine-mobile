import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { ProductDetailScreen } from './ProductDetailScreen';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, params?: Record<string, unknown>) => (params ? `${key} ${JSON.stringify(params)}` : key),
  }),
}));
jest.mock('@store/theme-store', () => ({
  useThemeStore: () => ({ colors: { background: '#fff', card: '#fff', surface: '#fff', text: '#000', textSecondary: '#666', border: '#ccc', primary: '#000' } }),
}));
jest.mock('expo-print', () => ({ printAsync: jest.fn() }));
jest.mock('react-native-svg', () => ({ SvgXml: 'SvgXml' }));

const base = { id: 7, name: 'Flour', quantity: 30, min_stock: 10, lead_time_days: 7, avg_daily_use: 2 };
const mockStore: any = {};
jest.mock('../store/products-store', () => ({ useProductsStore: () => mockStore }));

function renderWith(product: object) {
  Object.assign(mockStore, {
    selectedProduct: { ...base, ...product }, loading: false, products: [], fetchById: jest.fn(),
    entry: jest.fn(), withdrawal: jest.fn(), remove: jest.fn(), update: jest.fn(),
  });
  const props = { route: { params: { id: 7 } }, navigation: { goBack: jest.fn(), navigate: jest.fn(), setOptions: jest.fn() } } as any;
  return render(<ProductDetailScreen {...props} />);
}

describe('ProductDetailScreen reorder suggestion', () => {
  it('offers the suggested minimum with its basis, and applies it', async () => {
    await renderWith({ suggested_min_stock: 18 });

    expect(screen.getByText('reorder.suggested {"count":18,"current":10}')).toBeTruthy();
    expect(screen.getByText('reorder.basis {"use":2,"days":7}')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('apply-suggestion'));
    expect(mockStore.update).toHaveBeenCalledWith(7, { min_stock: 18 });
  });

  it('shows nothing without recent use or when the minimum already matches', async () => {
    await renderWith({ suggested_min_stock: null });
    expect(screen.queryByTestId('reorder-suggestion')).toBeNull();
    await renderWith({ suggested_min_stock: 10 });
    expect(screen.queryByTestId('reorder-suggestion')).toBeNull();
  });
});
