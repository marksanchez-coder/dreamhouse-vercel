import { Link } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

function IntroVideo() {
  return (
    <div className="min-h-screen bg-ink-950 text-ink-100">
      <div className="container py-10 sm:py-14">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-ink-400 transition-colors hover:text-cyan"
        >
          <FiArrowLeft />
          Back to home
        </Link>

        <div className="mt-8 max-w-3xl">
          <p className="section-label">Platform intro</p>
          <h1 className="section-title mt-3">DreamHouse in 90 seconds</h1>
          <p className="mt-4 text-ink-400">
            A short walkthrough of 3D tours, AI rankings, fractional NFT ownership from $10, and
            marketplace liquidity.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-glow-sm">
          <video
            className="aspect-video w-full bg-black"
            controls
            playsInline
            preload="metadata"
            poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1280&q=80"
          >
            <source src="/videos/dreamhouse-intro.mp4" type="video/mp4" />
            Your browser does not support embedded video.
          </video>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/properties" className="btn text-xs">
            Explore properties
            <FiArrowRight />
          </Link>
          <Link to="/about" className="btn-ghost text-xs">
            About DreamHouse
          </Link>
          <a
            href="/videos/dreamhouse-intro.mp4"
            download="dreamhouse-intro.mp4"
            className="btn-ghost text-xs"
          >
            Download MP4
          </a>
        </div>
      </div>
    </div>
  );
}

export default IntroVideo;
