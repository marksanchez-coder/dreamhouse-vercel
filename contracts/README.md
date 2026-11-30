# DreamHouse smart contracts

## `DreamHousePropertyShare.sol`

MVP contract for fractional property shares:

| Action | Who | Function |
|--------|-----|----------|
| List a property | Owner | `listProperty(name, totalShares, pricePerShareWei)` |
| Buy shares | Anyone | `buyShares(propertyId, shareCount)` + exact ETH |
| Deposit rent / royalties | Owner | `depositRoyalty(propertyId)` + ETH |
| Claim royalties | Shareholders | `claimRoyalty(propertyId)` |
| Withdraw sale proceeds | Owner | `withdrawProceeds(to)` |

Demo only — does **not** convey legal title to real estate.

## Quick deploy (Remix)

1. Open [Remix](https://remix.ethereum.org)
2. Create a file and paste `DreamHousePropertyShare.sol`
3. Compile with Solidity `0.8.20+`
4. Deploy to Remix VM or Sepolia (MetaMask)
5. Call `listProperty("Aspen Ridge", 185000, 10000000000000000)`  
   (example: `0.01 ETH` per share)
6. Call `buyShares(0, 1)` with value `0.01 ETH`

## Frontend ABI

Importable ABI lives at `contracts/abi/DreamHousePropertyShare.json`.

After deploy, set the address in the app (e.g. env):

```bash
REACT_APP_PROPERTY_SHARE_ADDRESS=0xYourDeployedAddress
```

## Example ethers usage

```js
import { ethers } from 'ethers';
import abi from './abi/DreamHousePropertyShare.json';

const contract = new ethers.Contract(address, abi, signer);
await contract.buyShares(0, 1, { value: ethers.utils.parseEther('0.01') });
```
