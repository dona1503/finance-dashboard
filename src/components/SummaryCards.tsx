import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { useStore } from '../store/useStore';
import { getSummary, getMonthlyData, formatCurrency } from '../utils/helpers';

export default function SummaryCards() {
  const transactions = useStore((s) => s.transactions);
  const { income, expenses, balance } = getSummary(transactions);
  const monthly = getMonthlyData(transactions);

  let expenseChange = 0;
  if (monthly.length >= 2) {
    const curr = monthly[monthly.length - 1].expense;
    const prev = monthly[monthly.length - 2].expense;
    expenseChange = prev > 0 ? Math.round(((curr - prev) / prev) * 100) : 0;
  }

  const isPositive = balance >= 0;

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
      {/* Balance */}
      <div className="card flex flex-col items-center overflow-hidden p-8 text-center sm:p-10">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-50 dark:bg-white/10 sm:h-20 sm:w-20 sm:rounded-3xl">
          <Wallet size={28} className="text-gray-900 dark:text-white sm:h-8 sm:w-8" />
        </div>
        <p className="text-[12px] font-bold uppercase tracking-widest text-gray-400 sm:text-[13px]">
          Total Balance
        </p>
        <p className="mt-4 text-[36px] font-bold tracking-tighter text-gray-900 leading-none dark:text-white sm:text-[48px] lg:text-[56px]">
          {formatCurrency(balance)}
        </p>
        <div className="mt-5">
          <span className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12px] font-bold sm:text-[13px] ${
            isPositive ? 'bg-green-soft/10 text-green-soft' : 'bg-red-soft/10 text-red-soft'
          }`}>
            {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            {isPositive ? 'Positive Cashflow' : 'Negative Cashflow'}
          </span>
        </div>
      </div>

      {/* Income */}
      <div className="card flex flex-col items-center overflow-hidden p-8 text-center sm:p-10">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-bg dark:bg-green-soft/10 sm:h-20 sm:w-20 sm:rounded-3xl">
          <ArrowUpRight size={28} className="text-green-soft sm:h-8 sm:w-8" />
        </div>
        <p className="text-[12px] font-bold uppercase tracking-widest text-gray-400 sm:text-[13px]">
          Income
        </p>
        <p className="mt-4 text-[32px] font-bold tracking-tighter text-gray-900 leading-none dark:text-white sm:text-[40px] lg:text-[48px]">
          {formatCurrency(income)}
        </p>
        <p className="mt-4 text-[13px] font-medium text-gray-400 sm:text-[14px]">All time earnings</p>
      </div>

      {/* Expenses */}
      <div className="card flex flex-col items-center overflow-hidden p-8 text-center sm:p-10">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-bg dark:bg-red-soft/10 sm:h-20 sm:w-20 sm:rounded-3xl">
          <ArrowDownRight size={28} className="text-red-soft sm:h-8 sm:w-8" />
        </div>
        <p className="text-[12px] font-bold uppercase tracking-widest text-gray-400 sm:text-[13px]">
          Expenses
        </p>
        <p className="mt-4 text-[32px] font-bold tracking-tighter text-gray-900 leading-none dark:text-white sm:text-[40px] lg:text-[48px]">
          {formatCurrency(expenses)}
        </p>
        <div className="mt-4 flex items-center gap-2">
          {expenseChange !== 0 ? (
            <>
              {expenseChange > 0
                ? <ArrowUpRight size={16} className="text-red-soft" />
                : <ArrowDownRight size={16} className="text-green-soft" />}
              <span className={`text-[13px] font-bold ${expenseChange > 0 ? 'text-red-soft' : 'text-green-soft'}`}>
                {Math.abs(expenseChange)}%
              </span>
              <span className="text-[13px] text-gray-400">vs last month</span>
            </>
          ) : (
            <>
              <Minus size={16} className="text-gray-400" />
              <span className="text-[13px] text-gray-400">No change</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
