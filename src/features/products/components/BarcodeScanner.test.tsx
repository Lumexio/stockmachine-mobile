import React from 'react';
import { Alert, Vibration } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { BarcodeScanner } from './BarcodeScanner';
import { ProductListScreen } from '../screens/ProductListScreen';
import { NAV_KEYS } from '@constants/nav-keys';

// The fake camera exposes onBarcodeScanned so a test can "read" codes.
let mockCameraScan: ((e: { data: string }) => void) | undefined;
jest.mock('expo-camera', () => ({
  CameraView: (props: { onBarcodeScanned: (e: { data: string }) => void }) => {
    mockCameraScan = props.onBarcodeScanned;
    return null;
  },
  useCameraPermissions: () => [{ granted: true }, jest.fn()],
}));
jest.mock('react-i18next', () => ({ useTranslation: () => ({ t: (key: string) => key }) }));

const mockProducts = [
  { id: 7, name: 'Bolt', quantity: 3, min_stock: 1, barcode: '7501031311309' },
  { id: 8, name: 'Nut', quantity: 9, min_stock: 1, barcode: null },
];
const mockUpdate = jest.fn(async () => undefined);
const mockPrintAsync = jest.fn(async () => undefined);
jest.mock('expo-print', () => ({ printAsync: (...args: unknown[]) => mockPrintAsync(...args) }));
jest.mock('../store/products-store', () => ({
  useProductsStore: () => ({ products: mockProducts, loading: false, error: null, fetchAll: jest.fn(), update: mockUpdate }),
}));
jest.mock('@store/auth-store', () => ({
  useAuthStore: (select: (s: object) => unknown) => select({ currentLocationId: 1, user: { organization: { plan_id: 'free' } } }),
}));
jest.mock('@store/theme-store', () => ({
  useThemeStore: () => ({ colors: { background: '#fff', surface: '#fff', text: '#000', textSecondary: '#666', border: '#ccc' } }), // ds-allow-hardcode: test fixture colours, never rendered to users
}));

beforeEach(() => {
  mockCameraScan = undefined;
  jest.spyOn(Vibration, 'vibrate').mockImplementation(() => undefined);
});
afterEach(() => jest.restoreAllMocks());

describe('BarcodeScanner', () => {
  it('reports one code per opening, though the camera reads it many times', async () => {
    const onScanned = jest.fn();
    await render(<BarcodeScanner visible onClose={jest.fn()} onScanned={onScanned} />);

    await act(async () => {
      mockCameraScan!({ data: ' 7501031311309 ' });
      mockCameraScan!({ data: '7501031311309' });
    });

    expect(onScanned).toHaveBeenCalledTimes(1);
    expect(onScanned).toHaveBeenCalledWith('7501031311309');
    expect(Vibration.vibrate).toHaveBeenCalledTimes(1);
  });
});

describe('scan to act on the product list', () => {
  const navigation = { navigate: jest.fn(), setOptions: jest.fn() };
  const open = async () => {
    await render(<ProductListScreen navigation={navigation as never} route={{ params: undefined } as never} />);
    await fireEvent.press(screen.getByTestId('scan-product-button'));
  };

  beforeEach(() => navigation.navigate.mockClear());

  it('opens the product whose barcode was scanned', async () => {
    await open();
    await act(async () => mockCameraScan!({ data: '7501031311309' }));
    expect(navigation.navigate).toHaveBeenCalledWith(NAV_KEYS.PRODUCT_DETAIL, { id: 7 });
  });

  it('offers to create a product for an unknown barcode, with the barcode filled in', async () => {
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
    await open();
    await act(async () => mockCameraScan!({ data: '0000000000000' }));

    expect(navigation.navigate).not.toHaveBeenCalled();
    const buttons = alert.mock.calls[0][2] as Array<{ text: string; onPress?: () => void }>;
    await act(async () => buttons.find((b) => b.text === 'scan.create')!.onPress!());
    expect(navigation.navigate).toHaveBeenCalledWith(NAV_KEYS.PRODUCT_FORM, { barcode: '0000000000000' });
  });
});

describe('printing labels from the product list', () => {
  const navigation = { navigate: jest.fn(), setOptions: jest.fn() };

  it('prints a sheet for the picked products, giving a code to the one without a barcode', async () => {
    await render(<ProductListScreen navigation={navigation as never} route={{ params: undefined } as never} />);
    await fireEvent.press(screen.getByTestId('labels-mode-button'));
    await fireEvent.press(screen.getByTestId('labels-select-all'));
    await fireEvent.press(screen.getByTestId('labels-print'));

    expect(navigation.navigate).not.toHaveBeenCalled();
    expect(mockUpdate).toHaveBeenCalledTimes(1);
    expect(mockUpdate).toHaveBeenCalledWith(8, { barcode: expect.stringMatching(/^SM-/) });
    const { html } = (mockPrintAsync.mock.calls[0] as unknown as [{ html: string }])[0];
    expect(html.match(/class="label"/g)).toHaveLength(2);
    expect(html).toContain('7501031311309');
    expect(html).toContain('Nut');
  });
});
