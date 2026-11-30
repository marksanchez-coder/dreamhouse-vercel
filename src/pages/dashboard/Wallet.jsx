import { motion } from 'framer-motion';
import { FiCopy, FiCheck, FiExternalLink } from 'react-icons/fi';
import { useState } from 'react';
import { useWallet } from '../../context/WalletContext';
import ConnectButton from '../../components/wallet/ConnectButton';

function Wallet() {
  const {
    connected,
    account,
    shortAddress,
    balanceLabel,
    chainName,
    chainId,
    hasProvider,
    error,
    clearError,
    disconnect,
  } = useWallet();
  const [copied, setCopied] = useState(false);

  const copyAddress = async () => {
    if (!account) return;
    await navigator.clipboard.writeText(account);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="section-label">Wallet</p>
        <h1 className="section-title mt-2 text-2xl sm:text-3xl">Connected account</h1>
        <p className="mt-2 max-w-xl text-ink-400">
          Link an injected wallet (MetaMask, Rabby, Coinbase extension, etc.) to invest and
          track balances.
        </p>
      </div>

      {error && (
        <div className="glass flex items-start justify-between gap-4 border-warning/30 px-5 py-4">
          <p className="text-sm text-warning">{error}</p>
          <button type="button" className="text-xs text-ink-400 hover:text-white" onClick={clearError}>
            Dismiss
          </button>
        </div>
      )}

      {!hasProvider && (
        <div className="glass-strong p-6">
          <h2 className="font-display text-lg font-semibold text-white">No wallet detected</h2>
          <p className="mt-2 text-sm text-ink-400">
            Install{' '}
            <a
              href="https://metamask.io/download/"
              target="_blank"
              rel="noreferrer"
              className="text-cyan hover:underline"
            >
              MetaMask
            </a>{' '}
            (or another browser wallet), then refresh this page.
          </p>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-12">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong p-6 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-ink-500">Status</p>
              <p className={`mt-1 font-display text-lg font-semibold ${connected ? 'text-success' : 'text-ink-300'}`}>
                {connected ? 'Connected' : 'Not connected'}
              </p>
            </div>
            <ConnectButton
              variant={connected ? 'ghost' : 'primary'}
              label="Connect wallet"
              showAddressWhenConnected={false}
              className="text-xs"
            />
          </div>

          {connected && (
            <div className="mt-8 space-y-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-[10px] uppercase tracking-wider text-ink-500">Address</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <code className="break-all font-mono text-sm text-cyan">{account}</code>
                  <button
                    type="button"
                    onClick={copyAddress}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2 py-1 text-xs text-ink-300 hover:border-cyan/40 hover:text-cyan"
                  >
                    {copied ? <FiCheck /> : <FiCopy />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <a
                    href={`https://etherscan.io/address/${account}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2 py-1 text-xs text-ink-300 hover:border-cyan/40 hover:text-cyan"
                  >
                    <FiExternalLink />
                    Explorer
                  </a>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-[10px] uppercase tracking-wider text-ink-500">Balance</p>
                  <p className="mt-2 font-display text-2xl font-semibold text-white">
                    {balanceLabel}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-[10px] uppercase tracking-wider text-ink-500">Network</p>
                  <p className="mt-2 font-display text-2xl font-semibold text-white">
                    {chainName || '—'}
                  </p>
                  <p className="mt-1 text-xs text-ink-500">Chain ID {chainId ?? '—'}</p>
                </div>
              </div>

              <button type="button" className="btn-secondary text-xs" onClick={disconnect}>
                Disconnect ({shortAddress})
              </button>
            </div>
          )}
        </motion.section>

        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="glass p-6 lg:col-span-5"
        >
          <p className="section-label">Notes</p>
          <ul className="mt-4 space-y-3 text-sm text-ink-400">
            <li>Connection uses your browser’s injected provider via ethers.js.</li>
            <li>Balances refresh when you switch account or network in the wallet.</li>
            <li>On-chain purchases and signing are not wired yet — this unlocks the UI path.</li>
          </ul>
        </motion.aside>
      </div>
    </div>
  );
}

export default Wallet;
