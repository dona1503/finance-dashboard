import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { useStore } from '../store/useStore';
import { getInsights, getMonthlyData, getCategorySpending, formatCurrency } from '../utils/helpers';
import { CATEGORY_COLORS } from '../data/transactions';

function BarTooltip({ active, payload, label }: {
  active?: boolean; payload?: { name: string; value: number; fill: string }[]; label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-2xl border border-gray-100 bg-white/90 px-4 py-3 shadow-xl backdrop-blur-xl dark:border-gray-800 dark:bg-gray-900/90">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-gray-400">{label}</p>
      <div className="space-y-1.5">
        {payload.map((p) => (
          <div key={p.name} className="flex items-center justify-between gap-8">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: p.fill }} />
              <span className="text-[13px] font-medium text-gray-600 dark:text-gray-300">{p.name}</span>
            </div>
            <span className="text-[13px] font-bold tabular-nums text-gray-900 dark:text-white">{formatCurrency(p.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function InsightsPanel() {
  const transactions = useStore((s) => s.transactions);
  const darkMode = useStore((s) => s.darkMode);
  const insights = getInsights(transactions);
  const monthlyData = getMonthlyData(transactions);
  const categoryData = getCategorySpending(transactions);
  const labelFill = darkMode ? '#6e6e73' : '#aeaeb2';

  const trendUp = insights.monthComparison.includes('up');
  const trendDown = insights.monthComparison.includes('down');

  const stats = [
    { label: 'Top Category', value: insights.highestCategory?.name ?? '—', sub: insights.highestCategory ? formatCurrency(insights.highestCategory.amount) : '' },
    { label: 'Monthly Trend', value: trendUp ? 'Spending up' : trendDown ? 'Spending down' : 'No change', sub: insights.monthComparison.match(/\d+%/)?.[0] ?? '', icon: trendUp ? <TrendingUp size={20} className="text-red-soft" /> : trendDown ? <TrendingDown size={20} className="text-green-soft" /> : <Minus size={20} className="text-gray-400" /> },
    { label: 'Avg. Expense', value: formatCurrency(insights.avgTransaction), sub: 'per transaction' },
    { label: 'Total', value: insights.totalTransactions.toString(), sub: 'transactions' },
  ];

  return (
    <div className="grid w-full gap-10 pb-10 sm:gap-16">
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card overflow-hidden p-5 sm:p-7">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 sm:text-[12px]">{s.label}</p>
              {'icon' in s && s.icon}
            </div>
            <p className="mt-3 text-[20px] font-bold tracking-tighter text-gray-900 dark:text-white sm:mt-4 sm:text-[26px]">
              {s.value}
            </p>
            {s.sub && <p className="mt-1 text-[12px] font-medium text-gray-400 sm:text-[13px]">{s.sub}</p>}
          </div>
        ))}
      </div>

      {/* Chart + Categories */}
      <div className="grid w-full grid-cols-1 gap-8 xl:grid-cols-[1.5fr_1fr] xl:gap-12">
        {/* Bar Chart */}
        <div className="card min-w-0 overflow-hidden">
          <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Monthly Comparison</p>
              <p className="mt-2 text-[28px] font-bold tracking-tighter text-gray-900 dark:text-white sm:text-[36px]">
                {monthlyData.length} months
              </p>
            </div>
            <div className="flex items-center gap-5 rounded-full bg-gray-50 px-5 py-2.5 dark:bg-gray-800/50">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-green-soft" />
                <span className="text-[13px] font-semibold text-gray-600 dark:text-gray-300">Income</span>
              </div>
              <div className="h-4 w-px bg-gray-200 dark:bg-gray-700" />
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-soft" />
                <span className="text-[13px] font-semibold text-gray-600 dark:text-gray-300">Expenses</span>
              </div>
            </div>
          </div>

          <div className="w-full px-2 pb-4 sm:px-4 sm:pb-6">
            <div className="h-[240px] w-full sm:h-[320px]">
              {monthlyData.length === 0 ? (
                <div className="flex h-full items-center justify-center"><p className="text-[14px] text-gray-400">No data</p></div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData} margin={{ top: 10, right: 4, left: -20, bottom: 0 }} barGap={4}>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: labelFill, fontWeight: 500 }} dy={12} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: labelFill, fontWeight: 500 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                    <Tooltip content={<BarTooltip />} cursor={{ fill: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)' }} />
                    <Bar dataKey="income" fill="#34c759" radius={[6, 6, 0, 0]} name="Income" />
                    <Bar dataKey="expense" fill="#ff3b30" radius={[6, 6, 0, 0]} name="Expenses" />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>

        {/* Top Categories */}
        <div className="card min-w-0 overflow-hidden">
          <div className="p-6 sm:p-8">
            <p className="text-[13px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Top Categories</p>
            <p className="mt-2 text-[28px] font-bold tracking-tighter text-gray-900 dark:text-white sm:text-[36px]">Breakdown</p>
          </div>

          {categoryData.length === 0 ? (
            <div className="flex h-48 items-center justify-center"><p className="text-[14px] text-gray-400">No data</p></div>
          ) : (
            <div className="space-y-1 px-4 pb-6 sm:px-5 sm:pb-8">
              {categoryData.slice(0, 6).map((item, i) => {
                const pct = Math.round((item.amount / categoryData[0].amount) * 100);
                const color = CATEGORY_COLORS[item.category] || '#86868b';
                return (
                  <div key={item.category} className="flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/40 sm:gap-5 sm:px-5 sm:py-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-[13px] font-bold text-white sm:h-11 sm:w-11 sm:rounded-2xl" style={{ backgroundColor: color }}>
                      {i + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <span className="truncate text-[14px] font-semibold text-gray-800 dark:text-gray-200 sm:text-[15px]">{item.category}</span>
                        <span className="flex-shrink-0 text-[14px] font-bold tabular-nums text-gray-900 dark:text-white sm:text-[15px]">{formatCurrency(item.amount)}</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800 sm:h-2">
                        <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
