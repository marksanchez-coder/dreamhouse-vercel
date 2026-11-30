import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { useWallet } from '../../context/WalletContext';
import ConnectButton from '../../components/wallet/ConnectButton';

const owned = [
  {
    id: 1,
    title: 'Modern Villa with Pool',
    location: 'Beverly Hills, CA',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
    tokens: 180,
    funded: '89%',
  },
  {
    id: 2,
    title: 'Luxury Penthouse',
    location: 'Manhattan, NY',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    tokens: 95,
    funded: '95%',
  },
];

function MyProperties() {
  const { connected } = useWallet();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-label">Holdings</p>
          <h1 className="section-title mt-2 text-2xl sm:text-3xl">My properties</h1>
          <p className="mt-2 text-ink-400">
            Properties where you hold tokens (demo data until contracts are wired).
          </p>
        </div>
        <Link to="/properties" className="btn-ghost text-xs">
          Browse marketplace
        </Link>
      </div>

      {!connected ? (
        <div className="glass-strong px-6 py-16 text-center">
          <p className="font-display text-lg font-semibold text-white">Connect to see holdings</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-400">
            Your tokenized property positions will show here after wallet connect.
          </p>
          <ConnectButton variant="primary" label="Connect wallet" className="mt-6 inline-flex text-xs" />
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {owned.map((property, index) => (
            <motion.article
              key={property.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="glass group overflow-hidden"
            >
              <Link to={`/properties/${property.id}`} className="flex h-full flex-col">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 to-transparent" />
                  <span className="absolute bottom-3 left-3 text-xs font-semibold text-cyan">
                    {property.tokens} tokens
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs uppercase tracking-wider text-ink-500">{property.location}</p>
                  <h2 className="mt-1 font-display text-lg font-semibold text-white group-hover:text-cyan">
                    {property.title}
                  </h2>
                  <div className="mt-4">
                    <div className="mb-1.5 flex justify-between text-xs text-ink-500">
                      <span>Project funding</span>
                      <span>{property.funded}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-cta-gradient"
                        style={{ width: property.funded }}
                      />
                    </div>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-200 group-hover:text-cyan">
                    View details
                    <FiArrowRight />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyProperties;
