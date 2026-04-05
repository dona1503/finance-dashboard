import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import { useStore } from '../store/useStore';
import { getMonthlyData, getSummary, formatCurrency } from '../utils/helpers';

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: any; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-2xl border border-gray-100 bg-white/90 px-4 py-3 shadow-xl backdrop-blur-xl dark:border-gray-800 dark:bg-gray-900/90">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-gray-400">{label}</p>
      <div className="space-y-1.5">
        {payload.map((p: any) => (
          <div key={p.name} className="flex items-center justify-between gap-8">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: p.color }} />
              <span className="text-[13px] font-medium text-gray-600 dark:text-gray-300">{p.name}</span>
            </div>
            <span className="text-[13px] font-bold tabular-nums text-gray-900 dark:text-white">
              {formatCurrency(p.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BalanceTrendChart() {
  const transactions = useStore((s) => s.transactions);
  const darkMode = useStore((s) => s.darkMode);
  const data = getMonthlyData(transactions);
  const { income, expenses } = getSummary(transactions);
  const labelFill = darkMode ? '#6e6e73' : '#aeaeb2';

  if (data.length === 0) {
    return (
      <div className="card flex h-[300px] items-center justify-center overflow-hidden">
        <p className="text-[14px] text-gray-400">No data available</p>
      </div>
    );
  }

  return (
    <div className="card min-w-0 overflow-hidden">
      {/* Header */}
      <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Net Cash Flow
          </p>
          <p className="mt-2 text-[32px] font-bold tracking-tighter text-gray-900 leading-none dark:text-white sm:text-[40px]">
            {formatCurrency(income - expenses)}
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

      {/* Chart — constrained */}
      <div className="w-full px-2 pb-4 sm:px-4 sm:pb-6">
        <div className="h-[240px] w-full sm:h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gI" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34c759" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#34c759" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gE" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff3b30" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#ff3b30" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: labelFill, fontWeight: 500 }} dy={12} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: labelFill, fontWeight: 500 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<ChartTooltip />} cursor={{ stroke: darkMode ? '#48484a' : '#e8e8ed', strokeWidth: 1, strokeDasharray: '6 4' }} />
              <Area type="monotone" dataKey="income" stroke="#34c759" strokeWidth={2.5} fill="url(#gI)" name="Income" dot={false} activeDot={{ r: 5, fill: '#34c759', stroke: '#fff', strokeWidth: 2 }} />
              <Area type="monotone" dataKey="expense" stroke="#ff3b30" strokeWidth={2.5} fill="url(#gE)" name="Expenses" dot={false} activeDot={{ r: 5, fill: '#ff3b30', stroke: '#fff', strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
