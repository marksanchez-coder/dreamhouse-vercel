/**
 * Lightweight DreamHouse assistant — keyword matching over product knowledge.
 * Swap `getAssistantReply` for an API call later if you add a backend key.
 */

const knowledge = [
  {
    id: 'what',
    keywords: ['what is', 'dreamhouse', 'about', 'platform', 'who are'],
    answer:
      'DreamHouse is a Web3 real-estate platform: browse premium properties, tour them in 3D, review AI scores, and buy fractional NFT shares starting at $10.',
  },
  {
    id: 'invest',
    keywords: ['invest', 'buy', 'how to start', 'get started', 'purchase', 'share'],
    answer:
      'Connect a wallet (MetaMask or another injected provider), open Properties, pick a listing, and buy fractional shares from $10. You can also explore the 3D tour first.',
  },
  {
    id: 'min',
    keywords: ['minimum', 'min ticket', '$10', '10 dollar', 'cheap', 'how much'],
    answer:
      'The minimum ticket is $10 per fractional NFT share. Exact on-chain price depends on the property’s share price in ETH when you buy via the smart contract.',
  },
  {
    id: 'nft',
    keywords: ['nft', 'token', 'ownership', 'own', 'title', 'deed'],
    answer:
      'Shares are represented as on-chain tokens. You hold royalty rights to rents/capital gains — not a traditional property deed. See the FAQ Legal section for details.',
  },
  {
    id: 'ai',
    keywords: ['ai', 'score', 'assistant', 'recommend', 'ranking'],
    answer:
      'Our AI ranks listings with confidence scores (e.g. AI 92), estimates yield/risk, and explains why a parcel may fit. Scores in this MVP are educational model indicators.',
  },
  {
    id: '3d',
    keywords: ['3d', 'tour', 'walkthrough', 'immersive', 'demo'],
    answer:
      'Open any property detail page or use “Enter 3D tour” on the home page to explore a tokenized home in the browser before you invest.',
  },
  {
    id: 'wallet',
    keywords: ['wallet', 'metamask', 'connect', 'web3', 'ethereum'],
    answer:
      'Use Connect wallet in the navbar or dashboard. We support injected wallets like MetaMask. After connecting, your address and ETH balance appear in the dashboard.',
  },
  {
    id: 'roi',
    keywords: ['roi', 'yield', 'return', 'profit', 'rent', 'royalty'],
    answer:
      'Target yields vary by property (often shown around 6–8% estimates). Royalties are paid from net rents. Figures are estimates, not guarantees — check each listing’s metrics.',
  },
  {
    id: 'marketplace',
    keywords: ['marketplace', 'sell', 'secondary', 'resell', 'trade', 'liquidity'],
    answer:
      'The secondary marketplace lets holders list and trade shares with each other. Liquidity isn’t guaranteed; a buyer and seller must match. Fees are described in the FAQ.',
  },
  {
    id: 'contract',
    keywords: ['contract', 'smart contract', 'solidity', 'on-chain', 'buyShares'],
    answer:
      'DreamHousePropertyShare lets the owner list properties and investors call buyShares with ETH. Owners can deposit royalties; holders claim with claimRoyalty. See /contracts for the Solidity source.',
  },
  {
    id: 'dashboard',
    keywords: ['dashboard', 'portfolio', 'insights', 'transactions'],
    answer:
      'The dashboard covers overview, your properties, investments, transactions, AI insights, and wallet status. Connect your wallet to personalize the experience.',
  },
  {
    id: 'faq',
    keywords: ['faq', 'help', 'support', 'question'],
    answer:
      'Browse the full FAQ at /faq for marketplace fees, legal royalty financing, property management, and security. Or ask me about investing, NFTs, AI scores, or 3D tours.',
  },
  {
    id: 'hello',
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening'],
    answer:
      'Hi — I’m the DreamHouse assistant. Ask about investing from $10, NFT shares, AI scores, 3D tours, wallets, or yields.',
  },
];

const fallback =
  'I can help with DreamHouse basics: investing from $10, NFT shares, AI scores, 3D tours, wallets, yields, and the share contract. Try “How do I invest?” or open /faq.';

const suggestions = [
  'What is DreamHouse?',
  'How do I invest?',
  'What is the minimum?',
  'How do AI scores work?',
  'Explain NFT shares',
];

export function getChatSuggestions() {
  return suggestions;
}

export function getAssistantReply(userText) {
  const text = (userText || '').toLowerCase().trim();
  if (!text) {
    return 'Ask me anything about DreamHouse — investing, NFTs, AI, or 3D tours.';
  }

  let best = null;
  let bestScore = 0;

  for (const item of knowledge) {
    let score = 0;
    for (const kw of item.keywords) {
      if (text.includes(kw)) score += kw.length;
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  if (!best || bestScore === 0) return fallback;
  return best.answer;
}
