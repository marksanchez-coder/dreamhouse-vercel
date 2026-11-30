/** DreamHouse insights & latest news — shared by Blog + BlogPost. */

export const categories = [
  { id: 'all', name: 'All' },
  { id: 'news', name: 'Latest news' },
  { id: 'ai', name: 'AI' },
  { id: 'web3', name: 'Web3' },
  { id: '3d', name: '3D' },
  { id: 'market', name: 'Market' },
  { id: 'product', name: 'Product' },
];

export const posts = [
  {
    id: 1,
    featured: true,
    title: 'DreamHouse launches AI-ranked marketplace with immersive 3D tours',
    slug: 'dreamhouse-launches-ai-ranked-marketplace',
    excerpt:
      'Our latest release puts AI confidence scores beside every listing and lets investors walk properties in-browser before buying fractional NFT shares from $10.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=85',
    category: 'news',
    author: 'DreamHouse Editorial',
    date: '2026-10-24',
    readTime: '4 min',
    tags: ['Product', 'AI', '3D', 'Launch'],
    content: `
      <p>Today we are rolling out the DreamHouse marketplace experience our community has been asking for: AI-ranked opportunities, immersive 3D tours, and wallet-ready fractional ownership — all in one product surface.</p>
      <h2>What’s new</h2>
      <ul>
        <li>AI confidence scores on every listing</li>
        <li>In-browser 3D property demos linked from detail pages</li>
        <li>Dashboard insights for Aspen Ridge and upcoming parcels</li>
        <li>Injected wallet connect (MetaMask and compatible providers)</li>
      </ul>
      <h2>Why it matters</h2>
      <p>Premium real estate has always been hard to evaluate remotely. Pairing spatial tours with model-driven rankings means retail investors can diligence assets with far more context than a photo gallery and a PDF.</p>
      <h2>What’s next</h2>
      <p>On-chain purchase flows, secondary marketplace depth, and deeper portfolio analytics are already on the roadmap. Follow the blog for weekly shipping notes.</p>
    `,
  },
  {
    id: 2,
    title: 'October market brief: tokenized SFR yields hold steady amid rate cuts',
    slug: 'october-2026-tokenized-sfr-market-brief',
    excerpt:
      'Single-family rental token yields remain resilient as capital rotates into liquid real-asset exposures. Here’s what DreamHouse investors should watch this month.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=85',
    category: 'market',
    author: 'Emma Wilson',
    date: '2026-10-22',
    readTime: '6 min',
    tags: ['Market', 'Yields', 'SFR'],
    content: `
      <p>October’s rate path is reshaping how investors price income-producing residential assets. Tokenized single-family rentals continue to attract interest because fractional tickets and secondary liquidity lower the friction of traditional REITs and private funds.</p>
      <h2>Signals we’re tracking</h2>
      <ul>
        <li>Rental demand in Sun Belt and mountain markets</li>
        <li>Secondary-market bid/ask spreads on fractional shares</li>
        <li>On-chain settlement volume across PropTech platforms</li>
      </ul>
      <h2>DreamHouse take</h2>
      <p>We continue to prioritize assets with verified ownership rails, transparent expense stacks, and AI scores that stay explainable — not black-box rankings.</p>
    `,
  },
  {
    id: 3,
    title: 'How DreamHouse AI scores a property in under 60 seconds',
    slug: 'how-dreamhouse-ai-scores-properties',
    excerpt:
      'A plain-language look at comps, yield models, liquidity risk, and Chainlink-style verification signals behind every AI badge on the marketplace.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=85',
    category: 'ai',
    author: 'Roman Cole',
    date: '2026-10-18',
    readTime: '7 min',
    tags: ['AI', 'Valuation', 'Product'],
    content: `
      <p>Every DreamHouse listing carries an AI score. It is not a buy button — it is a confidence and fit signal assembled from market comps, projected net yield, liquidity proxies, and verification status.</p>
      <h2>Inputs</h2>
      <ol>
        <li>Comparable sales and rent trails</li>
        <li>Expense and vacancy assumptions</li>
        <li>Funding progress and token float</li>
        <li>Title / oracle verification flags</li>
      </ol>
      <h2>Outputs you see</h2>
      <p>A 0–100 score, projected ROI band, and human-readable bullets in AI Insights. We deliberately avoid opaque “trust us” ratings.</p>
    `,
  },
  {
    id: 4,
    title: 'Inside the 3D tour stack: from mesh to marketplace CTA',
    slug: 'inside-dreamhouse-3d-tour-stack',
    excerpt:
      'Why spatial context beats flat galleries — and how our React Three Fiber demos connect curiosity to invest intent.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=85',
    category: '3d',
    author: 'Robert Hill',
    date: '2026-10-15',
    readTime: '5 min',
    tags: ['3D', 'UX', 'Engineering'],
    content: `
      <p>Buying a fractional share without understanding the asset’s spatial quality is a leap of faith. DreamHouse 3D tours shrink that leap.</p>
      <h2>Design goals</h2>
      <ul>
        <li>Load fast on consumer hardware</li>
        <li>Surface ROI metrics without cluttering the scene</li>
        <li>Route viewers into wallet connect when they are ready</li>
      </ul>
      <p>Try the live demo from any property detail page or the homepage “Enter 3D tour” CTA.</p>
    `,
  },
  {
    id: 5,
    title: 'Wallet connect is live: what you can (and can’t) do yet',
    slug: 'wallet-connect-live-what-to-expect',
    excerpt:
      'MetaMask and injected wallets now sync address, balance, and network across the dashboard. On-chain purchase settlement is next.',
    image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=900&q=85',
    category: 'web3',
    author: 'DreamHouse Editorial',
    date: '2026-10-12',
    readTime: '4 min',
    tags: ['Web3', 'Wallet', 'Product'],
    content: `
      <p>You can now connect an injected wallet across DreamHouse. The dashboard header shows your shortened address, ETH balance, and network name.</p>
      <h2>Available today</h2>
      <ul>
        <li>Connect / disconnect</li>
        <li>Portfolio placeholders gated on connection</li>
        <li>Multi-sig sale demo modal in Transactions</li>
      </ul>
      <h2>Coming soon</h2>
      <p>Real purchase transactions, allowance flows, and NFT receipt views in My Properties.</p>
    `,
  },
  {
    id: 6,
    title: 'Community note: rooftop investor night recap',
    slug: 'community-rooftop-investor-night-recap',
    excerpt:
      'Founders, engineers, and first-time NFT property holders compared notes on AI scores, secondary liquidity, and what “transparency” should mean in practice.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=85',
    category: 'news',
    author: 'Mark Sanchez',
    date: '2026-10-08',
    readTime: '3 min',
    tags: ['Community', 'Events'],
    content: `
      <p>Last week’s rooftop session brought together early DreamHouse users and the product team. Themes: clearer AI explanations, more 3D coverage, and education-first Discord AMAs.</p>
      <p>Join us on Discord to catch the next event invite.</p>
    `,
  },
  {
    id: 7,
    title: 'Fractional from $10: designing tickets people actually understand',
    slug: 'fractional-from-10-designing-clear-tickets',
    excerpt:
      'How we frame token price, funding progress, and royalty timing so first-time investors are not guessing.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&q=85',
    category: 'product',
    author: 'Randy Blakeslee',
    date: '2026-10-05',
    readTime: '6 min',
    tags: ['Product', 'UX', 'Tokenization'],
    content: `
      <p>A $10 minimum is only empowering if the interface explains what that $10 buys. Our listing cards emphasize price, ROI, funded %, and AI score in one glance.</p>
      <h2>Principles</h2>
      <ul>
        <li>No mystery fees in the primary CTA path</li>
        <li>Funding bars that match on-chain reality as we wire settlement</li>
        <li>Docs and ownership history visible before connect</li>
      </ul>
    `,
  },
  {
    id: 8,
    title: 'Web3 title rails: what “verified ownership” means on DreamHouse',
    slug: 'web3-title-rails-verified-ownership',
    excerpt:
      'Breaking down Chainlink-style verification badges, escrow patterns, and the difference between a courtesy token and a legal claim.',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=900&q=85',
    category: 'web3',
    author: 'J. Everest Thomas',
    date: '2026-10-01',
    readTime: '8 min',
    tags: ['Web3', 'Compliance', 'Trust'],
    content: `
      <p>Verification badges are easy to mint and hard to earn. On DreamHouse, “verified ownership” signals that documentation and oracle checks have been associated with the listing — not that risk is zero.</p>
      <p>Always read the property docs panel and FAQ legal section before allocating capital.</p>
    `,
  },
];

export function getPostBySlug(slug) {
  return posts.find((p) => p.slug === slug) || posts[0];
}

export function formatPostDate(iso) {
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return iso;
  }
}
