import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheck } from 'react-icons/fi';

const signals = [
  { label: 'Rental demand score', value: '92 / 100', tone: 'text-success' },
  { label: 'Projected ROI', value: '18.7%', tone: 'text-success' },
  { label: 'Liquidity risk', value: 'Low', tone: 'text-cyan' },
  { label: 'Title verification', value: 'Chainlink OK', tone: 'text-success' },
];

function Insights() {
  return (
    <div className="space-y-6">
      <div>
        <p className="section-label">AI Insights</p>
        <h1 className="section-title mt-2 text-2xl sm:text-3xl">Investment analysis</h1>
        <p className="mt-2 max-w-2xl text-ink-400">
          Model summary for Aspen Ridge Parcel #74B — illustrative scaffold data.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong overflow-hidden lg:col-span-7"
        >
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80"
            alt=""
            className="aspect-[21/9] w-full object-cover"
          />
          <div className="p-6">
            <h2 className="font-display text-xl font-semibold text-white">
              Aspen Ridge Parcel #74B
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-400">
              The model flags this parcel for above-market appreciation and strong seasonal
              rental yield. Ownership is verified on-chain; comparable sales in the last 90 days
              support a $1.85M estimate with room for fractional entry from $10 tokens.
            </p>
            <ul className="mt-5 space-y-2">
              {[
                'On-chain title matched to survey report',
                'Under-supplied short-term rental inventory nearby',
                'Favorable zoning (R-1) with low HOA friction',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-ink-300">
                  <FiCheck className="mt-0.5 shrink-0 text-cyan" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/properties/1" className="btn mt-6 inline-flex text-xs">
              Open property
              <FiArrowRight />
            </Link>
          </div>
        </motion.section>

        <aside className="space-y-4 lg:col-span-5">
          {signals.map((signal, i) => (
            <motion.div
              key={signal.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
              className="glass flex items-center justify-between px-5 py-4"
            >
              <span className="text-sm text-ink-400">{signal.label}</span>
              <span className={`font-display text-sm font-semibold ${signal.tone}`}>
                {signal.value}
              </span>
            </motion.div>
          ))}
        </aside>
      </div>
    </div>
  );
}

export default Insights;
