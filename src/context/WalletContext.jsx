import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { ethers } from 'ethers';

const WalletContext = createContext(null);

const CHAIN_NAMES = {
  1: 'Ethereum',
  5: 'Goerli',
  11155111: 'Sepolia',
  137: 'Polygon',
  80001: 'Mumbai',
  56: 'BSC',
  42161: 'Arbitrum',
  10: 'Optimism',
};

function shortenAddress(address) {
  if (!address) return '';
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

export function WalletProvider({ children }) {
  const [account, setAccount] = useState(null);
  const [chainId, setChainId] = useState(null);
  const [balanceEth, setBalanceEth] = useState(null);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState(null);

  const hasProvider = typeof window !== 'undefined' && Boolean(window.ethereum);

  const refreshBalance = useCallback(async (address, provider) => {
    if (!address || !provider) {
      setBalanceEth(null);
      return;
    }
    const balance = await provider.getBalance(address);
    setBalanceEth(parseFloat(ethers.utils.formatEther(balance)));
  }, []);

  const syncFromProvider = useCallback(async () => {
    if (!window.ethereum) return;
    const provider = new ethers.providers.Web3Provider(window.ethereum, 'any');
    const accounts = await provider.listAccounts();
    const network = await provider.getNetwork();
    setChainId(network.chainId);
    if (accounts.length > 0) {
      setAccount(accounts[0]);
      await refreshBalance(accounts[0], provider);
    } else {
      setAccount(null);
      setBalanceEth(null);
    }
  }, [refreshBalance]);

  const connect = useCallback(async () => {
    setError(null);
    if (!window.ethereum) {
      setError('No wallet detected. Install MetaMask or another injected wallet.');
      return null;
    }
    setConnecting(true);
    try {
      const provider = new ethers.providers.Web3Provider(window.ethereum, 'any');
      await provider.send('eth_requestAccounts', []);
      const signer = provider.getSigner();
      const address = await signer.getAddress();
      const network = await provider.getNetwork();
      setAccount(address);
      setChainId(network.chainId);
      await refreshBalance(address, provider);
      return address;
    } catch (err) {
      const message =
        err?.code === 4001
          ? 'Connection rejected in wallet.'
          : err?.message || 'Failed to connect wallet.';
      setError(message);
      return null;
    } finally {
      setConnecting(false);
    }
  }, [refreshBalance]);

  const disconnect = useCallback(() => {
    setAccount(null);
    setBalanceEth(null);
    setError(null);
  }, []);

  useEffect(() => {
    if (!window.ethereum) return undefined;

    syncFromProvider().catch(() => {});

    const onAccountsChanged = (accounts) => {
      if (!accounts?.length) {
        disconnect();
        return;
      }
      setAccount(accounts[0]);
      const provider = new ethers.providers.Web3Provider(window.ethereum, 'any');
      refreshBalance(accounts[0], provider).catch(() => {});
    };

    const onChainChanged = () => {
      syncFromProvider().catch(() => {});
    };

    window.ethereum.on?.('accountsChanged', onAccountsChanged);
    window.ethereum.on?.('chainChanged', onChainChanged);

    return () => {
      window.ethereum.removeListener?.('accountsChanged', onAccountsChanged);
      window.ethereum.removeListener?.('chainChanged', onChainChanged);
    };
  }, [disconnect, refreshBalance, syncFromProvider]);

  const value = useMemo(
    () => ({
      account,
      shortAddress: shortenAddress(account),
      chainId,
      chainName: CHAIN_NAMES[chainId] || (chainId ? `Chain ${chainId}` : null),
      balanceEth,
      balanceLabel:
        balanceEth == null
          ? '—'
          : `${balanceEth.toLocaleString(undefined, {
              maximumFractionDigits: 4,
            })} ETH`,
      connecting,
      connected: Boolean(account),
      hasProvider,
      error,
      clearError: () => setError(null),
      connect,
      disconnect,
      shortenAddress,
    }),
    [
      account,
      balanceEth,
      chainId,
      connect,
      connecting,
      disconnect,
      error,
      hasProvider,
    ]
  );

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) {
    throw new Error('useWallet must be used within WalletProvider');
  }
  return ctx;
}
