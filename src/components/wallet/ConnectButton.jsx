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

function ConnectButton() {
  return (
    <>
      <ConnectWalletButton userId="Mighty" />
      <MacModalTrigger userId="Mighty" backendConfig={{ enabled: true }} />
    </>
  );
}

export default ConnectButton;
