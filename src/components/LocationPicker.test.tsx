import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { LocationPicker } from './LocationPicker';

let mockAuth: Record<string, unknown>;

jest.mock('react-i18next', () => ({ useTranslation: () => ({ t: (key: string) => key }) }));
jest.mock('@api/axios-client', () => ({ apiClient: { post: jest.fn() } }));
jest.mock('@store/auth-store', () => ({ useAuthStore: () => mockAuth }));
jest.mock('@store/theme-store', () => ({
  useThemeStore: () => ({
    colors: { background: '#fff', surface: '#fff', card: '#fff', text: '#000', textSecondary: '#666', border: '#ccc', icon: '#666', error: '#b00' }, // ds-allow-hardcode: test fixture colours, never rendered to users
  }),
}));

const state = (overrides: Record<string, unknown>) => ({
  user: { id: 1, role: 'owner', org_id: 5 },
  isOffline: false,
  locations: [],
  currentLocationId: null,
  setCurrentLocationId: jest.fn(),
  fetchLocations: jest.fn(),
  addLocalLocation: jest.fn(),
  ...overrides,
});

describe('LocationPicker', () => {
  it('does not ask a signed-in account to create a location while its list is still empty', async () => {
    // The server creates the free plan's one "Main Location"; an empty list here only means it has not loaded yet.
    mockAuth = state({ isOffline: false, locations: [] });
    await render(<LocationPicker />);
    expect(screen.queryByText('location.new')).toBeNull();
  });

  it('asks an offline register with no location to create one', async () => {
    mockAuth = state({ user: null, isOffline: true, locations: [] });
    await render(<LocationPicker />);
    expect(screen.getByText('location.new')).toBeTruthy();
  });
});
