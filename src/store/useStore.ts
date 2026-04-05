import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Role, Transaction, TransactionType, Category } from '../types';
import { mockTransactions } from '../data/transactions';

interface Filters {
  search: string;
  type: TransactionType | 'all';
  category: Category | 'all';
  sortBy: 'date' | 'amount';
  sortOrder: 'asc' | 'desc';
}

interface AppState {
  role: Role;
  darkMode: boolean;
  transactions: Transaction[];
  filters: Filters;
  setRole: (role: Role) => void;
  toggleDarkMode: () => void;
  setFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  editTransaction: (id: string, tx: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  getFilteredTransactions: () => Transaction[];
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      role: 'admin',
      darkMode: false,
      transactions: mockTransactions,
      filters: {
        search: '',
        type: 'all',
        category: 'all',
        sortBy: 'date',
        sortOrder: 'desc',
      },

      setRole: (role) => set({ role }),
      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
      setFilter: (key, value) =>
        set((s) => ({ filters: { ...s.filters, [key]: value } })),

      addTransaction: (tx) =>
        set((s) => ({
          transactions: [
            { ...tx, id: crypto.randomUUID() },
            ...s.transactions,
          ],
        })),

      editTransaction: (id, updates) =>
        set((s) => ({
          transactions: s.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((t) => t.id !== id),
        })),

      getFilteredTransactions: () => {
        const { transactions, filters } = get();
        let result = [...transactions];

        if (filters.search) {
          const q = filters.search.toLowerCase();
          result = result.filter(
            (t) =>
              t.description.toLowerCase().includes(q) ||
              t.category.toLowerCase().includes(q)
          );
        }
        if (filters.type !== 'all') {
          result = result.filter((t) => t.type === filters.type);
        }
        if (filters.category !== 'all') {
          result = result.filter((t) => t.category === filters.category);
        }

        result.sort((a, b) => {
          const mul = filters.sortOrder === 'asc' ? 1 : -1;
          if (filters.sortBy === 'date') {
            return mul * (new Date(a.date).getTime() - new Date(b.date).getTime());
          }
          return mul * (a.amount - b.amount);
        });

        return result;
      },
    }),
    {
      name: 'finance-dashboard-storage',
      partialize: (state) => ({
        darkMode: state.darkMode,
        role: state.role,
        transactions: state.transactions,
      }),
    }
  )
);
