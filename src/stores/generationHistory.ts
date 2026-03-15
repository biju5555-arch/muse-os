import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HistoryEntry } from '../api/types';

interface HistoryState {
  entries: HistoryEntry[];
  addEntry: (type: HistoryEntry['type'], data: unknown) => void;
  clearHistory: () => void;
}

// Use AsyncStorage as a fallback since MMKV requires native module setup
// Can be swapped to MMKV after native build
const storage = createJSONStorage(() => AsyncStorage);

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set) => ({
      entries: [],
      addEntry: (type, data) =>
        set((state) => ({
          entries: [
            { type, data, timestamp: new Date().toISOString() },
            ...state.entries,
          ].slice(0, 50),
        })),
      clearHistory: () => set({ entries: [] }),
    }),
    {
      name: 'muse-history',
      storage,
    },
  ),
);
