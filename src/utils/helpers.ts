import { format, parseISO } from 'date-fns';
import type { Transaction, MonthlyData, CategorySpending } from '../types';
import { CATEGORY_COLORS } from '../data/transactions';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return format(parseISO(dateStr), 'MMM dd, yyyy');
}

export function getSummary(transactions: Transaction[]) {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  return { income, expenses, balance: income - expenses };
}

export function getMonthlyData(transactions: Transaction[]): MonthlyData[] {
  const map = new Map<string, { income: number; expense: number }>();

  transactions.forEach((t) => {
    const month = format(parseISO(t.date), 'MMM yyyy');
    const existing = map.get(month) || { income: 0, expense: 0 };
    if (t.type === 'income') existing.income += t.amount;
    else existing.expense += t.amount;
    map.set(month, existing);
  });

  return Array.from(map.entries())
    .map(([month, data]) => ({
      month,
      income: Math.round(data.income * 100) / 100,
      expense: Math.round(data.expense * 100) / 100,
      balance: Math.round((data.income - data.expense) * 100) / 100,
    }))
    .sort((a, b) => {
      const da = new Date(a.month);
      const db = new Date(b.month);
      return da.getTime() - db.getTime();
    });
}

export function getCategorySpending(transactions: Transaction[]): CategorySpending[] {
  const map = new Map<string, number>();

  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      map.set(t.category, (map.get(t.category) || 0) + t.amount);
    });

  return Array.from(map.entries())
    .map(([category, amount]) => ({
      category: category as CategorySpending['category'],
      amount: Math.round(amount * 100) / 100,
      color: CATEGORY_COLORS[category] || '#94a3b8',
    }))
    .sort((a, b) => b.amount - a.amount);
}

export function getInsights(transactions: Transaction[]) {
  const expenses = transactions.filter((t) => t.type === 'expense');
  const categorySpending = getCategorySpending(transactions);
  const monthlyData = getMonthlyData(transactions);

  const highestCategory = categorySpending[0];

  let monthComparison = '';
  if (monthlyData.length >= 2) {
    const curr = monthlyData[monthlyData.length - 1];
    const prev = monthlyData[monthlyData.length - 2];
    const diff = curr.expense - prev.expense;
    const pct = prev.expense > 0 ? Math.round((diff / prev.expense) * 100) : 0;
    monthComparison =
      diff > 0
        ? `Spending is up ${pct}% vs last month`
        : `Spending is down ${Math.abs(pct)}% vs last month`;
  }

  const avgTransaction =
    expenses.length > 0
      ? expenses.reduce((s, t) => s + t.amount, 0) / expenses.length
      : 0;

  const totalTransactions = transactions.length;

  return {
    highestCategory: highestCategory
      ? { name: highestCategory.category, amount: highestCategory.amount }
      : null,
    monthComparison,
    avgTransaction: Math.round(avgTransaction * 100) / 100,
    totalTransactions,
  };
}

export function exportToCSV(transactions: Transaction[]) {
  const headers = ['Date', 'Description', 'Amount', 'Category', 'Type'];
  const rows = transactions.map((t) => [
    t.date,
    t.description,
    t.amount.toString(),
    t.category,
    t.type,
  ]);
  const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'transactions.csv';
  a.click();
  URL.revokeObjectURL(url);
}
