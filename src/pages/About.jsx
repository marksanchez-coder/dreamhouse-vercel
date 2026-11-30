import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiArrowRight,
  FiBox,
  FiCpu,
  FiLink,
  FiLinkedin,
  FiTwitter,
  FiGithub,
  FiGlobe,
  FiUsers,
  FiHeart,
  FiZap,
  FiCoffee,
} from 'react-icons/fi';
import { FaDiscord } from 'react-icons/fa';

/** About-page imagery (remote — keeps local source light). */
const IMG = {
  heroCollab: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80',
  community: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=1400&q=80',
  build: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
  spotlight: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80',
  fallback: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80',
};

function handleImgError(e) {
  e.currentTarget.onerror = null;
  e.currentTarget.src = IMG.fallback;
}

const stats = [
  { value: '$247M+', label: 'Marketplace TVL (demo)' },
  { value: '1,248', label: 'Tokenized properties' },
  { value: '$10', label: 'Minimum investment' },
  { value: '45+', label: 'Markets envisioned' },
];

const principles = [
  {
    icon: FiBox,
    title: 'See before you own',
    description:
      'Immersive 3D tours turn abstract tokens into places you can evaluate — reducing information asymmetry for retail investors.',
  },
  {
    icon: FiCpu,
    title: 'Intelligence, not jargon',
    description:
      'AI valuations and portfolio recommendations translate market data into clear next steps for every investor profile.',
  },
  {
    icon: FiLink,
    title: 'Ownership you can verify',
    description:
      'Blockchain tokenization delivers transparency, liquidity via secondary markets, and settlement you can audit.',
  },
];

const milestones = [
  {
    year: 'Vision',
    title: 'The access problem',
    text: 'Premium real estate stayed locked behind capital walls, opaque brokers, and slow paperwork. We set out to open that market with technology people already trust: immersive media, AI, and on-chain rails.',
  },
  {
    year: 'Build',
    title: 'One ownership layer',
    text: 'DreamHouse united 3D property experiences, AI scoring, and NFT fractionalization so discovery, diligence, and ownership happen in a single product — not three disconnected tools.',
  },
  {
    year: 'Today',
    title: 'Marketplace MVP',
    text: 'Investors can browse tokenized listings from $10, tour assets in 3D, review AI insights, and connect wallets. Next: live settlement, secondary liquidity, and institutional-grade compliance rails.',
  },
];

const team = [
  {
    name: 'J. Everest Thomas',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    bio: 'Leads product vision and capital strategy. Obsessed with making institutional-quality real estate feel as approachable as a mobile wallet.',
    socials: { linkedin: '#', twitter: '#' },
  },
  {
    name: 'Randy Blakeslee',
    role: 'President & Co-Founder',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    bio: 'Bridges traditional property operations with digital ownership — acquisitions, asset management, and investor experience.',
    socials: { linkedin: '#', twitter: '#' },
  },
  {
    name: 'Roman Cole',
    role: 'Head of Platform',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
    bio: 'Owns marketplace architecture, 3D delivery, and the AI surfaces that turn raw comps into human-readable recommendations.',
    socials: { linkedin: '#', github: '#' },
  },
  {
    name: 'Robert Hill',
    role: 'Core Protocol Engineer',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    bio: 'Designs tokenization, royalty distribution, and wallet flows that keep ownership transparent and transferable.',
    socials: { github: '#', twitter: '#' },
  },
  {
    name: 'Mark Sanchez',
    role: 'Growth & Community',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    bio: 'Builds the DreamHouse community across Discord, X, and IRL meetups — education first, hype never.',
    socials: { twitter: '#', discord: '#' },
  },
];

const cultureValues = [
  {
    icon: FiUsers,
    title: 'Builders over titles',
    text: 'We ship in public, critique kindly, and celebrate the person who unblocked the team — not the loudest voice in the room.',
  },
  {
    icon: FiHeart,
    title: 'Investor empathy',
    text: 'Every feature asks: would a first-time $10 investor understand this? Clarity is a culture metric, not a marketing line.',
  },
  {
    icon: FiZap,
    title: 'Move with conviction',
    text: 'Bias to prototypes, 3D experiments, and on-chain dry runs. We learn faster when ideas leave the slide deck.',
  },
  {
    icon: FiCoffee,
    title: 'Sustainable pace',
    text: 'Deep work blocks, async updates, and real time off. Durable products come from teams that can think clearly.',
  },
];

const socialFeed = [
  {
    image: IMG.heroCollab,
    platform: 'Behind the scenes',
    caption: 'Sprint review — product, design, and protocol syncing on the next AI insight cards.',
    handle: '@dreamhouse',
  },
  {
    image: IMG.community,
    platform: 'Community night',
    caption: 'Founders & investors meetup — fractional ownership explained without the jargon.',
    handle: '@dreamhouse',
  },
  {
    image: IMG.build,
    platform: 'Build day',
    caption: 'Whiteboard chaos → shipping clarity. Mapping 3D tour flows to marketplace CTAs.',
    handle: '@dreamhouse_eng',
  },
  {
    image: IMG.spotlight,
    platform: 'Product spotlight',
    caption: 'Live walkthrough of a tokenized listing — from AI score to wallet connect in one session.',
    handle: '@dreamhouse',
  },
];

function SocialIcon({ type }) {
  if (type === 'linkedin') return <FiLinkedin size={16} />;
  if (type === 'twitter') return <FiTwitter size={16} />;
  if (type === 'github') return <FiGithub size={16} />;
  if (type === 'discord') return <FaDiscord size={16} />;
  return <FiGlobe size={16} />;
}

function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(0,229,255,0.12),transparent_50%),radial-gradient(ellipse_at_80%_60%,rgba(139,92,246,0.12),transparent_45%)]" />
        <div className="container relative grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="section-label">About DreamHouse</p>
            <h1 className="section-title mt-3">
              Democratizing premium real estate for the next generation of owners
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-300">
              DreamHouse is building the world’s most accessible marketplace for high-end property —
              combining <span className="text-cyan">3D visualization</span>,{' '}
              <span className="text-violet-glow">AI</span>, and{' '}
              <span className="text-cyan">Web3</span> so anyone can own a verified fractional share
              from just <strong className="text-white">$10</strong>.
            </p>
            <p className="mt-4 leading-relaxed text-ink-400">
              We exist for retail investors who were locked out of premium assets, and for
              institutions that want transparent, liquid exposure without legacy friction.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/properties" className="btn">
                Explore marketplace
                <FiArrowRight />
              </Link>
              <a
                href="https://discord.gg/DreamHouse"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <FaDiscord />
                Join community
              </a>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
          >
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <img
                src={IMG.heroCollab}
                alt="DreamHouse team collaborating"
                className="aspect-[16/11] w-full object-cover"
                onError={handleImgError}
              />
            </div>
            <div className="glass absolute -bottom-4 left-4 right-4 p-4 sm:left-auto sm:right-6 sm:w-64">
              <p className="text-[10px] uppercase tracking-wider text-cyan">Team culture</p>
              <p className="mt-1 text-sm font-medium text-white">
                Ship together. Learn in public. Own the outcome.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-white/5 bg-ink-900/40">
        <div className="container grid grid-cols-2 gap-0 md:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="border-b border-white/5 px-4 py-10 md:border-b-0 md:border-r md:border-white/5 md:px-6 md:last:border-r-0"
            >
              <p className="font-display text-2xl font-semibold text-cyan sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-ink-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Project story */}
      <section className="border-b border-white/5 py-20 sm:py-28">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <p className="section-label">The project</p>
            <h2 className="section-title mt-3">From locked markets to liquid ownership</h2>
            <p className="mt-4 leading-relaxed text-ink-400">
              Real estate is the world’s largest asset class — yet most people can only watch from
              the outside. DreamHouse collapses the distance between curiosity and ownership with a
              product that feels as modern as the capital markets it serves.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {milestones.map((item, index) => (
              <motion.article
                key={item.year}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6"
              >
                <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
                  {item.year}
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-400">{item.text}</p>
              </motion.article>
            ))}
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {principles.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan/15 text-cyan">
                  <item.icon size={20} />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="border-b border-white/5 py-20 sm:py-28">
        <div className="container">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="section-label">Team</p>
              <h2 className="section-title mt-3">The people building DreamHouse</h2>
              <p className="mt-4 text-ink-400">
                Operators, engineers, and community builders who believe premium property should be
                as liquid — and as understandable — as any digital asset.
              </p>
            </div>
            <p className="text-sm text-ink-500">Follow the journey on social →</p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {team.map((member, index) => (
              <motion.article
                key={member.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="glass group flex flex-col overflow-hidden"
              >
                <div className="aspect-[4/5] overflow-hidden bg-ink-900">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    onError={handleImgError}
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-base font-semibold text-white">{member.name}</h3>
                  <p className="mt-1 text-sm text-cyan">{member.role}</p>
                  <p className="mt-3 flex-1 text-xs leading-relaxed text-ink-400">{member.bio}</p>
                  <div className="mt-4 flex gap-2">
                    {Object.keys(member.socials).map((key) => (
                      <a
                        key={key}
                        href={member.socials[key]}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-ink-400 transition-colors hover:border-cyan/40 hover:text-cyan"
                        aria-label={`${member.name} on ${key}`}
                      >
                        <SocialIcon type={key} />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="border-b border-white/5 py-20 sm:py-28">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <p className="section-label">Culture</p>
            <h2 className="section-title mt-3">How we work together</h2>
            <p className="mt-4 leading-relaxed text-ink-400">
              DreamHouse culture is equal parts craft and curiosity. We prototype in the open,
              host community nights, and treat every investor — from $10 tickets to institutions —
              with the same respect for clarity.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cultureValues.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="glass p-5"
              >
                <value.icon className="text-cyan" size={20} />
                <h3 className="mt-4 font-display text-base font-semibold text-white">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-400">{value.text}</p>
              </motion.div>
            ))}
          </div>

          {/* Social-style mosaic */}
          <div className="mt-14">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="section-label">Social feed</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                  Life at DreamHouse
                </h3>
              </div>
              <div className="hidden gap-2 sm:flex">
                <a
                  href="https://twitter.com"
                  className="btn-secondary text-xs"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FiTwitter /> X
                </a>
                <a
                  href="https://linkedin.com"
                  className="btn-secondary text-xs"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FiLinkedin /> LinkedIn
                </a>
                <a
                  href="https://discord.gg/DreamHouse"
                  className="btn-secondary text-xs"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaDiscord /> Discord
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {socialFeed.map((post, index) => (
                <motion.article
                  key={post.caption}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="glass group overflow-hidden"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={post.image}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      onError={handleImgError}
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-cyan">
                        {post.platform}
                      </p>
                      <p className="text-[10px] text-ink-500">{post.handle}</p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink-300">{post.caption}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Wide culture banner */}
          <motion.div
            className="relative mt-10 overflow-hidden rounded-2xl border border-white/10"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <img
              src={IMG.community}
              alt="DreamHouse community gathering"
              className="aspect-[21/9] w-full object-cover"
              onError={handleImgError}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/70 to-transparent" />
            <div className="absolute inset-0 flex items-center p-6 sm:p-10">
              <div className="max-w-md">
                <p className="section-label">Open by design</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                  Community is part of the product
                </h3>
                <p className="mt-3 text-sm text-ink-300">
                  From Discord AMAs to rooftop investor nights, we learn with the people who use
                  DreamHouse — then ship what they need next.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24">
        <div className="container">
          <div className="glass-strong relative overflow-hidden px-8 py-12 sm:px-12">
            <p className="section-label">Next step</p>
            <h2 className="section-title mt-3 max-w-lg">Build the future of ownership with us</h2>
            <p className="mt-4 max-w-md text-ink-400">
              Explore the marketplace, tour a property in 3D, or join the community shaping what
              comes next.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/properties" className="btn">
                Browse properties
                <FiArrowRight />
              </Link>
              <Link to="/faq" className="btn-ghost">
                Read FAQ
              </Link>
              <a
                href="https://discord.gg/DreamHouse"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <FaDiscord />
                Discord
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
