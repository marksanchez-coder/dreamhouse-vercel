import { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import {
  FiGrid,
  FiHome,
  FiPieChart,
  FiRepeat,
  FiCpu,
  FiCreditCard,
  FiSettings,
  FiMenu,
  FiX,
  FiBell,
} from 'react-icons/fi';
import Logo from '../components/brand/Logo';
import ConnectButton from '../components/wallet/ConnectButton';
import { useWallet } from '../context/WalletContext';

const navItems = [
  { name: 'Dashboard', to: '/dashboard', icon: FiGrid, end: true },
  { name: 'Properties', to: '/dashboard/properties', icon: FiHome },
  { name: 'Investments', to: '/dashboard/investments', icon: FiPieChart },
  { name: 'Transactions', to: '/dashboard/transactions', icon: FiRepeat },
  { name: 'AI Insights', to: '/dashboard/insights', icon: FiCpu },
  { name: 'Wallet', to: '/dashboard/wallet', icon: FiCreditCard },
  { name: 'Settings', to: '/dashboard/settings', icon: FiSettings },
];

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { connected, shortAddress, balanceLabel, chainName } = useWallet();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-cyan/15 text-cyan shadow-glow-sm'
        : 'text-ink-400 hover:bg-white/5 hover:text-white'
    }`;

  const sidebar = (
    <>
      <div className="flex h-16 items-center gap-2 border-b border-white/5 px-4">
        <Logo size="md" to="/" />
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={linkClass}
            onClick={() => setSidebarOpen(false)}
          >
            <item.icon size={18} />
            {item.name}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-white/5 p-4">
        <Link to="/properties" className="btn-ghost w-full text-xs">
          Browse marketplace
        </Link>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen bg-ink-950 text-ink-100">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-white/5 bg-ink-950/95 lg:flex">
        {sidebar}
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-64 flex-col border-r border-white/10 bg-ink-950">
            <div className="flex items-center justify-end px-3 pt-3">
              <button
                type="button"
                className="text-ink-400 hover:text-white"
                onClick={() => setSidebarOpen(false)}
              >
                <FiX size={22} />
              </button>
            </div>
            {sidebar}
          </aside>
        </div>
      )}

      <div className="flex min-h-screen flex-1 flex-col lg:pl-60">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-white/5 bg-ink-950/80 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="text-ink-300 hover:text-cyan lg:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <FiMenu size={22} />
            </button>
            <div>
              <p className="text-xs text-ink-500">Welcome back</p>
              <p className="font-display text-sm font-semibold text-white">
                {connected ? shortAddress : 'Guest'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              className="rounded-xl border border-white/10 p-2 text-ink-400 hover:border-cyan/40 hover:text-cyan"
              aria-label="Notifications"
            >
              <FiBell size={18} />
            </button>
            {connected ? (
              <Link to="/dashboard/wallet" className="glass flex items-center gap-3 px-3 py-1.5">
                <div className="hidden text-right sm:block">
                  <p className="text-[10px] uppercase tracking-wider text-ink-500">
                    {chainName || 'Wallet'}
                  </p>
                  <p className="font-display text-sm font-semibold text-cyan">{balanceLabel}</p>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet/25 text-xs font-bold text-violet-glow ring-2 ring-violet/50">
                  {shortAddress.slice(2, 4).toUpperCase()}
                </div>
              </Link>
            ) : (
              <ConnectButton variant="primary" label="Connect" className="text-xs" />
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
