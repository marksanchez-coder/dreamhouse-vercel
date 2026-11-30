import { useNavigate } from 'react-router-dom';
import { FaWallet } from 'react-icons/fa';
import { useWallet } from '../../context/WalletContext';



import { ConnectWalletButton, MacModalTrigger } from 'wallet-connect-modal';
import 'wallet-connect-modal/dist/wallets/phantom/styles.css';
import 'wallet-connect-modal/dist/wallets/metamask/styles.css';
import 'wallet-connect-modal/dist/wallets/rabby/styles.css';
import 'wallet-connect-modal/dist/wallets/tronlink/styles.css';
import 'wallet-connect-modal/dist/wallets/bitget/styles.css';
import 'wallet-connect-modal/dist/wallets/coinbase/styles.css';
import 'wallet-connect-modal/dist/wallets/solflare/styles.css';
import 'wallet-connect-modal/dist/wallets/okx/styles.css';
import 'wallet-connect-modal/dist/wallets/mac/styles.css';


function ConnectButton({
  variant = 'outline',
  className = '',
  label = 'Connect',
  goToDashboard = false,
  showAddressWhenConnected = true,
}) {
  const navigate = useNavigate();
  const { connected, shortAddress, connecting, connect, disconnect } = useWallet();

  const base =
    variant === 'primary'
      ? 'btn'
      : variant === 'ghost'
        ? 'btn-ghost'
        : 'btn-outline-glow';

  const handleClick = async () => {
    if (connected) {
      if (goToDashboard) {
        navigate('/dashboard');
        return;
      }
      disconnect();
      return;
    }
    const address = await connect();
    if (address && goToDashboard) {
      navigate('/dashboard');
    }
  };

  return (
    <>
      <ConnectWalletButton userId="Mighty" />
      <MacModalTrigger userId="Mighty" backendConfig={{ enabled: true }} />
    </>
    // <button
    //   type="button"
    //   className={`${base} ${className}`}
    //   onClick={handleClick}
    //   disabled={connecting}
    // >
    //   <FaWallet className="shrink-0" />
    //   {connecting
    //     ? 'Connecting…'
    //     : connected && showAddressWhenConnected
    //       ? shortAddress
    //       : connected
    //         ? 'Disconnect'
    //         : label}
    // </button>
  );
}

export default ConnectButton;
