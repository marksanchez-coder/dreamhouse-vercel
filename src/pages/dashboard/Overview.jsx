import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiTrendingUp, FiClock } from 'react-icons/fi';
import { useWallet } from '../../context/WalletContext';
import ConnectButton from '../../components/wallet/ConnectButton';

const topAssets = [
  { name: 'Aspen Ridge #74B', location: 'Aspen, CO', roi: '18.7%', value: '$1.85M' },
  { name: 'Miami Villa Token', location: 'Miami, FL', roi: '12.4%', value: '$850k' },
  { name: 'Austin Tech Loft', location: 'Austin, TX', roi: '9.8%', value: '$1.2M' },
  { name: 'Seattle Waterfront', location: 'Seattle, WA', roi: '8.1%', value: '$2.1M' },
];

const transactions = [
  { type: 'Purchase', asset: 'Aspen Ridge #74B', amount: '12.4 ETH', time: '2h ago', status: 'Confirmed' },
  { type: 'Rental yield', asset: 'Miami Villa Token', amount: '0.18 ETH', time: '1d ago', status: 'Confirmed' },
  { type: 'Purchase', asset: 'Austin Tech Loft', amount: '4.2 ETH', time: '3d ago', status: 'Confirmed' },
  { type: 'Sale', asset: 'NYC Micro Unit', amount: '6.8 ETH', time: '5d ago', status: 'Settled' },
];

function Sparkline() {
  return (
    <svg viewBox="0 0 160 48" className="h-12 w-full" aria-hidden>
      <defs>
        <linearGradient id="dash-spark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0,36 L20,32 L40,34 L60,22 L80,26 L100,14 L120,18 L140,10 L160,12 L160,48 L0,48 Z"
        fill="url(#dash-spark)"
      />
      <polyline
        fill="none"
        stroke="#00e5ff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points="0,36 20,32 40,34 60,22 80,26 100,14 120,18 140,10 160,12"
      />
    </svg>
  );
}

function Overview() {
  const { connected, shortAddress, balanceLabel } = useWallet();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-label">Overview</p>
          <h1 className="section-title mt-2 text-2xl sm:text-3xl">Dashboard</h1>
          <p className="mt-2 text-sm text-ink-400">
            {connected
              ? `${shortAddress} · ${balanceLabel} — AI picks and NFT holdings at a glance.`
              : 'Connect a wallet to sync balances and unlock 3D-backed, AI-ranked investing.'}
          </p>
        </div>
        {!connected && (
          <ConnectButton variant="primary" label="Connect wallet" className="text-xs" />
        )}
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        {/* AI Investment Assistant */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong overflow-hidden xl:col-span-7"
        >
          <div className="grid gap-0 md:grid-cols-5">
            <div className="relative aspect-[4/3] md:col-span-2 md:aspect-auto md:min-h-[220px]">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink-950/80 md:bg-gradient-to-t md:from-ink-950/60 md:to-transparent" />
              <span className="absolute left-3 top-3 rounded-full border border-violet/40 bg-violet/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-violet-glow backdrop-blur">
                AI pick
              </span>
            </div>
            <div className="flex flex-col justify-center p-5 sm:p-6 md:col-span-3">
              <p className="section-label">AI investment assistant</p>
              <h2 className="mt-2 font-display text-xl font-semibold text-white sm:text-2xl">
                Aspen Ridge Parcel #74B
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-400">
                High-potential residential parcel in Aspen, CO. Model projects{' '}
                <span className="font-semibold text-success">18.7% ROI</span> with strong
                rental demand and verified on-chain title.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/dashboard/insights" className="btn text-xs">
                  View AI analysis
                  <FiArrowRight />
                </Link>
                <Link to="/properties/1" className="btn-ghost text-xs">
                  Open listing
                </Link>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Portfolio rail */}
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="space-y-4 xl:col-span-5"
        >
          <div className="glass p-5">
            <p className="text-xs uppercase tracking-wider text-ink-500">Portfolio value</p>
            <p className="mt-1 font-display text-3xl font-semibold text-white">$1,246,800</p>
            <div className="mt-4">
              <Sparkline />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass p-4">
              <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-ink-500">
                <FiTrendingUp className="text-success" />
                Total ROI
              </p>
              <p className="mt-2 font-display text-xl font-semibold text-success">+28.4%</p>
            </div>
            <div className="glass p-4">
              <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-ink-500">
                <FiClock className="text-cyan" />
                Avg hold
              </p>
              <p className="mt-2 font-display text-xl font-semibold text-white">4.2 mo</p>
            </div>
          </div>
        </motion.aside>
      </div>

      {/* Tables */}
      <div className="grid gap-5 lg:grid-cols-2">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="glass overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
            <h2 className="font-display text-sm font-semibold text-white">Top performing assets</h2>
            <Link to="/dashboard/investments" className="text-xs font-medium text-cyan hover:text-cyan-dim">
              View all
            </Link>
          </div>
          <ul className="divide-y divide-white/5">
            {topAssets.map((asset) => (
              <li
                key={asset.name}
                className="flex items-center justify-between gap-3 px-5 py-3.5"
              >
                <div>
                  <p className="text-sm font-medium text-ink-100">{asset.name}</p>
                  <p className="text-xs text-ink-500">{asset.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-success">{asset.roi}</p>
                  <p className="text-xs text-ink-500">{asset.value}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16 }}
          className="glass overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
            <h2 className="font-display text-sm font-semibold text-white">Recent transactions</h2>
            <Link to="/dashboard/transactions" className="text-xs font-medium text-cyan hover:text-cyan-dim">
              View all
            </Link>
          </div>
          <ul className="divide-y divide-white/5">
            {transactions.map((tx) => (
              <li key={`${tx.asset}-${tx.time}`} className="flex items-center justify-between gap-3 px-5 py-3.5">
                <div>
                  <p className="text-sm font-medium text-ink-100">{tx.type}</p>
                  <p className="text-xs text-ink-500">
                    {tx.asset} · {tx.time}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-sm font-semibold text-cyan">{tx.amount}</p>
                  <p className="text-xs text-success">{tx.status}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.section>
      </div>
    </div>
  );
}

export default Overview;
