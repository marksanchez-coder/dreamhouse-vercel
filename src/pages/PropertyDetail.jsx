import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiGrid, FiCheck, FiFileText } from 'react-icons/fi';
import ConnectButton from '../components/wallet/ConnectButton';
import { useWallet } from '../context/WalletContext';

function PropertyDetail() {
  const { id } = useParams();
  const { connected } = useWallet();

  const property = {
    id: parseInt(id, 10),
    title: 'Modern Villa with Pool',
    price: { usd: 850000, eth: 425 },
    location: 'Beverly Hills, CA',
    roi: '7.2%',
    metrics: {
      totalInvestors: 142,
      funded: '89%',
      minInvestment: '$10',
      monthlyIncome: '$520',
      appreciation: '4.5%',
      rentalYield: '5.8%',
      totalReturn: '10.3%',
    },
    status: 'Active',
    description:
      'This stunning modern villa offers luxurious living spaces with high-end finishes throughout. The property has been tokenized for fractional ownership, allowing investors to participate with as little as $10.',
    features: [
      'Swimming Pool',
      'Smart Home System',
      'Gourmet Kitchen',
      'Home Theater',
      'Wine Cellar',
      'Outdoor Kitchen',
      'Fire Pit',
      'Three-Car Garage',
    ],
    tokenDetails: {
      totalTokens: 85000,
      availableTokens: 9350,
      tokenPrice: '$10',
      tokenSymbol: 'VILLA425',
      contractAddress: '0x1234…5678',
      owner: '0x7a2f…9c41',
    },
    financials: {
      grossRent: '$8,500/month',
      netRent: '$7,225/month',
      expenses: {
        management: '8%',
        maintenance: '5%',
        insurance: '2%',
        property_tax: '1.2%',
      },
    },
    yearBuilt: 2020,
    parkingSpaces: 3,
    lotSize: '0.5 acres',
    zoning: 'R-1',
    type: 'Residential',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
    ],
    documents: [
      'Title Deed',
      'Survey Report',
      'Tax Certificate',
      'HOA Agreement',
    ],
    ownershipHistory: [
      { date: 'Aug 2023', label: 'Current owner', detail: '0x7a2f…9c41', current: true },
      { date: 'Mar 2019', label: 'Secondary sale', detail: 'Transfer · 42.0 ETH' },
      { date: 'Jun 2017', label: 'Genesis block', detail: 'Initial tokenization' },
    ],
    agent: {
      name: 'John Doe',
      email: 'john@realestate.com',
      image:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    },
  };

  return (
    <div>
      <div className="border-b border-white/5">
        <div className="container flex flex-wrap items-center gap-2 py-4 text-sm text-ink-500">
          <Link to="/properties" className="inline-flex items-center gap-1.5 hover:text-cyan">
            <FiArrowLeft />
            Properties
          </Link>
          <span>/</span>
          <span className="text-ink-300">{property.title}</span>
        </div>
      </div>

      <div className="container py-8 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-white/10">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {property.images.slice(1).map((image, index) => (
                  <div
                    key={index}
                    className="aspect-[16/10] overflow-hidden rounded-xl border border-white/10"
                  >
                    <img src={image} alt="" className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="glass p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-success/40 bg-success/10 px-3 py-1 text-xs font-semibold text-success">
                  Verified ownership
                </span>
                <span className="rounded-full border border-cyan/30 bg-cyan-soft px-3 py-1 text-xs font-semibold text-cyan">
                  Verified by Chainlink
                </span>
                <span className="rounded-full border border-violet/40 bg-violet/15 px-3 py-1 text-xs font-semibold text-violet-glow">
                  AI score 92
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-ink-300">
                  3D tour ready
                </span>
              </div>
              <h1 className="mt-4 font-display text-3xl font-semibold tracking-tightest text-white">
                {property.title}
              </h1>
              <p className="mt-1 text-sm text-ink-400">
                {property.location} · Owner {property.tokenDetails.owner}
              </p>
              <p className="mt-5 leading-relaxed text-ink-300">{property.description}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-400">
                This asset is tokenized for fractional NFT ownership from{' '}
                {property.metrics.minInvestment}. Review AI signals in your dashboard, explore the
                immersive 3D tour, then connect a wallet to invest when on-chain purchase is enabled.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: 'Type', value: property.type },
                  { label: 'Zoning', value: property.zoning },
                  { label: 'Lot', value: property.lotSize },
                  { label: 'Built', value: property.yearBuilt },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="text-[10px] uppercase tracking-wider text-ink-500">{item.label}</p>
                    <p className="mt-1 font-display text-sm font-semibold text-white">{item.value}</p>
                  </div>
                ))}
              </div>

              <h2 className="mt-10 font-display text-lg font-semibold text-white">Features</h2>
              <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {property.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-ink-300"
                  >
                    <FiCheck className="shrink-0 text-cyan" />
                    {feature}
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 font-display text-lg font-semibold text-white">
                Verified documents
              </h2>
              <ul className="mt-4 space-y-2">
                {property.documents.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <span className="inline-flex items-center gap-2 text-sm text-ink-200">
                      <FiFileText className="text-cyan" />
                      {doc}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
                      <FiCheck />
                      Verified
                    </span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 font-display text-lg font-semibold text-white">
                Token information
              </h2>
              <dl className="mt-4 grid grid-cols-2 gap-4 rounded-xl border border-white/10 bg-white/5 p-5">
                {[
                  { label: 'Symbol', value: property.tokenDetails.tokenSymbol },
                  { label: 'Token price', value: property.tokenDetails.tokenPrice },
                  {
                    label: 'Available',
                    value: property.tokenDetails.availableTokens.toLocaleString(),
                  },
                  {
                    label: 'Total supply',
                    value: property.tokenDetails.totalTokens.toLocaleString(),
                  },
                ].map((row) => (
                  <div key={row.label}>
                    <dt className="text-[10px] uppercase tracking-wider text-ink-500">{row.label}</dt>
                    <dd className="mt-1 text-sm font-semibold text-ink-100">{row.value}</dd>
                  </div>
                ))}
                <div className="col-span-2">
                  <dt className="text-[10px] uppercase tracking-wider text-ink-500">Contract</dt>
                  <dd className="mt-1 font-mono text-xs text-cyan">
                    {property.tokenDetails.contractAddress}
                  </dd>
                </div>
              </dl>

              <h2 className="mt-10 font-display text-lg font-semibold text-white">
                Financial overview
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-xs uppercase tracking-wider text-ink-500">Rental income</h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    <li className="flex justify-between">
                      <span className="text-ink-400">Gross rent</span>
                      <span className="font-medium text-ink-100">{property.financials.grossRent}</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-ink-400">Net rent</span>
                      <span className="font-medium text-ink-100">{property.financials.netRent}</span>
                    </li>
                  </ul>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-xs uppercase tracking-wider text-ink-500">Expenses</h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {Object.entries(property.financials.expenses).map(([key, value]) => (
                      <li key={key} className="flex justify-between">
                        <span className="capitalize text-ink-400">{key.replace('_', ' ')}</span>
                        <span className="font-medium text-ink-100">{value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.section>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="space-y-5 lg:col-span-4"
          >
            <div className="glass-strong p-6 lg:sticky lg:top-24">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-ink-500">Est. price</p>
                  <p className="mt-1 font-display text-2xl font-semibold text-white">
                    ${property.price.usd.toLocaleString()}
                  </p>
                  <p className="mt-0.5 text-sm text-cyan">{property.price.eth} ETH</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-wider text-ink-500">ROI</p>
                  <p className="mt-1 font-display text-2xl font-semibold text-success">
                    {property.roi}
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm">
                {[
                  ['Rental yield', property.metrics.rentalYield],
                  ['Appreciation', property.metrics.appreciation],
                  ['Total return', property.metrics.totalReturn],
                  ['Min investment', property.metrics.minInvestment],
                ].map(([label, value]) => (
                  <li key={label} className="flex justify-between">
                    <span className="text-ink-400">{label}</span>
                    <span className="font-medium text-ink-100">{value}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5">
                <div className="mb-1.5 flex justify-between text-xs text-ink-500">
                  <span>Funding</span>
                  <span className="text-ink-300">{property.metrics.funded}</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-cta-gradient"
                    style={{ width: property.metrics.funded }}
                  />
                </div>
              </div>

              <Link to="/property-3d" className="btn-ghost mt-6 w-full">
                <FiGrid />
                View 3D tour
              </Link>
              {connected ? (
                <button type="button" className="btn mt-3 w-full" disabled>
                  Invest (coming soon)
                </button>
              ) : (
                <ConnectButton
                  variant="primary"
                  label="Connect wallet to invest"
                  className="mt-3 w-full"
                  goToDashboard
                />
              )}
            </div>

            <div className="glass p-6">
              <p className="section-label">Ownership history</p>
              <ol className="relative mt-6 space-y-6 border-l border-white/15 pl-5">
                {property.ownershipHistory.map((event) => (
                  <li key={event.date} className="relative">
                    <span
                      className={`absolute -left-[1.4rem] top-1 h-2.5 w-2.5 rounded-full ${
                        event.current
                          ? 'bg-cyan shadow-glow-sm'
                          : 'bg-ink-600 ring-2 ring-ink-800'
                      }`}
                    />
                    <p className="text-xs text-ink-500">{event.date}</p>
                    <p className="mt-0.5 text-sm font-semibold text-white">{event.label}</p>
                    <p className="mt-0.5 font-mono text-xs text-ink-400">{event.detail}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="glass p-5">
              <div className="flex items-center gap-3">
                <img
                  src={property.agent.image}
                  alt=""
                  className="h-11 w-11 rounded-xl object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-white">{property.agent.name}</p>
                  <p className="text-xs text-ink-500">Investment advisor</p>
                </div>
              </div>
              <button type="button" className="btn-secondary mt-4 w-full">
                Schedule consultation
              </button>
            </div>
          </motion.aside>
        </div>
      </div>
    </div>
  );
}

export default PropertyDetail;
