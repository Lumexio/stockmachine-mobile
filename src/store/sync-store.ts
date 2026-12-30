import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
import { apiClient } from '@api/axios-client';
import { useAuthStore } from './auth-store';
import i18n from '../i18n';

// Fields each backend Create/Update DTO accepts. The API rejects any other key
// (forbidNonWhitelisted), and queued payloads are whole local rows.
const DTO_FIELDS: Record<string, string[]> = {
  products: ['name', 'description', 'barcode', 'quantity', 'category_id', 'shelve_id', 'rack_id', 'status_id',
    'supplier_id', 'cost_price', 'selling_price', 'min_stock', 'lead_time_days', 'foto_product'],
  categories: ['name', 'description'],
  shelves: ['name', 'description'],
  racks: ['name', 'description', 'shelve_id'],
  suppliers: ['name', 'contact_name', 'email', 'phone', 'address'],
};

/** Keep only DTO fields; empty text becomes null, which optional validators accept and '' does not. */
export function toRequestBody(endpoint: string, row: Record<string, any>) {
  const body: Record<string, any> = {};
  for (const key of DTO_FIELDS[endpoint] ?? Object.keys(row)) {
    if (row[key] === undefined) continue;
    body[key] = row[key] === '' ? null : row[key];
  }
  return body;
}

export interface OfflineOperation {
  id: string; // unique operation UUID
  operation: 'create' | 'update' | 'delete' | 'entry' | 'withdrawal';
  endpoint: string; // e.g. 'products', 'categories', 'shelves', 'racks'
  payload: any;
  localId?: number;
  /** Location current when queued; replayed as X-Location-Id even if the user switched since. */
  locationId?: number | null;
}

interface SyncState {
  queue: OfflineOperation[];
  idMap: Record<string, Record<number, number>>; // endpoint -> Record<localId, backendId>
  /** User whose work is queued; another account signing in must not replay it. */
  ownerId: number | null;
  isSyncing: boolean;
  isOnline: boolean;
  
  enqueueOperation: (op: Omit<OfflineOperation, 'id'>) => Promise<string>;
  dequeueOperation: (id: string) => void;
  saveIdMap: (endpoint: string, localId: number, backendId: number) => void;
  getIdMap: (endpoint: string, localId: number) => number | null;
  clearAllIdMaps: () => void;
  setOnline: (online: boolean) => void;
  checkConnection: () => Promise<boolean>;
  runSync: () => Promise<void>;
}

export const useSyncStore = create<SyncState>()(
  persist(
    (set, get) => ({
      queue: [],
      idMap: {},
      ownerId: null,
      isSyncing: false,
      isOnline: true,

      enqueueOperation: async (op) => {
        const id = Math.random().toString(36).substring(7) + '-' + Date.now();
        set((s) => ({
          queue: [...s.queue, { locationId: useAuthStore.getState().currentLocationId, ...op, id }],
        }));
        return id;
      },

      dequeueOperation: (id) => {
        set((s) => ({
          queue: s.queue.filter((item) => item.id !== id),
        }));
      },

      saveIdMap: (endpoint, localId, backendId) => {
        set((s) => {
          const endpointMap = s.idMap[endpoint] || {};
          return {
            idMap: {
              ...s.idMap,
              [endpoint]: {
                ...endpointMap,
                [localId]: backendId,
              },
            },
          };
        });
      },

      getIdMap: (endpoint, localId) => {
        const endpointMap = get().idMap[endpoint];
        if (!endpointMap) return null;
        return endpointMap[localId] ?? null;
      },

      clearAllIdMaps: () => {
        set({ idMap: {} });
      },

      setOnline: (online) => {
        set({ isOnline: online });
        if (online) {
          get().runSync();
        }
      },

      checkConnection: async () => {
        try {
          const res = await fetch(`${apiClient.defaults.baseURL}/auth/me`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          });
          const online = res.status === 401 || res.status === 403 || res.ok;
          const wasOffline = !get().isOnline;
          set({ isOnline: online });
          if (online && wasOffline) {
            get().runSync();
          }
          return online;
        } catch {
          set({ isOnline: false });
          return false;
        }
      },

      runSync: async () => {
        const { queue, isSyncing, dequeueOperation, saveIdMap } = get();
        if (isSyncing || queue.length === 0) return;
        
        set({ isSyncing: true });

        // helper to resolve local FK values to backend IDs
        const resolveId = (endpoint: string, id: any): any => {
          if (id === null || id === undefined) return id;
          // Read the live map: a create earlier in this run may have just mapped this id.
          const mapped = get().idMap[endpoint]?.[Number(id)];
          return mapped ?? id;
        };

        const resolvePayloadIds = (endpoint: string, payload: any) => {
          const res = { ...payload };
          // Map FK ids
          if (res.category_id !== undefined) res.category_id = resolveId('categories', res.category_id);
          if (res.shelve_id !== undefined) res.shelve_id = resolveId('shelves', res.shelve_id);
          if (res.rack_id !== undefined) res.rack_id = resolveId('racks', res.rack_id);
          if (res.supplier_id !== undefined) res.supplier_id = resolveId('suppliers', res.supplier_id);
          return res;
        };

        const rejected: string[] = [];
        try {
          for (const op of queue) {
            const { id: queueId, operation, endpoint, payload, localId, locationId } = op;
            const config = locationId != null ? { headers: { 'X-Location-Id': String(locationId) } } : undefined;
            
            try {
              if (operation === 'create') {
                const res = await apiClient.post(`/${endpoint}`, toRequestBody(endpoint, resolvePayloadIds(endpoint, payload)), config);
                const backendId = res.data?.data?.id ?? res.data?.id;
                
                if (backendId && localId) {
                  saveIdMap(endpoint, localId, backendId);
                }
              } else if (operation === 'update') {
                const backendId = resolveId(endpoint, payload.id);
                await apiClient.put(`/${endpoint}/${backendId}`, toRequestBody(endpoint, resolvePayloadIds(endpoint, payload)), config);
              } else if (operation === 'delete') {
                const backendId = resolveId(endpoint, payload.id);
                await apiClient.delete(`/${endpoint}/${backendId}`, config);
              } else if (operation === 'entry' || operation === 'withdrawal') {
                const backendId = resolveId(endpoint, payload.id);
                await apiClient.post(`/${endpoint}/${backendId}/${operation}`, {
                  quantity: payload.quantity,
                  notes: payload.notes,
                }, config);
              }

              // Operation successfully synced
              dequeueOperation(queueId);
            } catch (err: any) {
              const status: number | undefined = err.response?.status;
              // No answer, a server error (e.g. 502 during a deploy) or a retryable status:
              // keep this and everything after it, in order, for the next sync.
              if (!status || status >= 500 || [401, 408, 429].includes(status)) {
                if (!status) set({ isOnline: false });
                break;
              }
              // The server refuses this entry for good (validation, plan limit): drop it so the rest can sync, and say so.
              dequeueOperation(queueId);
              rejected.push(String(err.response?.data?.message ?? `HTTP ${status}`));
            }
          }
        } finally {
          set({ isSyncing: false });
        }
        if (rejected.length > 0) {
          Alert.alert(i18n.t('sync.rejectedTitle'), `${i18n.t('sync.rejectedBody')}\n\n${rejected.join('\n')}`);
        }
      },
    }),
    {
      name: 'sm_sync_queue',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        queue: state.queue,
        idMap: state.idMap,
        ownerId: state.ownerId,
      }),
    }
  )
);
