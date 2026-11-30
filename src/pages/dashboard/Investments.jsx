import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useWallet } from '../../context/WalletContext';
import ConnectButton from '../../components/wallet/ConnectButton';

const holdings = [
  { id: 1, name: 'Aspen Ridge #74B', tokens: 420, value: '$42,000', roi: '+18.7%', share: '0.48%' },
  { id: 2, name: 'Miami Villa Token', tokens: 180, value: '$18,000', roi: '+12.4%', share: '0.21%' },
  { id: 3, name: 'Austin Tech Loft', tokens: 95, value: '$9,500', roi: '+9.8%', share: '0.08%' },
];

function Investments() {
  const { connected, shortAddress } = useWallet();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-label">Portfolio</p>
          <h1 className="section-title mt-2 text-2xl sm:text-3xl">Investments</h1>
          <p className="mt-2 text-ink-400">
            {connected
              ? `Demo holdings for ${shortAddress} — replace with on-chain reads next.`
              : 'Connect a wallet to view your tokenized positions.'}
          </p>
        </div>
        {!connected && <ConnectButton variant="primary" label="Connect wallet" className="text-xs" />}
      </div>

      {!connected ? (
        <div className="glass-strong px-6 py-16 text-center">
          <p className="font-display text-lg font-semibold text-white">Wallet required</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-400">
            Link MetaMask (or another injected wallet) to load investment positions.
          </p>
          <ConnectButton variant="primary" label="Connect wallet" className="mt-6 inline-flex text-xs" />
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: 'Positions', value: String(holdings.length) },
              { label: 'Est. value', value: '$69,500' },
              { label: 'Blended ROI', value: '+14.2%' },
            ].map((stat) => (
              <div key={stat.label} className="glass p-5">
                <p className="text-[10px] uppercase tracking-wider text-ink-500">{stat.label}</p>
                <p className="mt-2 font-display text-2xl font-semibold text-white">{stat.value}</p>
              </div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass overflow-hidden"
          >
            <div className="hidden grid-cols-12 gap-2 border-b border-white/5 px-5 py-3 text-[10px] uppercase tracking-wider text-ink-500 sm:grid">
              <span className="col-span-4">Asset</span>
              <span className="col-span-2">Tokens</span>
              <span className="col-span-2">Value</span>
              <span className="col-span-2">ROI</span>
              <span className="col-span-2">Share</span>
            </div>
            <ul className="divide-y divide-white/5">
              {holdings.map((row) => (
                <li key={row.id}>
                  <Link
                    to={`/properties/${row.id}`}
                    className="grid grid-cols-1 gap-1 px-5 py-4 transition-colors hover:bg-white/5 sm:grid-cols-12 sm:items-center sm:gap-2"
                  >
                    <span className="text-sm font-medium text-ink-100 sm:col-span-4">{row.name}</span>
                    <span className="text-sm text-ink-300 sm:col-span-2">{row.tokens}</span>
                    <span className="text-sm font-semibold text-white sm:col-span-2">{row.value}</span>
                    <span className="text-sm font-semibold text-success sm:col-span-2">{row.roi}</span>
                    <span className="text-sm text-ink-400 sm:col-span-2">{row.share}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </>
      )}
    </div>
  );
}

export default Investments;
