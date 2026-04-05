import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useStore } from '../store/useStore';
import { getCategorySpending, formatCurrency } from '../utils/helpers';
import { CATEGORY_COLORS } from '../data/transactions';

export default function SpendingBreakdown() {
  const transactions = useStore((s) => s.transactions);
  const data = getCategorySpending(transactions);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (data.length === 0) return null;

  const total = data.reduce((s, d) => s + d.amount, 0);
  const active = activeIndex !== null ? data[activeIndex] : null;

  return (
    <div className="card flex min-w-0 flex-col overflow-hidden">
      {/* Header */}
      <div className="p-6 sm:p-8">
        <p className="text-[13px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Distribution
        </p>
        <p className="mt-2 text-[32px] font-bold tracking-tighter text-gray-900 dark:text-white sm:text-[40px]">
          {formatCurrency(total)}
        </p>
      </div>

      {/* Donut — responsive size */}
      <div className="relative mx-auto h-[200px] w-[200px] sm:h-[260px] sm:w-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data} cx="50%" cy="50%"
              innerRadius="55%" outerRadius="85%"
              paddingAngle={3} dataKey="amount" stroke="none"
              onMouseLeave={() => setActiveIndex(null)}
            >
              {data.map((entry, i) => (
                <Cell
                  key={i} fill={entry.color}
                  opacity={activeIndex === null || activeIndex === i ? 1 : 0.2}
                  onMouseEnter={() => setActiveIndex(i)}
                  className="outline-none cursor-pointer"
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
            {active ? active.category : 'Total Spent'}
          </span>
          <span className="mt-1 text-[20px] font-bold tracking-tight text-gray-900 dark:text-white sm:text-[24px]">
            {formatCurrency(active ? active.amount : total)}
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 flex-1 space-y-1 px-4 pb-6 sm:mt-8 sm:px-6 sm:pb-8">
        {data.slice(0, 5).map((item, i) => {
          const pct = Math.round((item.amount / total) * 100);
          const color = CATEGORY_COLORS[item.category] || '#86868b';
          return (
            <div
              key={item.category}
              className={`flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-all duration-200 sm:gap-5 sm:px-5 sm:py-4 ${
                activeIndex === i
                  ? 'bg-gray-100 dark:bg-gray-800'
                  : 'hover:bg-gray-50 dark:hover:bg-gray-800/40'
              }`}
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <span className="h-3.5 w-3.5 flex-shrink-0 rounded-full" style={{ backgroundColor: color }} />
              <span className="flex-1 truncate text-[14px] font-semibold text-gray-800 dark:text-gray-200 sm:text-[15px]">
                {item.category}
              </span>
              <span className="text-[14px] font-bold tabular-nums text-gray-900 dark:text-white sm:text-[15px]">
                {formatCurrency(item.amount)}
              </span>
              <span className="w-10 text-right text-[12px] font-semibold text-gray-400 sm:text-[13px]">
                {pct}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
