import { ethers } from 'ethers';
import abi from '../abi/DreamHousePropertyShare.json';

export const PROPERTY_SHARE_ABI = abi;

export function getPropertyShareAddress() {
  return process.env.REACT_APP_PROPERTY_SHARE_ADDRESS || '';
}

/**
 * @param {ethers.providers.Provider | ethers.Signer} runner
 */
export function getPropertyShareContract(runner) {
  const address = getPropertyShareAddress();
  if (!address) {
    throw new Error(
      'Set REACT_APP_PROPERTY_SHARE_ADDRESS to your deployed DreamHousePropertyShare address.'
    );
  }
  return new ethers.Contract(address, PROPERTY_SHARE_ABI, runner);
}

export async function buyPropertyShares(signer, propertyId, shareCount, pricePerShareWei) {
  const contract = getPropertyShareContract(signer);
  const value = ethers.BigNumber.from(pricePerShareWei).mul(shareCount);
  const tx = await contract.buyShares(propertyId, shareCount, { value });
  return tx.wait();
}

export async function getSharesBalance(provider, propertyId, account) {
  const contract = getPropertyShareContract(provider);
  return contract.sharesOf(propertyId, account);
}
