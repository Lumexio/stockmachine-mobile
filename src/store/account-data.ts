import { useSyncStore } from './sync-store';
import { useProductsStore } from '@features/products/store/products-store';
import { useCategoriesStore } from '@features/categories/store/categories-store';
import { useShelvesStore } from '@features/shelves/store/shelves-store';
import { useRacksStore } from '@features/racks/store/racks-store';
import { useSuppliersStore } from '@features/suppliers/store/suppliers-store';
import { useDashboardStore } from '@features/dashboard/store/dashboard-store';
import { useHistoryStore } from '@features/history/store/history-store';

const accountStores = [
  useSyncStore,
  useProductsStore,
  useCategoriesStore,
  useShelvesStore,
  useRacksStore,
  useSuppliersStore,
  useDashboardStore,
  useHistoryStore,
];

/** Forget everything the last account cached or queued (persisted stores save the reset too). */
export function clearAccountData(): void {
  for (const store of accountStores) (store as any).setState(store.getInitialState(), true);
}

/**
 * After a sign-in: the same account keeps its unsynced work (e.g. after its session expired);
 * a different account starts clean instead of seeing, or replaying, the previous one's data.
 */
export function claimAccountData(userId: number): void {
  const { ownerId } = useSyncStore.getState();
  if (ownerId !== null && ownerId !== userId) clearAccountData();
  useSyncStore.setState({ ownerId: userId });
}
