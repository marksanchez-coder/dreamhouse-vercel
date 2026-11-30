import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiSearch,
  FiArrowRight,
  FiClock,
  FiZap,
  FiMail,
  FiTrendingUp,
  FiBookOpen,
} from 'react-icons/fi';
import { categories, posts, formatPostDate } from '../data/blogPosts';

function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featured = posts.find((p) => p.featured) || posts[0];

  const categoryCounts = useMemo(() => {
    const counts = { all: posts.length };
    categories.forEach((c) => {
      if (c.id === 'all') return;
      counts[c.id] = posts.filter((p) => p.category === c.id).length;
    });
    return counts;
  }, []);

  const trendingTags = useMemo(() => {
    const map = {};
    posts.forEach((p) => (p.tags || []).forEach((t) => {
      map[t] = (map[t] || 0) + 1;
    }));
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([tag]) => tag);
  }, []);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (post.tags || []).some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory =
        selectedCategory === 'all' || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const gridPosts =
    selectedCategory === 'all' && !searchTerm
      ? filteredPosts.filter((p) => !p.featured)
      : filteredPosts;

  const latestNews = [...posts]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div>
      {/* Immersive header with featured backdrop */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0">
          <img
            src={featured.image}
            alt=""
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950/80 via-ink-950/90 to-ink-950" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(0,229,255,0.15),transparent_50%)]" />
        </div>

        <div className="container relative py-16 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <p className="section-label">Insights & news</p>
            <h1 className="section-title mt-3">Latest from DreamHouse</h1>
            <p className="mt-4 text-ink-300">
              Product launches, market intelligence, AI explainers, and community notes — built for
              investors who want clarity, not noise.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-xs text-ink-500">
              <span className="inline-flex items-center gap-1.5">
                <FiBookOpen className="text-cyan" />
                {posts.length} articles
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiTrendingUp className="text-cyan" />
                Updated {formatPostDate(latestNews[0]?.date)}
              </span>
            </div>
          </motion.div>

          {/* Featured spotlight */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-ink-950/40 shadow-glow-sm backdrop-blur-sm"
          >
            <Link to={`/blog/${featured.slug}`} className="group grid lg:grid-cols-5">
              <div className="relative aspect-[16/10] lg:col-span-3 lg:aspect-auto lg:min-h-[360px]">
                <img
                  src={featured.image}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink-950/40" />
                <span className="absolute left-4 top-4 rounded-full border border-cyan/40 bg-ink-950/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-cyan backdrop-blur">
                  Featured story
                </span>
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-2 lg:p-10">
                <p className="section-label">
                  {categories.find((c) => c.id === featured.category)?.name}
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold leading-snug text-white transition-colors group-hover:text-cyan sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-400">
                  {featured.excerpt}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {(featured.tags || []).slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] text-ink-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-3 text-xs text-ink-500">
                  <span>{featured.author}</span>
                  <span>·</span>
                  <span>{formatPostDate(featured.date)}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <FiClock size={12} />
                    {featured.readTime}
                  </span>
                </div>
                <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan">
                  Read full story
                  <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </motion.article>
        </div>
      </section>

      {/* Body: filters + grid + sidebar */}
      <section className="container py-10 sm:py-14">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-500" />
            <input
              type="text"
              placeholder="Search by title, topic, or tag…"
              className="input pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-xl border px-3 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
                  selectedCategory === category.id
                    ? 'border-cyan bg-cyan-soft text-cyan shadow-glow-sm'
                    : 'border-white/10 text-ink-400 hover:border-cyan/40 hover:text-white'
                }`}
              >
                {category.name}
                <span className="ml-1.5 opacity-60">{categoryCounts[category.id] || 0}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-ink-500">
                {gridPosts.length} article{gridPosts.length !== 1 ? 's' : ''}
                {selectedCategory !== 'all' && (
                  <span>
                    {' '}
                    in{' '}
                    <span className="text-cyan">
                      {categories.find((c) => c.id === selectedCategory)?.name}
                    </span>
                  </span>
                )}
              </p>
              {(searchTerm || selectedCategory !== 'all') && (
                <button
                  type="button"
                  className="text-xs font-semibold text-ink-400 hover:text-cyan"
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                  }}
                >
                  Clear filters
                </button>
              )}
            </div>

            <AnimatePresence mode="wait">
              {gridPosts.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass px-6 py-16 text-center"
                >
                  <p className="font-display text-lg font-semibold text-white">
                    No matching articles
                  </p>
                  <p className="mt-2 text-sm text-ink-400">
                    Try another category or clear your search.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key={`${selectedCategory}-${searchTerm}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid gap-5 sm:grid-cols-2"
                >
                  {gridPosts.map((post, index) => (
                    <motion.article
                      key={post.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(index * 0.05, 0.3) }}
                      className="glass group flex flex-col overflow-hidden transition-shadow hover:shadow-glow-sm"
                    >
                      <Link to={`/blog/${post.slug}`} className="flex h-full flex-col">
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <img
                            src={post.image}
                            alt=""
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src =
                                'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=85';
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/20 to-transparent" />
                          <span className="absolute bottom-3 left-3 rounded-full border border-cyan/30 bg-ink-950/60 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan backdrop-blur">
                            {categories.find((c) => c.id === post.category)?.name}
                          </span>
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                          <p className="text-xs text-ink-500">{formatPostDate(post.date)}</p>
                          <h2 className="mt-2 font-display text-lg font-semibold leading-snug text-white transition-colors group-hover:text-cyan">
                            {post.title}
                          </h2>
                          <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-400 line-clamp-3">
                            {post.excerpt}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {(post.tags || []).slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-white/5 bg-white/[0.03] px-2 py-0.5 text-[10px] text-ink-500"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-ink-500">
                            <span className="truncate pr-2">
                              {post.author} · {post.readTime}
                            </span>
                            <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-ink-300 group-hover:text-cyan">
                              Read
                              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5 lg:col-span-4">
            <div className="glass overflow-hidden lg:sticky lg:top-24">
              <div className="flex items-center gap-2 border-b border-white/5 px-5 py-4">
                <FiZap className="text-cyan" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
                  Latest desk
                </p>
              </div>
              <ul className="divide-y divide-white/5">
                {latestNews.map((item, i) => (
                  <li key={item.id}>
                    <Link
                      to={`/blog/${item.slug}`}
                      className="flex gap-3 px-5 py-4 transition-colors hover:bg-white/5"
                    >
                      <span className="font-display text-sm font-semibold text-cyan/50">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>
                        <span className="block text-sm font-medium leading-snug text-ink-100">
                          {item.title}
                        </span>
                        <span className="mt-1 block text-xs text-ink-500">
                          {formatPostDate(item.date)} · {item.readTime}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass p-5">
              <p className="section-label">Trending topics</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {trendingTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSearchTerm(tag)}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-ink-300 transition-colors hover:border-cyan/40 hover:text-cyan"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="glass-strong relative overflow-hidden p-6">
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan/20 blur-3xl" />
              <FiMail className="relative text-cyan" size={22} />
              <h3 className="relative mt-4 font-display text-lg font-semibold text-white">
                Weekly ownership brief
              </h3>
              <p className="relative mt-2 text-sm text-ink-400">
                One email: launches, AI notes, and market signals. No spam.
              </p>
              {subscribed ? (
                <p className="relative mt-5 text-sm font-medium text-success">
                  You’re on the list — thanks for joining.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="relative mt-5 space-y-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    className="input"
                  />
                  <button type="submit" className="btn w-full text-xs">
                    Subscribe
                    <FiArrowRight />
                  </button>
                </form>
              )}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default Blog;
