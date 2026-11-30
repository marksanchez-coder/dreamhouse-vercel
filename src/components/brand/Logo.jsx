import { useId } from 'react';
import { Link } from 'react-router-dom';

/**
 * DreamHouse brand lockup — SVG (transparent, crisp at any size).
 * Icon: city towers + house roof; Wordmark: Dream (white) + House (cyan→violet).
 */
function BrandMark({ className = 'h-10 w-10' }) {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id={`${uid}-g`} x1="6" y1="8" x2="58" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00BFFF" />
          <stop offset="0.45" stopColor="#3B82F6" />
          <stop offset="1" stopColor="#A855F7" />
        </linearGradient>
        <filter id={`${uid}-glow`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g filter={`url(#${uid}-glow)`}>
        {/* Back towers */}
        <rect x="10" y="18" width="12" height="34" rx="1.5" fill={`url(#${uid}-g)`} opacity="0.85" />
        <rect x="26" y="10" width="14" height="42" rx="1.5" fill={`url(#${uid}-g)`} />
        <rect x="44" y="22" width="11" height="30" rx="1.5" fill={`url(#${uid}-g)`} opacity="0.9" />

        {/* Window slits on towers */}
        <rect x="13" y="24" width="2.2" height="2.2" rx="0.3" fill="#050810" opacity="0.55" />
        <rect x="17" y="24" width="2.2" height="2.2" rx="0.3" fill="#050810" opacity="0.55" />
        <rect x="13" y="30" width="2.2" height="2.2" rx="0.3" fill="#050810" opacity="0.55" />
        <rect x="17" y="30" width="2.2" height="2.2" rx="0.3" fill="#050810" opacity="0.55" />
        <rect x="30" y="16" width="2.4" height="2.4" rx="0.3" fill="#050810" opacity="0.5" />
        <rect x="34.5" y="16" width="2.4" height="2.4" rx="0.3" fill="#050810" opacity="0.5" />
        <rect x="30" y="22" width="2.4" height="2.4" rx="0.3" fill="#050810" opacity="0.5" />
        <rect x="34.5" y="22" width="2.4" height="2.4" rx="0.3" fill="#050810" opacity="0.5" />

        {/* House roof overlay */}
        <path
          d="M8 40 L32 22 L56 40 L56 44 L8 44 Z"
          fill={`url(#${uid}-g)`}
          stroke="#E0F7FF"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        {/* Chimney */}
        <rect x="44" y="26" width="4" height="8" rx="0.6" fill={`url(#${uid}-g)`} />
        {/* Four-pane window */}
        <rect x="26" y="34" width="12" height="10" rx="1" fill="#050810" opacity="0.65" />
        <path d="M32 34V44M26 39H38" stroke={`url(#${uid}-g)`} strokeWidth="1.4" />
      </g>
    </svg>
  );
}

function Wordmark({ className = '' }) {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      className={className}
      viewBox="0 0 320 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="DreamHouse"
    >
      <defs>
        <linearGradient id={`${uid}-text`} x1="120" y1="8" x2="300" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00BFFF" />
          <stop offset="0.5" stopColor="#6366F1" />
          <stop offset="1" stopColor="#C026D3" />
        </linearGradient>
      </defs>
      <text
        x="0"
        y="42"
        fontFamily="'Space Grotesk', 'DM Sans', system-ui, sans-serif"
        fontWeight="700"
        fontSize="42"
        letterSpacing="-1.2"
      >
        <tspan fill="#FFFFFF">Dream</tspan>
        <tspan fill={`url(#${uid}-text)`}>House</tspan>
      </text>
      {/* Roof accent over final e */}
      <path
        d="M292 8 L304 2 L316 8"
        stroke={`url(#${uid}-text)`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M312 4 V10" stroke={`url(#${uid}-text)`} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

const sizeMap = {
  sm: { mark: 'h-8 w-8', word: 'h-7 w-[140px]', gap: 'gap-2' },
  md: { mark: 'h-10 w-10', word: 'h-8 w-[168px]', gap: 'gap-2.5' },
  lg: {
    mark: 'h-14 w-14 sm:h-16 sm:w-16 md:h-[4.5rem] md:w-[4.5rem]',
    word: 'h-12 w-[240px] sm:h-14 sm:w-[280px] md:h-16 md:w-[320px]',
    gap: 'gap-3 sm:gap-4',
  },
};

function Logo({ to = '/', size = 'md', asLink = true }) {
  const s = sizeMap[size] || sizeMap.md;

  const content = (
    <span className={`inline-flex items-center ${s.gap}`}>
      <BrandMark className={`${s.mark} shrink-0 drop-shadow-[0_0_12px_rgba(0,191,255,0.45)]`} />
      <Wordmark className={`${s.word} shrink-0`} />
    </span>
  );

  if (!asLink) return content;

  return (
    <Link
      to={to}
      className="inline-flex items-center transition-transform duration-300 hover:scale-[1.02]"
      aria-label="DreamHouse home"
    >
      {content}
    </Link>
  );
}

function HouseMark({ className = 'h-9 w-9' }) {
  return <BrandMark className={className} />;
}

export { HouseMark, BrandMark, Wordmark, Logo };
export default Logo;
