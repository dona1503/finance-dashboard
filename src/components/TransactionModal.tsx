import { useState } from 'react';
import { X, ChevronDown } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { Category, TransactionType } from '../types';

const categories: Category[] = [
  'Salary','Freelance','Investment','Food','Transport',
  'Shopping','Entertainment','Bills','Healthcare','Education','Other',
];

interface Props { editId: string | null; onClose: () => void; }

export default function TransactionModal({ editId, onClose }: Props) {
  // Logic remains exactly the same
  const { transactions, addTransaction, editTransaction } = useStore();
  const existing = editId ? transactions.find((t) => t.id === editId) : null;

  const [form, setForm] = useState({
    date: existing?.date || new Date().toISOString().split('T')[0],
    description: existing?.description || '',
    amount: existing?.amount?.toString() || '',
    category: existing?.category || ('Food' as Category),
    type: existing?.type || ('expense' as TransactionType),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = { date: form.date, description: form.description, amount: parseFloat(form.amount), category: form.category, type: form.type };
    if (editId) editTransaction(editId, data); else addTransaction(data);
    onClose();
  };

  const isValid = form.description.trim() && form.amount && parseFloat(form.amount) > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-gray-900/40 backdrop-blur-xl p-4 sm:items-center sm:p-12 transition-all"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="card w-full max-w-2xl rounded-[2.5rem] p-10 md:p-14 shadow-2xl animate-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="text-[14px] font-bold uppercase tracking-widest text-gray-400 mb-2">
              {editId ? 'Modify Record' : 'Record Entry'}
            </p>
            <h3 className="text-[36px] font-bold tracking-tighter text-gray-900 dark:text-white leading-none">
              {editId ? 'Edit Transaction.' : 'New Transaction.'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-900 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-10">
          
          {/* Type Toggle - Giant Pills */}
          <div className="flex rounded-[2rem] bg-gray-100/80 p-2 dark:bg-gray-800">
            {(['expense', 'income'] as TransactionType[]).map((t) => (
              <button
                key={t} type="button"
                onClick={() => setForm({ ...form, type: t })}
                className={`flex-1 rounded-[1.5rem] py-5 text-[16px] font-bold capitalize transition-all duration-300 ${
                  form.type === t
                    ? 'bg-white text-gray-900 shadow-md dark:bg-gray-700 dark:text-white scale-[1.02]'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="space-y-8">
            <div>
              <label className="mb-3 block text-[13px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                Description
              </label>
              <input
                type="text" value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="input-apple w-full px-8 py-5 text-[18px] text-gray-900 placeholder:text-gray-400 dark:text-white"
                placeholder="e.g. Apple Store" required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="mb-3 block text-[13px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                  Amount
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 text-[20px] font-bold text-gray-400">$</span>
                  <input
                    type="number" step="0.01" min="0.01" value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                    className="input-apple w-full py-5 pl-12 pr-6 text-[20px] font-bold tracking-tight text-gray-900 placeholder:text-gray-400 dark:text-white"
                    placeholder="0.00" required
                  />
                </div>
              </div>
              <div>
                <label className="mb-3 block text-[13px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                  Date
                </label>
                <input
                  type="date" value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="input-apple w-full px-6 py-5 text-[18px] font-medium text-gray-900 dark:text-white" required
                />
              </div>
            </div>

            <div>
              <label className="mb-3 block text-[13px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                Category
              </label>
              <div className="relative">
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value as Category })}
                  className="input-apple w-full appearance-none px-6 py-5 pr-14 text-[18px] font-medium text-gray-900 dark:text-white"
                >
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <ChevronDown size={24} className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
          </div>

          <div className="mt-12 flex gap-6 pt-6 border-t border-gray-100 dark:border-gray-800">
            <button
              type="button" onClick={onClose}
              className="flex-1 rounded-[1.5rem] bg-gray-100/80 py-5 text-[17px] font-bold text-gray-600 transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              Cancel
            </button>
            <button
              type="submit" disabled={!isValid}
              className="flex-1 rounded-[1.5rem] bg-gray-900 py-5 text-[17px] font-bold text-white transition-all hover:bg-black dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-30"
            >
              {editId ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}