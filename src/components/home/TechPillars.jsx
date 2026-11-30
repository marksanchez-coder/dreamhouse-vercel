import { motion } from 'framer-motion';
import { FiBox, FiCpu, FiLink } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const pillars = [
  {
    id: '3d',
    icon: FiBox,
    tag: '3D',
    title: 'Immersive property tours',
    description:
      'Walk premium assets in the browser before you invest. Spatial context replaces flat photo galleries — so every $10 token feels like a place, not a spreadsheet row.',
    href: '/property-3d',
    cta: 'Launch 3D demo',
    accent: 'from-cyan/20 to-transparent',
  },
  {
    id: 'ai',
    icon: FiCpu,
    tag: 'AI',
    title: 'Valuation & portfolio intelligence',
    description:
      'Models score yield, liquidity risk, and comps in real time. The AI assistant surfaces high-conviction parcels and explains why — not just a score.',
    href: '/dashboard/insights',
    cta: 'See AI insights',
    accent: 'from-violet/25 to-transparent',
  },
  {
    id: 'web3',
    icon: FiLink,
    tag: 'Web3',
    title: 'Tokenized ownership on-chain',
    description:
      'Fractional NFT shares, transparent ledgers, and a secondary market for liquidity. Own from $10 with the security of blockchain settlement.',
    href: '/properties',
    cta: 'Browse tokens',
    accent: 'from-blue-500/20 to-transparent',
  },
];

function TechPillars() {
  return (
    <section id="technology" className="border-b border-white/5 py-20 sm:py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <p className="section-label">The stack</p>
          <h2 className="section-title mt-3">3D · AI · Web3 — one ownership layer</h2>
          <p className="mt-4 text-ink-400 leading-relaxed">
            DreamHouse is not another listing site. It is a new ownership experience: see the asset,
            understand the numbers, then hold a verifiable share on-chain.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {pillars.map((pillar, index) => (
            <motion.article
              key={pillar.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.55 }}
              whileHover={{ y: -6 }}
              className="glass group relative overflow-hidden p-6"
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${pillar.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
              />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan/15 text-cyan">
                    <pillar.icon size={20} />
                  </span>
                  <span className="font-display text-xs font-semibold tracking-[0.2em] text-cyan">
                    {pillar.tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-400">{pillar.description}</p>
                <Link
                  to={pillar.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan transition-colors hover:text-white"
                >
                  {pillar.cta}
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechPillars;
