import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { FiArrowRight, FiPieChart, FiCpu, FiBox, FiLock, FiTrendingUp } from 'react-icons/fi';
import Logo from '../components/brand/Logo';
import PresenterHero from '../components/home/PresenterHero';
import TechPillars from '../components/home/TechPillars';
import ConnectButton from '../components/wallet/ConnectButton';
import properties from '../data/properties';

const HERO_VIDEO =
  'https://videos.pexels.com/video-files/3773486/3773486-uhd_2560_1440_30fps.mp4';

const HERO_POSTER =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80';

const featuredProperties = properties.slice(0, 3).map((p) => ({
  id: p.id,
  title: p.title,
  price: p.price,
  location: p.location,
  image: p.image,
  roi: p.roi,
  funded: p.metrics.funded,
  minInvestment: p.metrics.minInvestment,
  status: p.status,
  aiScore: p.aiScore,
}));

const journey = [
  {
    step: '01',
    title: 'Explore in 3D',
    text: 'Tour tokenized homes with immersive visualization — context before capital.',
  },
  {
    step: '02',
    title: 'Ask the AI',
    text: 'Get valuation signals, risk flags, and portfolio fit in plain language.',
  },
  {
    step: '03',
    title: 'Own on-chain',
    text: 'Buy fractional NFT shares from $10. Yields settle to your wallet.',
  },
  {
    step: '04',
    title: 'Trade anytime',
    text: 'Exit on the secondary marketplace when you want liquidity.',
  },
];

const stats = [
  { label: 'Total value locked', value: '$247.6M', delta: '+12.4%' },
  { label: 'Tokenized properties', value: '1,248', delta: '+8.1%' },
  { label: 'Global investors', value: '8,931', delta: '+15.2%' },
  { label: 'Min. ticket', value: '$10', delta: 'NFT share' },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
};

function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const videoOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <div>
      {/* Full-bleed video hero */}
      <section
        ref={heroRef}
        className="relative min-h-[92vh] overflow-hidden border-b border-white/5"
      >
        <motion.div style={{ opacity: videoOpacity }} className="absolute inset-0">
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={HERO_POSTER}
          >
            <source src={HERO_VIDEO} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-ink-950/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/50" />
          <div className="pointer-events-none absolute inset-0 bg-hero-grid bg-grid opacity-20" />
        </motion.div>

        <motion.div
          style={{ y: contentY }}
          className="container relative grid min-h-[92vh] items-center gap-10 py-20 lg:grid-cols-2"
        >
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Logo size="lg" asLink={false} />
            </motion.div>

            <motion.div
              className="mt-6 flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {['3D Tours', 'AI Valuation', 'Web3 Ownership'].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-cyan backdrop-blur"
                >
                  {chip}
                </span>
              ))}
            </motion.div>

            <motion.h1
              className="mt-6 max-w-xl font-display text-3xl font-semibold tracking-tightest text-white sm:text-4xl md:text-5xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
            >
              Premium real estate, fractionalized from{' '}
              <span className="brand-house">$10</span>
            </motion.h1>

            <motion.p
              className="mt-5 max-w-lg text-base leading-relaxed text-ink-300 sm:text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
            >
              DreamHouse democratizes access to the world’s largest asset class — immersive 3D
              tours, AI-driven recommendations, and NFT ownership with transparency, liquidity,
              and sustainability built in.
            </motion.p>

            <motion.div
              className="mt-9 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
            >
              <Link to="/properties" className="btn">
                Explore properties
                <FiArrowRight />
              </Link>
              <Link to="/property-3d" className="btn-ghost">
                <FiBox />
                Enter 3D tour
              </Link>
              <ConnectButton goToDashboard variant="ghost" label="Connect wallet" />
            </motion.div>

            <motion.p
              className="mt-8 text-xs uppercase tracking-[0.22em] text-ink-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Retail & institutional · Secure · Sustainable
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mx-auto w-full max-w-md lg:max-w-none"
          >
            <PresenterHero />
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-500 sm:flex"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <span className="h-8 w-px bg-gradient-to-b from-cyan to-transparent" />
        </motion.div>
      </section>

      {/* Live stats marquee-style strip */}
      <section className="border-b border-white/5 bg-ink-900/50">
        <div className="container grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="glass px-5 py-4"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <p className="text-xs uppercase tracking-wider text-ink-500">{stat.label}</p>
              <div className="mt-1 flex items-baseline gap-2">
                <p className="font-display text-2xl font-semibold text-white">{stat.value}</p>
                <span className="text-xs font-medium text-success">{stat.delta}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Manifesto */}
      <section className="border-b border-white/5 py-20 sm:py-28">
        <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div {...fadeUp}>
            <p className="section-label">Manifesto</p>
            <h2 className="section-title mt-3">
              The world’s largest marketplace — finally open to everyone
            </h2>
          </motion.div>
          <motion.div
            {...fadeUp}
            className="space-y-4 text-ink-300 leading-relaxed"
          >
            <p>
              Traditional real estate locked premium assets behind capital walls, paperwork, and
              opaque intermediaries. DreamHouse collapses that distance.
            </p>
            <p>
              We bridge legacy property markets and next-generation digital ownership — creating a
              modern, secure, and engaging experience for both retail and institutional investors.
            </p>
            <p className="text-cyan">
              Transparency. Security. Sustainability. From the first 3D walkthrough to on-chain
              settlement.
            </p>
          </motion.div>
        </div>
      </section>

      <TechPillars />

      {/* Journey */}
      <section id="how-it-works" className="border-b border-white/5 py-20 sm:py-28">
        <div className="container">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="section-label">Journey</p>
            <h2 className="section-title mt-3">From curiosity to ownership in four moves</h2>
            <p className="mt-4 text-ink-400">
              No fund minimums. No waiting on a broker’s PDF. A clear path from discovery to
              yield.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {journey.map((item, index) => (
              <motion.div
                key={item.step}
                className="glass relative overflow-hidden p-6"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.span
                  className="font-display text-4xl font-bold text-cyan/20"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  {item.step}
                </motion.span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-400">{item.text}</p>
                {index < journey.length - 1 && (
                  <span className="pointer-events-none absolute right-3 top-1/2 hidden text-cyan/40 xl:block">
                    →
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why DreamHouse */}
      <section className="border-b border-white/5 py-20 sm:py-28">
        <div className="container">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="section-label">Why DreamHouse</p>
            <h2 className="section-title mt-3">Built for clarity and liquidity</h2>
          </motion.div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: FiPieChart,
                title: 'Fractional from $10',
                desc: 'Premium properties sliced into accessible NFT shares.',
              },
              {
                icon: FiCpu,
                title: 'AI co-pilot',
                desc: 'Valuations and portfolio suggestions you can actually read.',
              },
              {
                icon: FiLock,
                title: 'On-chain security',
                desc: 'Ownership and royalty flows recorded immutably.',
              },
              {
                icon: FiTrendingUp,
                title: 'Secondary market',
                desc: 'Trade tokens when you need liquidity — no 10-year lock-in required.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="glass p-5"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ scale: 1.02 }}
              >
                <item.icon className="text-cyan" size={22} />
                <h3 className="mt-4 font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-ink-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="border-b border-white/5 py-20 sm:py-28">
        <div className="container">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <motion.div {...fadeUp}>
              <p className="section-label">Marketplace</p>
              <h2 className="section-title mt-3">AI-ranked opportunities</h2>
              <p className="mt-3 max-w-md text-ink-400">
                Curated listings with live funding, target yields, and model confidence scores.
              </p>
            </motion.div>
            <Link
              to="/properties"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan hover:text-white"
            >
              View all
              <FiArrowRight />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {featuredProperties.map((property, index) => (
              <motion.article
                key={property.id}
                className="glass group overflow-hidden transition-shadow hover:shadow-glow-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/properties/${property.id}`} className="flex h-full flex-col">
                  <div className="relative aspect-[16/11] overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=85';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan/10 via-transparent to-violet/15 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute bottom-3 left-3 rounded-full border border-cyan/30 bg-ink-950/60 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan backdrop-blur">
                      {property.status}
                    </span>
                    <span className="absolute right-3 top-3 rounded-full border border-violet/40 bg-violet/20 px-2.5 py-0.5 text-[10px] font-semibold text-violet-glow backdrop-blur">
                      AI {property.aiScore}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs uppercase tracking-wider text-ink-500">{property.location}</p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white transition-colors group-hover:text-cyan">
                      {property.title}
                    </h3>
                    <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-ink-500">Price</p>
                        <p className="mt-1 text-sm font-semibold text-ink-100">
                          ${(property.price.usd / 1000).toFixed(0)}k
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-ink-500">ROI</p>
                        <p className="mt-1 text-sm font-semibold text-success">{property.roi}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-ink-500">Funded</p>
                        <p className="mt-1 text-sm font-semibold text-ink-100">{property.funded}</p>
                      </div>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-200 group-hover:text-cyan">
                      Invest from {property.minInvestment}
                      <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24">
        <div className="container">
          <motion.div
            className="glass-strong relative overflow-hidden px-8 py-14 sm:px-14"
            {...fadeUp}
          >
            <motion.div
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan/25 blur-3xl"
              animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 6, repeat: Infinity }}
            />
            <motion.div
              className="pointer-events-none absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-violet/30 blur-3xl"
              animate={{ scale: [1.1, 1, 1.1], opacity: [0.35, 0.6, 0.35] }}
              transition={{ duration: 7, repeat: Infinity }}
            />
            <p className="section-label relative">Get started</p>
            <h2 className="section-title relative mt-3 max-w-xl">
              Own a slice of premium real estate today
            </h2>
            <p className="relative mt-4 max-w-lg text-ink-400">
              Tour in 3D, review the AI brief, connect your wallet, and hold fractional NFT shares
              with institutional-grade rails — from $10.
            </p>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <Link to="/properties" className="btn">
                Explore properties
                <FiArrowRight />
              </Link>
              <Link to="/property-3d" className="btn-ghost">
                Try 3D tour
              </Link>
              <ConnectButton goToDashboard variant="ghost" label="Connect wallet" />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Home;
