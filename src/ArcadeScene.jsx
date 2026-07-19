export default function ArcadeScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="hh-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Drop shadow filter */}
          <filter id="arc-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.35"/>
          </filter>
          {/* Screen glow filter */}
          <filter id="arc-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          {/* Soft ambient filter */}
          <filter id="arc-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="arc-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="arc-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="arc-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Cabinet body gradients */}
          <linearGradient id="arc-cab-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a2a3a"/>
            <stop offset="100%" stopColor="#1a1a28"/>
          </linearGradient>
          <linearGradient id="arc-cab-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1e2e"/>
            <stop offset="100%" stopColor="#121220"/>
          </linearGradient>
          <linearGradient id="arc-cab-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a3a4e"/>
            <stop offset="100%" stopColor="#2a2a3a"/>
          </linearGradient>

          {/* Marquee gradient */}
          <linearGradient id="arc-marquee" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff4488"/>
            <stop offset="30%" stopColor="#aa22ff"/>
            <stop offset="70%" stopColor="#4444ff"/>
            <stop offset="100%" stopColor="#22ccff"/>
          </linearGradient>

          {/* Screen background */}
          <linearGradient id="arc-screen-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0a0a14"/>
            <stop offset="100%" stopColor="#000008"/>
          </linearGradient>

          {/* Control panel gradient */}
          <linearGradient id="arc-panel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#333348"/>
            <stop offset="100%" stopColor="#222238"/>
          </linearGradient>

          {/* Coin slot area */}
          <linearGradient id="arc-coin-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#222236"/>
            <stop offset="100%" stopColor="#18182a"/>
          </linearGradient>

          {/* Kid blue shirt */}
          <linearGradient id="arc-shirt-blue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5588dd"/>
            <stop offset="100%" stopColor="#3366bb"/>
          </linearGradient>

          {/* Kid red shirt */}
          <linearGradient id="arc-shirt-red" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dd4444"/>
            <stop offset="100%" stopColor="#bb2222"/>
          </linearGradient>

          {/* Skin tone */}
          <linearGradient id="arc-skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5c8a0"/>
            <stop offset="100%" stopColor="#e0a878"/>
          </linearGradient>

          {/* Hair dark */}
          <radialGradient id="arc-hair-dark" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#4a3520"/>
            <stop offset="100%" stopColor="#2a1a10"/>
          </radialGradient>

          {/* Hair light */}
          <radialGradient id="arc-hair-light" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#e8c060"/>
            <stop offset="100%" stopColor="#b89030"/>
          </radialGradient>

          {/* Pants */}
          <linearGradient id="arc-pants-blue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a4a6a"/>
            <stop offset="100%" stopColor="#2a3550"/>
          </linearGradient>
          <linearGradient id="arc-pants-khaki" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8a7a58"/>
            <stop offset="100%" stopColor="#6a5a40"/>
          </linearGradient>

          {/* Shoes */}
          <linearGradient id="arc-shoes" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#444"/>
            <stop offset="100%" stopColor="#222"/>
          </linearGradient>
        </defs>

        {/* Platform - isometric diamond */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#arc-grass-top)" filter="url(#arc-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#arc-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#arc-grass-right)"/>

        {/* === ARCADE CABINET === */}
        <g filter="url(#arc-shadow)">
          {/* Cabinet body - front face */}
          <path d="M35,26 L35,62 L53,62 L53,26 Q53,25 52,25 L36,25 Q35,25 35,26 Z" fill="url(#arc-cab-front)"/>

          {/* Cabinet body - right side (isometric perspective) */}
          <polygon points="53,25 53,62 60,58 60,22" fill="url(#arc-cab-side)"/>

          {/* Cabinet top face */}
          <polygon points="35,25 53,25 60,22 42,22" fill="url(#arc-cab-top)"/>

          {/* Marquee - the illuminated sign at top */}
          <rect x="36" y="26" width="16" height="5" rx="0.5" fill="url(#arc-marquee)" opacity="0.9"/>
          {/* Marquee side */}
          <polygon points="52,26 52,31 59,28 59,23.5" fill="#3322aa" opacity="0.7"/>
          {/* Marquee text */}
          <text x="44" y="30" textAnchor="middle" fontSize="2.3" fontFamily="monospace" fontWeight="bold" fill="#fff" opacity="0.95">ASTEROIDS</text>

          {/* Screen bezel */}
          <rect x="36.5" y="32.5" width="15" height="13" rx="0.6" fill="#111118"/>
          {/* Screen bezel side */}
          <polygon points="51.5,32.5 51.5,45.5 58,42.5 58,30" fill="#0a0a12"/>

          {/* Screen - angled slightly with game content */}
          <g filter="url(#arc-glow)">
            <rect x="37.5" y="33.5" width="13" height="11" rx="0.4" fill="url(#arc-screen-bg)"/>

            {/* Asteroids game content */}
            <g className="arc-screen-flash">
              {/* Asteroid 1 - large wireframe */}
              <polygon points="40,36 41.5,34.5 43.5,35 44,36.5 43,38 41,38.5 39.5,37.5" fill="none" stroke="#ffffff" strokeWidth="0.3" opacity="0.9"/>
              {/* Asteroid 2 - medium */}
              <polygon points="46,37 47,36 48.5,36.5 48.8,38 47.5,39 46.2,38.5" fill="none" stroke="#ffffff" strokeWidth="0.3" opacity="0.85"/>
              {/* Asteroid 3 - small */}
              <polygon points="42,40 42.8,39.5 43.5,40 43.2,41 42.3,41" fill="none" stroke="#ffffff" strokeWidth="0.3" opacity="0.8"/>
              {/* Asteroid 4 - tiny */}
              <polygon points="48,41 48.6,40.6 49.2,41.2 48.7,41.8 48.1,41.5" fill="none" stroke="#ffffff" strokeWidth="0.25" opacity="0.7"/>
              {/* Asteroid 5 */}
              <polygon points="38.5,40 39.3,39.3 40.2,39.8 40,41 39,41.5" fill="none" stroke="#ffffff" strokeWidth="0.25" opacity="0.75"/>

              {/* Ship - triangular */}
              <polygon points="44,42.5 43.3,43.8 44.7,43.8" fill="none" stroke="#ffffff" strokeWidth="0.35"/>
              {/* Ship thrust */}
              <line x1="44" y1="43.8" x2="44" y2="44.2" stroke="#ffaa33" strokeWidth="0.2" opacity="0.7"/>

              {/* Bullets */}
              <circle cx="44" cy="41.5" r="0.2" fill="#ffffff"/>
              <circle cx="44.1" cy="40.2" r="0.15" fill="#ffffff" opacity="0.8"/>
              <circle cx="44.05" cy="38.8" r="0.15" fill="#ffffff" opacity="0.6"/>

              {/* Score text */}
              <text x="38.2" y="34.8" fontSize="1" fontFamily="monospace" fill="#ffffff" opacity="0.8">2450</text>
            </g>
          </g>

          {/* Screen side glow reflection */}
          <polygon points="50.5,33.5 50.5,44.5 57,41.5 57,31" fill="#1a1a3a" opacity="0.4"/>

          {/* Control panel - angled surface below screen */}
          <path d="M36.5,46 L36.5,50 L51.5,50 L51.5,46 Z" fill="url(#arc-panel)"/>
          {/* Control panel side */}
          <polygon points="51.5,46 51.5,50 58,47 58,43.5" fill="#1a1a2e"/>

          {/* Joystick */}
          <circle cx="40" cy="47.5" r="1.2" fill="#222"/>
          <rect x="39.6" y="45.8" width="0.8" height="2" rx="0.3" fill="#111"/>
          <circle cx="40" cy="45.8" r="0.6" fill="#ff2200"/>

          {/* Buttons */}
          <circle cx="44" cy="47.8" r="0.9" fill="#ff3333"/>
          <circle cx="46" cy="47.5" r="0.9" fill="#3388ff"/>
          <circle cx="48" cy="47.8" r="0.9" fill="#33cc33"/>

          {/* Coin door area */}
          <rect x="37" y="51" width="14" height="10" rx="0.3" fill="url(#arc-coin-area)"/>
          {/* Coin door side */}
          <polygon points="51,51 51,61 58,57.5 58,48" fill="#101020"/>

          {/* Coin slot */}
          <rect x="42" y="54" width="4" height="2.5" rx="0.4" fill="#333340" stroke="#555568" strokeWidth="0.3"/>
          <rect x="43.2" y="55" width="1.6" height="0.5" rx="0.2" fill="#111"/>

          {/* Cabinet trim lines */}
          <line x1="36" y1="31" x2="52" y2="31" stroke="#444460" strokeWidth="0.3"/>
          <line x1="36" y1="46" x2="52" y2="46" stroke="#444460" strokeWidth="0.3"/>
          <line x1="36" y1="51" x2="52" y2="51" stroke="#444460" strokeWidth="0.3"/>

          {/* T-molding edge highlight */}
          <line x1="35" y1="26" x2="35" y2="62" stroke="#555570" strokeWidth="0.3" opacity="0.5"/>
          <line x1="53" y1="25" x2="53" y2="62" stroke="#333348" strokeWidth="0.3" opacity="0.5"/>

          {/* Base / feet */}
          <rect x="36" y="61" width="16" height="1.5" rx="0.3" fill="#1a1a1a"/>
          <polygon points="52,61 52,62.5 59,59 59,57.5" fill="#111"/>
        </g>

        {/* === KID LEFT (blue shirt) === */}
        <g className="arc-kid-l" filter="url(#arc-shadow)">
          {/* Shadow on ground */}
          <ellipse cx="28" cy="61.5" rx="3.5" ry="1.2" fill="rgba(0,0,0,0.15)"/>

          {/* Left leg */}
          <path d="M26.5,58 L26.5,60.5" stroke="url(#arc-pants-blue)" strokeWidth="2" strokeLinecap="round"/>
          {/* Right leg */}
          <path d="M29,58 L29,60.5" stroke="url(#arc-pants-blue)" strokeWidth="2" strokeLinecap="round"/>

          {/* Shoes */}
          <ellipse cx="26.5" cy="61" rx="1.3" ry="0.7" fill="url(#arc-shoes)"/>
          <ellipse cx="29" cy="61" rx="1.3" ry="0.7" fill="url(#arc-shoes)"/>

          {/* Body / torso */}
          <ellipse cx="27.8" cy="54.5" rx="3.2" ry="4" fill="url(#arc-shirt-blue)"/>

          {/* Arms - reaching toward cabinet */}
          <path d="M25,53 Q24,54.5 24.5,56 Q25,57 26,56.5" stroke="url(#arc-skin)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          <path d="M30.5,53 Q32,54 33,54.5 Q34,55 35,54.5" stroke="url(#arc-skin)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          {/* Hands */}
          <circle cx="26" cy="56.3" r="0.8" fill="url(#arc-skin)"/>
          <circle cx="35" cy="54.5" r="0.8" fill="url(#arc-skin)"/>

          {/* Neck */}
          <rect x="27" y="50" width="1.6" height="1.2" rx="0.5" fill="url(#arc-skin)"/>

          {/* Head */}
          <ellipse cx="27.8" cy="48" rx="2.8" ry="2.8" fill="url(#arc-skin)"/>

          {/* Hair */}
          <path d="M25.2,47.5 Q25,45.5 27,45 Q29,44.5 30.5,45.5 Q31,46.5 30.6,47.5" fill="url(#arc-hair-dark)"/>
          {/* Hair fringe */}
          <path d="M25.8,47 Q26.5,46.3 27.5,46 Q28.5,45.8 29.5,46.3" fill="url(#arc-hair-dark)"/>

          {/* Eyes - looking at screen */}
          <ellipse cx="27" cy="48.3" rx="0.5" ry="0.6" fill="#fff"/>
          <ellipse cx="29" cy="48.3" rx="0.5" ry="0.6" fill="#fff"/>
          <circle cx="27.2" cy="48.4" r="0.3" fill="#2a2a2a"/>
          <circle cx="29.2" cy="48.4" r="0.3" fill="#2a2a2a"/>

          {/* Mouth - excited */}
          <path d="M27,49.5 Q28,50.1 29,49.5" stroke="#aa6644" strokeWidth="0.3" fill="none"/>

          {/* Ear */}
          <ellipse cx="25.2" cy="48.3" rx="0.5" ry="0.7" fill="#e8b888"/>
        </g>

        {/* === KID RIGHT (red shirt) === */}
        <g className="arc-kid-r" filter="url(#arc-shadow)">
          {/* Shadow on ground */}
          <ellipse cx="65" cy="60" rx="3.5" ry="1.2" fill="rgba(0,0,0,0.15)"/>

          {/* Left leg */}
          <path d="M63.5,56.5 L63.5,59" stroke="url(#arc-pants-khaki)" strokeWidth="2" strokeLinecap="round"/>
          {/* Right leg */}
          <path d="M66,56.5 L66,59" stroke="url(#arc-pants-khaki)" strokeWidth="2" strokeLinecap="round"/>

          {/* Shoes */}
          <ellipse cx="63.5" cy="59.5" rx="1.3" ry="0.7" fill="url(#arc-shoes)"/>
          <ellipse cx="66" cy="59.5" rx="1.3" ry="0.7" fill="url(#arc-shoes)"/>

          {/* Body / torso */}
          <ellipse cx="64.8" cy="53" rx="3.2" ry="4" fill="url(#arc-shirt-red)"/>

          {/* Arms - one reaching toward cabinet, one on side */}
          <path d="M62,51.5 Q60.5,52.5 60,53.5 Q59.5,54.5 60,55" stroke="url(#arc-skin)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          <path d="M67.5,51.5 Q69,52 69.5,53" stroke="url(#arc-skin)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          {/* Hands */}
          <circle cx="60" cy="55" r="0.8" fill="url(#arc-skin)"/>
          <circle cx="69.5" cy="53" r="0.8" fill="url(#arc-skin)"/>

          {/* Neck */}
          <rect x="64" y="48.5" width="1.6" height="1.2" rx="0.5" fill="url(#arc-skin)"/>

          {/* Head */}
          <ellipse cx="64.8" cy="46.5" rx="2.8" ry="2.8" fill="url(#arc-skin)"/>

          {/* Hair - lighter/blonde */}
          <path d="M62.2,46 Q62,44 64,43.5 Q66,43 67.5,44 Q68,45 67.6,46" fill="url(#arc-hair-light)"/>
          <path d="M62.8,45.5 Q63.5,44.8 64.5,44.5 Q65.5,44.3 66.5,44.8" fill="url(#arc-hair-light)"/>
          {/* Spiky fringe */}
          <path d="M63,45 L63.5,43.8 L64.2,45 L65,43.5 L65.8,45 L66.5,44 L67,45.2" fill="url(#arc-hair-light)"/>

          {/* Eyes - looking at screen */}
          <ellipse cx="64" cy="46.8" rx="0.5" ry="0.6" fill="#fff"/>
          <ellipse cx="66" cy="46.8" rx="0.5" ry="0.6" fill="#fff"/>
          <circle cx="63.8" cy="46.9" r="0.3" fill="#2a2a2a"/>
          <circle cx="65.8" cy="46.9" r="0.3" fill="#2a2a2a"/>

          {/* Mouth - open / excited */}
          <ellipse cx="65" cy="48" rx="0.8" ry="0.5" fill="#993333"/>
          <path d="M64.4,48 Q65,48.3 65.6,48" stroke="#ffccaa" strokeWidth="0.2" fill="none"/>

          {/* Ear */}
          <ellipse cx="67.5" cy="46.8" rx="0.5" ry="0.7" fill="#e8b888"/>
        </g>

        {/* Floor glow from screen */}
        <ellipse cx="44" cy="65" rx="10" ry="3" fill="#3344aa" opacity="0.06" filter="url(#arc-soft)"/>
      </svg>
    </div>
  )
}
