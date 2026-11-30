import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiArrowRight, FiClock, FiShare2 } from 'react-icons/fi';
import { categories, getPostBySlug, formatPostDate, posts } from '../data/blogPosts';

function BlogPost() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);
  const categoryName =
    categories.find((c) => c.id === post.category)?.name || post.category;

  const related = posts
    .filter((p) => p.slug !== post.slug && (p.category === post.category || p.featured))
    .slice(0, 3);

  const share = () => {
    if (navigator.share) {
      navigator.share({ title: post.title, url: window.location.href }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div>
      <section className="relative min-h-[48vh] overflow-hidden border-b border-white/5">
        <img
          src={post.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/85 to-ink-950/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(0,229,255,0.12),transparent_45%)]" />
        <div className="relative container flex min-h-[48vh] flex-col justify-end pb-12 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm text-ink-300 transition-colors hover:text-cyan"
            >
              <FiArrowLeft />
              Back to news
            </Link>
            <p className="section-label mt-6">{categoryName}</p>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tightest text-white sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-300 sm:text-base">
              {post.excerpt}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-ink-400">
              <span>{post.author}</span>
              <span>·</span>
              <span>{formatPostDate(post.date)}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <FiClock size={14} />
                {post.readTime}
              </span>
              <button
                type="button"
                onClick={share}
                className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-ink-300 transition-colors hover:border-cyan/40 hover:text-cyan"
              >
                <FiShare2 size={14} />
                Share
              </button>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {(post.tags || []).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-ink-950/40 px-2.5 py-1 text-[10px] text-ink-400 backdrop-blur"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-8"
          >
            <div
              className="blog-prose"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-ink-400">
                Written by <span className="font-medium text-ink-200">{post.author}</span>
              </p>
              <Link to="/blog" className="btn-ghost text-xs">
                More articles
                <FiArrowRight />
              </Link>
            </div>
          </motion.article>

          <aside className="space-y-5 lg:col-span-4">
            <div className="glass p-6 lg:sticky lg:top-24">
              <p className="section-label">On this story</p>
              <ul className="mt-4 space-y-3 text-sm text-ink-400">
                <li className="flex justify-between gap-3">
                  <span>Category</span>
                  <span className="text-ink-200">{categoryName}</span>
                </li>
                <li className="flex justify-between gap-3">
                  <span>Published</span>
                  <span className="text-ink-200">{formatPostDate(post.date)}</span>
                </li>
                <li className="flex justify-between gap-3">
                  <span>Read time</span>
                  <span className="text-ink-200">{post.readTime}</span>
                </li>
              </ul>
              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {(post.tags || []).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-ink-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link to="/properties" className="btn mt-6 w-full text-xs">
                Explore listings
                <FiArrowRight />
              </Link>
            </div>

            {related.length > 0 && (
              <div className="glass overflow-hidden">
                <div className="border-b border-white/5 px-5 py-4">
                  <p className="section-label">Continue reading</p>
                </div>
                <ul className="divide-y divide-white/5">
                  {related.map((item) => (
                    <li key={item.id}>
                      <Link
                        to={`/blog/${item.slug}`}
                        className="group flex gap-3 p-4 transition-colors hover:bg-white/5"
                      >
                        <img
                          src={item.image}
                          alt=""
                          className="h-16 w-20 shrink-0 rounded-lg object-cover"
                          loading="lazy"
                        />
                        <span className="min-w-0">
                          <span className="block text-sm font-medium leading-snug text-ink-100 transition-colors group-hover:text-cyan">
                            {item.title}
                          </span>
                          <span className="mt-1 block text-xs text-ink-500">
                            {formatPostDate(item.date)}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}

export default BlogPost;
