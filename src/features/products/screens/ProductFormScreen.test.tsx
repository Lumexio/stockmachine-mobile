import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { ProductFormScreen } from './ProductFormScreen';
import { NavigationContainer } from '@react-navigation/native';

// Mock dependencies
jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, fallback: string) => fallback || key,
  }),
}));

jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useNavigation: () => ({
    navigate: jest.fn(),
    goBack: jest.fn(),
  }),
  useRoute: () => ({
    params: {},
  }),
}));

// One shared object: a fresh fetchById per render would re-run the screen's load effect forever.
const mockProductsStore = { selectedProduct: null, create: jest.fn(), update: jest.fn(), fetchById: jest.fn() };
jest.mock('../store/products-store', () => ({
  useProductsStore: () => mockProductsStore,
}));

jest.mock('@store/theme-store', () => ({
  useThemeStore: () => ({
    colors: {
      background: '#fff',
      surface: '#fff',
      text: '#000',
      textSecondary: '#666',
      border: '#ccc',
      primary: '#000',
    },
  }),
}));

jest.mock('@api/axios-client', () => ({
  apiClient: { get: jest.fn(() => Promise.resolve({ data: { data: [] } })) },
}));

jest.mock('expo-camera', () => ({
  CameraView: 'CameraView',
  useCameraPermissions: () => [{ granted: true }, jest.fn()],
}));

describe('ProductFormScreen', () => {
  it('renders the barcode input field', async () => {
    const props = { route: { params: {} }, navigation: { goBack: jest.fn(), navigate: jest.fn(), setOptions: jest.fn(), addListener: jest.fn(() => jest.fn()) } } as any;
    await render(
      <NavigationContainer>
        <ProductFormScreen {...props} />
      </NavigationContainer>
    );

    expect(screen.getByTestId('barcode-input')).toBeTruthy();
  });

  it('starts with the barcode scanned on the product list', async () => {
    const props = { route: { params: { barcode: '7501031311309' } }, navigation: { goBack: jest.fn(), navigate: jest.fn(), setOptions: jest.fn(), addListener: jest.fn(() => jest.fn()) } } as any;
    await render(
      <NavigationContainer>
        <ProductFormScreen {...props} />
      </NavigationContainer>
    );

    expect(screen.getByTestId('barcode-input').props.value).toBe('7501031311309');
  });

  it('saves minimum stock 0 and decimal quantities as entered (F-010)', async () => {
    const props = { route: { params: {} }, navigation: { goBack: jest.fn(), navigate: jest.fn(), setOptions: jest.fn(), addListener: jest.fn(() => jest.fn()) } } as any;
    await render(
      <NavigationContainer>
        <ProductFormScreen {...props} />
      </NavigationContainer>
    );

    await fireEvent.changeText(screen.getByTestId('name-input'), 'Flour');
    await fireEvent.changeText(screen.getByTestId('quantity-input'), '2.5');
    await fireEvent.changeText(screen.getByTestId('min-stock-input'), '0');
    await fireEvent.press(screen.getByTestId('save-button'));

    expect(mockProductsStore.create).toHaveBeenCalledWith(expect.objectContaining({ quantity: 2.5, min_stock: 0 }));
  });

  it('saves the lead time used for reorder suggestions', async () => {
    const props = { route: { params: {} }, navigation: { goBack: jest.fn(), navigate: jest.fn(), setOptions: jest.fn(), addListener: jest.fn(() => jest.fn()) } } as any;
    await render(
      <NavigationContainer>
        <ProductFormScreen {...props} />
      </NavigationContainer>
    );

    await fireEvent.changeText(screen.getByTestId('name-input'), 'Flour');
    await fireEvent.changeText(screen.getByTestId('lead-time-input'), '12');
    await fireEvent.press(screen.getByTestId('save-button'));

    expect(mockProductsStore.create).toHaveBeenLastCalledWith(expect.objectContaining({ lead_time_days: 12 }));
  });
});
