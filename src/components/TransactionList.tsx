import { useState } from 'react';
import { Search, Plus, Download, Pencil, Trash2, ChevronDown } from 'lucide-react';
import { useStore } from '../store/useStore';
import { formatCurrency, formatDate, exportToCSV } from '../utils/helpers';
import { CATEGORY_COLORS } from '../data/transactions';
import type { Category, TransactionType } from '../types';
import TransactionModal from './TransactionModal';

const categories: Category[] = [
  'Salary','Freelance','Investment','Food','Transport',
  'Shopping','Entertainment','Bills','Healthcare','Education','Other',
];

// Refactored FilterSelect to be larger and more tactile
function FilterSelect({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="relative w-full sm:w-auto">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-apple w-full appearance-none py-4 pl-6 pr-12 text-[15px] font-bold text-gray-700 transition-all hover:bg-gray-200/80 dark:text-gray-300 dark:hover:bg-gray-800"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{label}: {o.label}</option>
        ))}
      </select>
      <ChevronDown size={18} className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-gray-400" />
    </div>
  );
}

export default function TransactionList() {
  const { role, filters, setFilter, getFilteredTransactions, deleteTransaction } = useStore();
  const transactions = getFilteredTransactions();
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const isAdmin = role === 'admin';

  return (
    <div className="grid w-full gap-12">
      
      {/* Grid Toolbar: Search Bar on left, Filters on right (on desktop) */}
      <div className="grid w-full grid-cols-1 gap-8 xl:grid-cols-[1fr_auto] items-center">
        
        {/* Search - Massive and prominent */}
        <div className="relative w-full">
          <Search size={24} className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search transactions…"
            value={filters.search}
            onChange={(e) => setFilter('search', e.target.value)}
            className="input-apple w-full py-5 pl-16 pr-6 text-[18px] font-medium text-gray-900 placeholder:text-gray-400 dark:text-white"
          />
        </div>

        {/* Filters & Actions Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-[auto_auto_auto_max-content_max-content] items-center">
          <FilterSelect 
            label="Type" 
            value={filters.type} 
            onChange={(v) => setFilter('type', v as TransactionType | 'all')} 
            options={[{ value: 'all', label: 'All' }, { value: 'income', label: 'Income' }, { value: 'expense', label: 'Expense' }]} 
          />
          <FilterSelect 
            label="Category" 
            value={filters.category} 
            onChange={(v) => setFilter('category', v as Category | 'all')} 
            options={[{ value: 'all', label: 'All' }, ...categories.map((c) => ({ value: c, label: c }))]} 
          />
          <FilterSelect 
            label="Sort" 
            value={`${filters.sortBy}-${filters.sortOrder}`} 
            onChange={(v) => { 
              const [a, b] = v.split('-') as ['date'|'amount','asc'|'desc']; 
              setFilter('sortBy', a); 
              setFilter('sortOrder', b); 
            }} 
            options={[
              { value: 'date-desc', label: 'Newest' }, 
              { value: 'date-asc', label: 'Oldest' }, 
              { value: 'amount-desc', label: 'Highest' }, 
              { value: 'amount-asc', label: 'Lowest' }
            ]} 
          />

          <button
            onClick={() => exportToCSV(transactions)}
            className="col-span-1 grid h-[56px] w-[56px] place-items-center rounded-[1.2rem] bg-gray-100 text-gray-500 transition-all duration-300 hover:scale-105 hover:bg-gray-200 hover:text-gray-900 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
            title="Export to CSV"
          >
            <Download size={22} />
          </button>

          {isAdmin && (
            <button
              onClick={() => { setEditId(null); setShowModal(true); }}
              className="col-span-2 md:col-span-1 grid h-[56px] grid-cols-[auto_auto] place-items-center gap-3 rounded-[1.2rem] bg-gray-900 px-8 text-[16px] font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-black dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
            >
              <Plus size={20} strokeWidth={2.5} />
              <span>Add Record</span>
            </button>
          )}
        </div>
      </div>

      {/* List Wrapper - Overriding padding to let rows touch edges */}
      <div className="card overflow-hidden !p-0">
        {transactions.length === 0 ? (
          <div className="grid place-items-center py-32 text-center">
            <div className="mb-8 grid h-24 w-24 place-items-center rounded-[2rem] bg-gray-50 dark:bg-gray-800/50">
              <Search size={36} className="text-gray-300 dark:text-gray-600" />
            </div>
            <p className="text-[22px] font-bold tracking-tight text-gray-500 dark:text-gray-400">No transactions found.</p>
            <p className="mt-4 text-[16px] font-medium text-gray-400">Try adjusting your active filters.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-gray-800/50">
            {transactions.map((tx) => {
              const color = CATEGORY_COLORS[tx.category] || '#86868b';
              return (
                <div
                  key={tx.id}
                  className="group grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-6 px-10 py-8 transition-colors duration-300 hover:bg-gray-50/80 dark:hover:bg-gray-800/30"
                >
                  <div className="flex items-center gap-6">
                    {/* Category indicator */}
                    <div
                      className="grid h-16 w-16 flex-shrink-0 place-items-center rounded-[1.2rem]"
                      style={{ backgroundColor: `${color}15` }}
                    >
                      <div className="h-4 w-4 rounded-full shadow-sm" style={{ backgroundColor: color }} />
                    </div>

                    {/* Info */}
                    <div className="min-w-0">
                      <p className="truncate text-[18px] font-bold text-gray-900 dark:text-white">
                        {tx.description}
                      </p>
                      <p className="mt-2 text-[15px] font-medium text-gray-400">
                        {tx.category}
                        <span className="mx-3 text-gray-300 dark:text-gray-600">·</span>
                        {formatDate(tx.date)}
                      </p>
                    </div>
                  </div>

                  {/* Right Side: Amount and Actions */}
                  <div className="flex items-center justify-between sm:justify-end gap-8 pl-22 sm:pl-0">
                    <p className={`flex-shrink-0 text-[22px] font-bold tabular-nums tracking-tight ${
                      tx.type === 'income' ? 'text-green-soft' : 'text-gray-900 dark:text-white'
                    }`}>
                      {tx.type === 'income' ? '+' : '−'}{formatCurrency(tx.amount)}
                    </p>

                    {isAdmin && (
                      <div className="flex flex-shrink-0 items-center gap-2 opacity-100 sm:opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <button
                          onClick={() => { setEditId(tx.id); setShowModal(true); }}
                          className="grid h-12 w-12 place-items-center rounded-[1rem] bg-gray-50 text-gray-400 transition-all hover:bg-gray-200 hover:text-gray-900 dark:bg-gray-800/50 dark:hover:bg-gray-700 dark:hover:text-white"
                          aria-label={`Edit ${tx.description}`}
                        >
                          <Pencil size={18} />
                        </button>
                        <button
                          onClick={() => deleteTransaction(tx.id)}
                          className="grid h-12 w-12 place-items-center rounded-[1rem] bg-red-50 text-red-soft/70 transition-all hover:bg-red-100 hover:text-red-soft dark:bg-red-soft/10 dark:text-red-soft/50 dark:hover:bg-red-soft/20 dark:hover:text-red-soft"
                          aria-label={`Delete ${tx.description}`}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {transactions.length > 0 && (
        <p className="pb-12 text-center text-[15px] font-bold uppercase tracking-widest text-gray-400">
          Showing {transactions.length} record{transactions.length !== 1 ? 's' : ''}
        </p>
      )}

      {showModal && <TransactionModal editId={editId} onClose={() => { setShowModal(false); setEditId(null); }} />}
    </div>
  );
}