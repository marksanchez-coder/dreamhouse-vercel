import { motion } from 'framer-motion';

const FACE_CLASS = [
  'hero-cuboid-face hero-cuboid-face--front',
  'hero-cuboid-face hero-cuboid-face--back',
  'hero-cuboid-face hero-cuboid-face--right',
  'hero-cuboid-face hero-cuboid-face--left',
  'hero-cuboid-face hero-cuboid-face--top',
  'hero-cuboid-face hero-cuboid-face--bottom',
];

const FALLBACK =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80';

const CUBE_FACES = [
  {
    src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80',
    label: 'Advisor',
  },
  {
    src: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
    label: 'Markets',
  },
  {
    src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
    label: 'Culture',
  },
  {
    src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    label: 'Estate',
  },
  {
    src: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80',
    label: 'Leadership',
  },
  {
    src: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
    label: 'News',
  },
];

function PresenterHero() {
  return (
    <div className="relative mx-auto flex w-full max-w-md items-center justify-center lg:max-w-lg">
      <motion.div
        className="pointer-events-none absolute -left-8 top-10 h-40 w-40 rounded-full bg-cyan/30 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute -right-6 bottom-16 h-48 w-48 rounded-full bg-violet/35 blur-3xl"
        animate={{ scale: [1.15, 1, 1.15], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="pointer-events-none absolute inset-[-4%] rounded-full border border-cyan/15"
        style={{ borderStyle: 'dashed' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 56, repeat: Infinity, ease: 'linear' }}
      />

      <motion.div
        className="relative flex aspect-square w-full max-w-[380px] items-center justify-center sm:max-w-[420px]"
        initial={{ opacity: 0, y: 24, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero-cuboid-stage hero-cuboid-stage--lg">
          <div className="hero-cuboid" aria-hidden="true">
            {CUBE_FACES.map((face, i) => (
              <div key={face.label} className={FACE_CLASS[i]}>
                <img
                  src={face.src}
                  alt=""
                  loading={i === 0 ? 'eager' : 'lazy'}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK;
                  }}
                />
                <div className="hero-cuboid-face__shade" />
                <span className="hero-cuboid-face__label">{face.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-2 sm:px-4">
          <motion.div
            className="glass-strong mx-auto max-w-[280px] p-3 sm:p-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.55 }}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan">
              Platform mosaic
            </p>
            <p className="mt-1 font-display text-sm font-semibold text-white sm:text-base">
              Team · Markets · Culture · Estate
            </p>
            <p className="mt-1 text-xs text-ink-400">
              Fractional NFT from $10 · Verified on-chain
            </p>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="glass absolute -left-2 top-[18%] z-20 px-3 py-2 sm:-left-6"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <p className="text-[9px] uppercase tracking-wider text-ink-500">AI score</p>
        <p className="font-display text-sm font-semibold text-violet-glow">94.2</p>
      </motion.div>

      <motion.div
        className="glass absolute -right-1 top-[42%] z-20 px-3 py-2 sm:-right-5"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      >
        <p className="text-[9px] uppercase tracking-wider text-ink-500">Projected ROI</p>
        <p className="font-display text-sm font-semibold text-success">+8.4%</p>
      </motion.div>

      <motion.div
        className="glass absolute bottom-[22%] -left-1 z-20 px-3 py-2 sm:-left-4"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
      >
        <p className="text-[9px] uppercase tracking-wider text-ink-500">Min ticket</p>
        <p className="font-display text-sm font-semibold text-cyan">$10</p>
      </motion.div>
    </div>
  );
}

export default PresenterHero;
