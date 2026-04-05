import { Moon, Sun, Shield, Eye } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Header() {
  const { role, setRole, darkMode, toggleDarkMode } = useStore();

  return (
    <header className="relative w-full px-6 pt-8 pb-6 sm:px-10 md:px-16 lg:px-24">

      {/* Center: Brand — always dead center */}
      <div className="flex items-center justify-center">
        <span className="text-[24px] font-bold tracking-tighter text-gray-900 dark:text-white sm:text-[32px]">
          FinTrack.
        </span>
      </div>

      {/* Left: Role Switcher */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 sm:left-10 md:left-16 lg:left-24">
        <div className="flex items-center rounded-[1.2rem] bg-gray-100/80 p-1.5 ring-1 ring-black/5 backdrop-blur-2xl dark:bg-gray-900/80 dark:ring-white/10 sm:rounded-[1.5rem] sm:p-2">
          <button
            onClick={() => setRole('admin')}
            className={`flex items-center gap-2 rounded-[0.9rem] px-3.5 py-2.5 text-[13px] font-bold transition-all duration-300 sm:gap-2.5 sm:rounded-[1.2rem] sm:px-6 sm:py-3.5 sm:text-[14px] ${
              role === 'admin'
                ? 'bg-white text-gray-900 shadow-md dark:bg-gray-800 dark:text-white'
                : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
            }`}
          >
            <Shield size={16} strokeWidth={2.5} className="sm:h-[18px] sm:w-[18px]" />
            <span className="hidden sm:inline">Admin</span>
          </button>
          <button
            onClick={() => setRole('viewer')}
            className={`flex items-center gap-2 rounded-[0.9rem] px-3.5 py-2.5 text-[13px] font-bold transition-all duration-300 sm:gap-2.5 sm:rounded-[1.2rem] sm:px-6 sm:py-3.5 sm:text-[14px] ${
              role === 'viewer'
                ? 'bg-white text-gray-900 shadow-md dark:bg-gray-800 dark:text-white'
                : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
            }`}
          >
            <Eye size={16} strokeWidth={2.5} className="sm:h-[18px] sm:w-[18px]" />
            <span className="hidden sm:inline">Viewer</span>
          </button>
        </div>
      </div>

      {/* Right: Theme Toggle */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 sm:right-10 md:right-16 lg:right-24">
        <button
          onClick={toggleDarkMode}
          className="flex h-12 w-12 items-center justify-center rounded-[1.2rem] bg-gray-100/80 text-gray-500 ring-1 ring-black/5 backdrop-blur-2xl transition-all duration-300 hover:scale-105 hover:bg-gray-200 hover:text-gray-900 dark:bg-gray-900/80 dark:text-gray-400 dark:ring-white/10 dark:hover:bg-gray-800 dark:hover:text-white sm:h-14 sm:w-14 sm:rounded-[1.5rem]"
          aria-label="Toggle dark mode"
        >
          {darkMode ? <Sun size={20} strokeWidth={2.5} className="sm:h-[22px] sm:w-[22px]" /> : <Moon size={20} strokeWidth={2.5} className="sm:h-[22px] sm:w-[22px]" />}
        </button>
      </div>
    </header>
  );
}
