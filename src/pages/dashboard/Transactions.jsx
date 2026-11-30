import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiLoader, FiX } from 'react-icons/fi';

const rows = [
  {
    id: 'TXN-73419',
    type: 'Multi-sig sale',
    asset: 'Aspen Ridge #74B',
    amount: '85.5 ETH',
    status: 'In progress',
    time: 'Just now',
  },
  {
    id: 'TXN-72801',
    type: 'Purchase',
    asset: 'Miami Villa Token',
    amount: '12.4 ETH',
    status: 'Confirmed',
    time: '2h ago',
  },
  {
    id: 'TXN-71944',
    type: 'Rental yield',
    asset: 'Austin Tech Loft',
    amount: '0.18 ETH',
    status: 'Confirmed',
    time: '1d ago',
  },
  {
    id: 'TXN-70112',
    type: 'Sale',
    asset: 'NYC Micro Unit',
    amount: '6.8 ETH',
    status: 'Settled',
    time: '5d ago',
  },
];

function MultiSigModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-ink-950/75 backdrop-blur-sm"
            aria-label="Close"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="multisig-title"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            className="glass-strong relative z-10 w-full max-w-lg overflow-hidden p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="section-label">Transaction</p>
                <h2 id="multisig-title" className="mt-1 font-display text-xl font-semibold text-white">
                  Multi-signature asset sale
                </h2>
                <p className="mt-1 font-mono text-xs text-ink-500">#TXN-73419</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1 text-ink-400 hover:bg-white/5 hover:text-white"
              >
                <FiX size={20} />
              </button>
            </div>

            <ol className="mt-8 flex items-center justify-between gap-2">
              {[
                { label: 'Seller signed', done: true, detail: 'Alice.eth' },
                { label: 'Buyer signed', done: true, detail: 'Bob.eth' },
                { label: 'Authority', done: false, detail: 'DAO pending' },
              ].map((step, i) => (
                <li key={step.label} className="flex flex-1 flex-col items-center text-center">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full border ${
                      step.done
                        ? 'border-success/50 bg-success/15 text-success'
                        : 'border-warning/50 bg-warning/15 text-warning'
                    }`}
                  >
                    {step.done ? <FiCheck size={18} /> : <FiLoader size={18} className="animate-spin" />}
                  </span>
                  <p className="mt-2 text-xs font-medium text-ink-100">{step.label}</p>
                  <p className="text-[10px] text-ink-500">{step.detail}</p>
                  {i < 2 && (
                    <span className="pointer-events-none absolute hidden" aria-hidden />
                  )}
                </li>
              ))}
            </ol>

            <dl className="mt-8 space-y-2 rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
              {[
                ['Asset', 'Aspen Ridge Parcel #74B'],
                ['Price', '85.5 ETH'],
                ['Seller', 'Alice.eth'],
                ['Buyer', 'Bob.eth'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-ink-500">{k}</dt>
                  <dd className="font-medium text-ink-100">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 rounded-xl border border-white/10 p-4">
              <p className="text-xs uppercase tracking-wider text-ink-500">Audit trail</p>
              <ul className="mt-3 space-y-2 text-xs text-ink-400">
                <li className="flex justify-between">
                  <span>0xAlice…signed</span>
                  <span className="text-success">Done</span>
                </li>
                <li className="flex justify-between">
                  <span>0xBob…signed</span>
                  <span className="text-success">Done</span>
                </li>
                <li className="flex justify-between">
                  <span>Network DAO</span>
                  <span className="text-warning">Awaiting</span>
                </li>
              </ul>
            </div>

            <button type="button" className="btn mt-6 w-full bg-none" style={{ background: 'linear-gradient(90deg,#f59e0b,#ef4444)' }}>
              Sign with MetaMask
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Transactions() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-label">Activity</p>
          <h1 className="section-title mt-2 text-2xl sm:text-3xl">Transactions</h1>
        </div>
        <button type="button" className="btn text-xs" onClick={() => setModalOpen(true)}>
          Open multi-sig demo
        </button>
      </div>

      <div className="glass overflow-hidden">
        <div className="hidden grid-cols-12 gap-2 border-b border-white/5 px-5 py-3 text-[10px] uppercase tracking-wider text-ink-500 sm:grid">
          <span className="col-span-2">ID</span>
          <span className="col-span-2">Type</span>
          <span className="col-span-3">Asset</span>
          <span className="col-span-2">Amount</span>
          <span className="col-span-2">Status</span>
          <span className="col-span-1">When</span>
        </div>
        <ul className="divide-y divide-white/5">
          {rows.map((row) => (
            <li key={row.id}>
              <button
                type="button"
                className="grid w-full grid-cols-1 gap-1 px-5 py-4 text-left transition-colors hover:bg-white/5 sm:grid-cols-12 sm:items-center sm:gap-2"
                onClick={() => row.id === 'TXN-73419' && setModalOpen(true)}
              >
                <span className="font-mono text-xs text-cyan sm:col-span-2">{row.id}</span>
                <span className="text-sm text-ink-200 sm:col-span-2">{row.type}</span>
                <span className="text-sm text-ink-300 sm:col-span-3">{row.asset}</span>
                <span className="font-mono text-sm font-semibold text-white sm:col-span-2">
                  {row.amount}
                </span>
                <span
                  className={`text-xs font-medium sm:col-span-2 ${
                    row.status === 'In progress' ? 'text-warning' : 'text-success'
                  }`}
                >
                  {row.status}
                </span>
                <span className="text-xs text-ink-500 sm:col-span-1">{row.time}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <MultiSigModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

export default Transactions;
