import { useState, useEffect } from 'react';
import { useStore } from './store/useStore';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import BalanceTrendChart from './components/BalanceTrendChart';
import SpendingBreakdown from './components/SpendingBreakdown';
import TransactionList from './components/TransactionList';
import InsightsPanel from './components/InsightsPanel';
import { LayoutGrid, ArrowLeftRight, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const darkMode = useStore((s) => s.darkMode);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutGrid },
    { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
    { id: 'insights', label: 'Insights', icon: Sparkles },
  ];

  return (
    <div className="grid h-dvh w-full grid-rows-[auto_1fr] overflow-hidden bg-[#f8f9fa] font-sans selection:bg-accent/20 dark:bg-[#0a0a0c]">

      <Header />

      <main className="relative min-h-0 overflow-y-auto overflow-x-hidden scroll-smooth">

        {/* ── Desktop Nav: sticky inside scroll flow, centered ── */}
        <div className="sticky top-0 z-50 hidden md:block">
          <div className="flex justify-center pb-4 pt-6">
            <div className="relative">
              <div className="pointer-events-none absolute -inset-10 rounded-full bg-purple-500/20 blur-[60px] dark:bg-purple-500/15" />
              <div className="pointer-events-none absolute -inset-20 rounded-full bg-purple-400/10 blur-[80px] dark:bg-purple-400/8" />
              <nav className="relative flex items-center gap-2 rounded-full bg-white/70 p-2 shadow-2xl shadow-purple-900/10 ring-1 ring-black/5 backdrop-blur-2xl dark:bg-gray-950/70 dark:shadow-black/50 dark:ring-white/10">
                {tabs.map((tab) => {
                  const active = activeTab === tab.id;
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className="group relative flex items-center gap-3 rounded-full px-8 py-3.5 transition-all duration-300 ease-out"
                    >
                      {active && (
                        <span className="absolute inset-0 rounded-full bg-gray-900 shadow-md dark:bg-white" />
                      )}
                      <Icon
                        size={20}
                        strokeWidth={active ? 2.5 : 2}
                        className={`relative z-10 transition-all duration-300 ${
                          active
                            ? 'text-white scale-110 dark:text-gray-900'
                            : 'text-gray-500 group-hover:scale-110 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white'
                        }`}
                      />
                      <span className={`relative z-10 text-[15px] font-bold tracking-wide transition-colors duration-300 ${
                        active
                          ? 'text-white dark:text-gray-900'
                          : 'text-gray-500 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white'
                      }`}>
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>

        {/* ── Content ── */}
        <div className="grid grid-cols-[1fr_min(calc(100%-3rem),1400px)_1fr] pb-40 md:grid-cols-[1fr_min(calc(100%-8rem),1400px)_1fr] md:pb-32 [&>*]:col-start-2">

          {activeTab === 'overview' && (
            <div className="grid gap-32 pt-8 md:gap-48 md:pt-8">
              <div className="grid place-items-center text-center">
                <h1 className="text-[56px] font-bold leading-[1.1] tracking-tighter text-gray-900 dark:text-white md:text-7xl lg:text-[112px]">
                  Overview.
                </h1>
                <p className="mt-6 max-w-3xl text-xl font-medium tracking-tight text-gray-500 dark:text-gray-400 md:mt-8 md:text-3xl">
                  Your financial snapshot, beautifully distilled into perfect clarity.
                </p>
              </div>

              <SummaryCards />

              <section className="grid w-full grid-cols-1 gap-16 xl:grid-cols-[1.5fr_1fr] xl:gap-24">
                <div className="min-w-0">
                  <BalanceTrendChart />
                </div>
                <div className="min-w-0">
                  <SpendingBreakdown />
                </div>
              </section>
            </div>
          )}

          {activeTab === 'transactions' && (
            <div className="grid gap-20 pt-8 md:gap-32 md:pt-8">
              <div className="grid place-items-center text-center">
                <h1 className="text-[56px] font-bold leading-[1.1] tracking-tighter text-gray-900 dark:text-white md:text-7xl lg:text-[112px]">
                  Ledger.
                </h1>
                <p className="mt-6 max-w-3xl text-xl font-medium tracking-tight text-gray-500 dark:text-gray-400 md:mt-8 md:text-3xl">
                  Every interaction, meticulously logged and effortlessly sorted.
                </p>
              </div>
              <TransactionList />
            </div>
          )}

          {activeTab === 'insights' && (
            <div className="grid gap-20 pt-8 md:gap-32 md:pt-8">
              <div className="grid place-items-center text-center">
                <h1 className="text-[56px] font-bold leading-[1.1] tracking-tighter text-gray-900 dark:text-white md:text-7xl lg:text-[112px]">
                  Insights.
                </h1>
                <p className="mt-6 max-w-3xl text-xl font-medium tracking-tight text-gray-500 dark:text-gray-400 md:mt-8 md:text-3xl">
                  Discover the story behind your spending patterns.
                </p>
              </div>
              <InsightsPanel />
            </div>
          )}

        </div>
      </main>

      {/* ── Mobile Nav: fixed bottom bar, outside scroll ── */}
      <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2 md:hidden">
        <div className="relative">
          <div className="pointer-events-none absolute -inset-4 rounded-full bg-purple-500/15 blur-[30px] dark:bg-purple-500/10" />
          <nav className="relative flex items-center gap-0.5 rounded-full bg-white/85 px-1.5 py-1.5 shadow-xl shadow-black/10 ring-1 ring-black/5 backdrop-blur-2xl dark:bg-gray-900/85 dark:shadow-black/40 dark:ring-white/10">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 rounded-full px-4 py-2.5 transition-all duration-200 ${
                  active ? '' : ''
                }`}
              >
                {active && (
                  <span className="absolute inset-0 rounded-full bg-gray-900 dark:bg-white" />
                )}
                <Icon
                  size={17}
                  strokeWidth={active ? 2.5 : 2}
                  className={`relative z-10 transition-colors ${
                    active ? 'text-white dark:text-gray-900' : 'text-gray-400 dark:text-gray-500'
                  }`}
                />
                <span className={`relative z-10 text-[13px] font-semibold transition-colors ${
                  active ? 'text-white dark:text-gray-900' : 'text-gray-400 dark:text-gray-500'
                }`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
          </nav>
        </div>
      </div>
    </div>
  );
}
