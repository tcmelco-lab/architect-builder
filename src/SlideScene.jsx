// SlideScene.jsx - Water Slide isometric 3D claymation scene
// Animatable CSS classes:
//   .s-water-flow    - water flowing animation along the slide
//   .s-splash1       - splash droplet bounce animation
//   .s-splash2       - splash droplet bounce animation (offset)
//   .s-splash3       - splash droplet bounce animation (offset)
//   .s-kid-1         - red shirt kid slides down (offset-path along slide curve)
//   .s-kid-2         - green shirt kid slides down (offset-path, delayed 3s)
//   .s-wave          - pool water wave animation

export default function SlideScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="hh-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="sl-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="sl-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="sl-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="sl-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="sl-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="sl-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Slide tube gradient - yellow */}
          <linearGradient id="sl-tube-yellow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffe04a"/>
            <stop offset="40%" stopColor="#ffd020"/>
            <stop offset="100%" stopColor="#e6b800"/>
          </linearGradient>
          <linearGradient id="sl-tube-yellow-dark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d4a000"/>
            <stop offset="100%" stopColor="#b88a00"/>
          </linearGradient>

          {/* Slide tube gradient - blue */}
          <linearGradient id="sl-tube-blue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4dc9f6"/>
            <stop offset="40%" stopColor="#30b0e8"/>
            <stop offset="100%" stopColor="#1a90cc"/>
          </linearGradient>
          <linearGradient id="sl-tube-blue-dark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1580b8"/>
            <stop offset="100%" stopColor="#0e6090"/>
          </linearGradient>

          {/* Support beam gradient */}
          <linearGradient id="sl-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c0c0c8"/>
            <stop offset="50%" stopColor="#a0a0a8"/>
            <stop offset="100%" stopColor="#808088"/>
          </linearGradient>

          {/* Water gradient */}
          <linearGradient id="sl-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7fdbff"/>
            <stop offset="50%" stopColor="#40c4f0"/>
            <stop offset="100%" stopColor="#2eaadd"/>
          </linearGradient>

          {/* Pool gradient */}
          <radialGradient id="sl-pool" cx="0.4" cy="0.4">
            <stop offset="0%" stopColor="#7fe8ff"/>
            <stop offset="40%" stopColor="#4dc9f6"/>
            <stop offset="100%" stopColor="#1a90cc"/>
          </radialGradient>
          <linearGradient id="sl-pool-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1580b8"/>
            <stop offset="100%" stopColor="#0e5580"/>
          </linearGradient>

          {/* Pool rim */}
          <linearGradient id="sl-rim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8e8f0"/>
            <stop offset="100%" stopColor="#b0b0c0"/>
          </linearGradient>

          {/* Kid body gradient */}
          <linearGradient id="sl-kid-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff6b6b"/>
            <stop offset="100%" stopColor="#ee4444"/>
          </linearGradient>
          <radialGradient id="sl-kid-head" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#ffdab9"/>
            <stop offset="100%" stopColor="#f0b890"/>
          </radialGradient>

          {/* Ladder gradient */}
          <linearGradient id="sl-ladder" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d0d0d8"/>
            <stop offset="100%" stopColor="#909098"/>
          </linearGradient>

          {/* Top platform gradient */}
          <linearGradient id="sl-platform-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4dc9f6"/>
            <stop offset="100%" stopColor="#2090cc"/>
          </linearGradient>
        </defs>

        {/* === ISOMETRIC PLATFORM === */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#sl-grass-top)" filter="url(#sl-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#sl-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#sl-grass-right)"/>

        {/* === SPLASH POOL === */}
        {/* Pool rim - isometric ellipse shape */}
        <ellipse cx="58" cy="62" rx="14" ry="5.5" fill="url(#sl-rim)" filter="url(#sl-shadow)"/>
        {/* Pool water surface */}
        <ellipse cx="58" cy="62" rx="12.5" ry="4.5" fill="url(#sl-pool)"/>
        {/* Pool front wall */}
        <path d="M45.5,62 Q58,67.5 70.5,62 L70.5,64.5 Q58,69.5 45.5,64.5 Z" fill="url(#sl-pool-side)"/>
        {/* Pool rim front edge */}
        <path d="M44,62 Q58,68 72,62 L72,63.2 Q58,69 44,63.2 Z" fill="url(#sl-rim)" opacity="0.7"/>
        {/* Water ripples */}
        <ellipse cx="56" cy="61.5" rx="4" ry="1.5" fill="none" stroke="#fff" strokeWidth="0.3" opacity="0.5" className="s-wave"/>
        <ellipse cx="60" cy="62.5" rx="3" ry="1.2" fill="none" stroke="#fff" strokeWidth="0.25" opacity="0.4"/>

        {/* === SUPPORT BEAMS === */}
        {/* Left back beam */}
        <rect x="28" y="22" width="2" height="42" rx="0.5" fill="url(#sl-beam)" filter="url(#sl-shadow)"/>
        {/* Right back beam */}
        <rect x="38" y="22" width="2" height="40" rx="0.5" fill="url(#sl-beam)" filter="url(#sl-shadow)"/>
        {/* Cross braces */}
        <line x1="29" y1="35" x2="39" y2="33" stroke="#909098" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="29" y1="45" x2="39" y2="43" stroke="#909098" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="29" y1="55" x2="39" y2="53" stroke="#909098" strokeWidth="0.8" strokeLinecap="round"/>
        {/* Diagonal brace */}
        <line x1="29" y1="28" x2="39" y2="48" stroke="#a0a0a8" strokeWidth="0.6" strokeLinecap="round" opacity="0.6"/>
        <line x1="39" y1="28" x2="29" y2="48" stroke="#a0a0a8" strokeWidth="0.6" strokeLinecap="round" opacity="0.6"/>

        {/* Front support beam */}
        <rect x="33" y="30" width="1.8" height="34" rx="0.4" fill="url(#sl-beam)" opacity="0.7"/>

        {/* === TOP PLATFORM === */}
        <polygon points="26,20 42,16 42,22 26,26" fill="url(#sl-platform-top)" filter="url(#sl-shadow)"/>
        <polygon points="26,26 42,22 42,23.5 26,27.5" fill="#1870a8"/>
        {/* Platform railing */}
        <line x1="26" y1="15" x2="26" y2="26" stroke="#d0d0d8" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="42" y1="11" x2="42" y2="22" stroke="#d0d0d8" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="26" y1="15" x2="42" y2="11" stroke="#d0d0d8" strokeWidth="0.7" strokeLinecap="round"/>
        <line x1="26" y1="18" x2="42" y2="14" stroke="#d0d0d8" strokeWidth="0.5" strokeLinecap="round"/>

        {/* === LADDER (left side) === */}
        {/* Left rail */}
        <line x1="21" y1="20" x2="21" y2="60" stroke="#b0b0b8" strokeWidth="1" strokeLinecap="round"/>
        {/* Right rail */}
        <line x1="25" y1="19" x2="25" y2="58" stroke="#b0b0b8" strokeWidth="1" strokeLinecap="round"/>
        {/* Rungs */}
        <line x1="21" y1="25" x2="25" y2="24.5" stroke="url(#sl-ladder)" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="21" y1="30" x2="25" y2="29.5" stroke="url(#sl-ladder)" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="21" y1="35" x2="25" y2="34.5" stroke="url(#sl-ladder)" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="21" y1="40" x2="25" y2="39.5" stroke="url(#sl-ladder)" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="21" y1="45" x2="25" y2="44.5" stroke="url(#sl-ladder)" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="21" y1="50" x2="25" y2="49.5" stroke="url(#sl-ladder)" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="21" y1="55" x2="25" y2="54.5" stroke="url(#sl-ladder)" strokeWidth="0.8" strokeLinecap="round"/>

        {/* === SPIRALING WATER SLIDE TUBE === */}
        {/* The slide spirals down from the top platform to the pool */}
        {/* Section 1 - Yellow tube leaving top platform, curving right */}
        <path d="M40,20 C48,18 56,22 54,28" stroke="url(#sl-tube-yellow)" strokeWidth="4.5" strokeLinecap="round" fill="none" filter="url(#sl-shadow)"/>
        <path d="M40,20 C48,18 56,22 54,28" stroke="url(#sl-tube-yellow-dark)" strokeWidth="4.5" strokeLinecap="round" fill="none" strokeDasharray="0.5 5" opacity="0.3"/>

        {/* Section 2 - Blue tube curving left */}
        <path d="M54,28 C52,34 42,36 38,38" stroke="url(#sl-tube-blue)" strokeWidth="4.5" strokeLinecap="round" fill="none" filter="url(#sl-shadow)"/>
        <path d="M54,28 C52,34 42,36 38,38" stroke="url(#sl-tube-blue-dark)" strokeWidth="4.5" strokeLinecap="round" fill="none" strokeDasharray="0.5 5" opacity="0.3"/>

        {/* Section 3 - Yellow tube curving right again */}
        <path d="M38,38 C34,40 40,46 50,46" stroke="url(#sl-tube-yellow)" strokeWidth="4.5" strokeLinecap="round" fill="none" filter="url(#sl-shadow)"/>
        <path d="M38,38 C34,40 40,46 50,46" stroke="url(#sl-tube-yellow-dark)" strokeWidth="4.5" strokeLinecap="round" fill="none" strokeDasharray="0.5 5" opacity="0.3"/>

        {/* Section 4 - Blue tube final descent into pool */}
        <path d="M50,46 C56,46 62,50 60,57" stroke="url(#sl-tube-blue)" strokeWidth="4.5" strokeLinecap="round" fill="none" filter="url(#sl-shadow)"/>
        <path d="M50,46 C56,46 62,50 60,57" stroke="url(#sl-tube-blue-dark)" strokeWidth="4.5" strokeLinecap="round" fill="none" strokeDasharray="0.5 5" opacity="0.3"/>

        {/* Water flowing on the slide surface */}
        <path d="M40,20 C48,18 56,22 54,28 C52,34 42,36 38,38 C34,40 40,46 50,46 C56,46 62,50 60,57" stroke="#7fdbff" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5" className="s-water-flow"/>
        <path d="M40,20 C48,18 56,22 54,28 C52,34 42,36 38,38 C34,40 40,46 50,46 C56,46 62,50 60,57" stroke="#ffffff" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.3" strokeDasharray="2 4" className="s-water-flow"/>

        {/* Tube edge highlights */}
        <path d="M40,19 C48,17 56,21 54,27" stroke="#fff" strokeWidth="0.5" strokeLinecap="round" fill="none" opacity="0.4"/>
        <path d="M54,27 C52,33 42,35 38,37" stroke="#fff" strokeWidth="0.5" strokeLinecap="round" fill="none" opacity="0.35"/>
        <path d="M38,37 C34,39 40,45 50,45" stroke="#fff" strokeWidth="0.5" strokeLinecap="round" fill="none" opacity="0.3"/>

        {/* === KIDS SLIDING DOWN — follow the slide path === */}
        {/* Invisible path for motion reference */}
        <path id="sl-slide-path" d="M40,20 C48,18 56,22 54,28 C52,34 42,36 38,38 C34,40 40,46 50,46 C56,46 62,50 60,57" fill="none" stroke="none"/>

        {/* Kid 1 — Red shirt (slides first) */}
        <g className="s-kid-1" filter="url(#sl-shadow)">
          <ellipse rx="2.2" ry="1.8" fill="url(#sl-kid-body)"/>
          <circle r="2" cy="-2.5" fill="url(#sl-kid-head)"/>
          <ellipse cy="-3.5" rx="1.8" ry="1" fill="#5a3020"/>
          <circle cx="-0.7" cy="-2.5" r="0.35" fill="#222"/>
          <circle cx="0.7" cy="-2.5" r="0.35" fill="#222"/>
          <ellipse cy="-1.3" rx="0.6" ry="0.4" fill="#cc3333"/>
          <path d="M-1.5,0 Q-2.5,-1.5 -3,-2.5" stroke="#f0b890" strokeWidth="1" strokeLinecap="round" fill="none"/>
          <path d="M1.5,0 Q2.5,-1.5 3,-2.5" stroke="#f0b890" strokeWidth="1" strokeLinecap="round" fill="none"/>
        </g>

        {/* Kid 2 — Green shirt (slides second) */}
        <g className="s-kid-2" filter="url(#sl-shadow)">
          <ellipse rx="2.2" ry="1.8" fill="#44bb55"/>
          <circle r="2" cy="-2.5" fill="url(#sl-kid-head)"/>
          <ellipse cy="-3.5" rx="1.8" ry="1" fill="#ffaa00"/>
          <circle cx="-0.7" cy="-2.5" r="0.35" fill="#222"/>
          <circle cx="0.7" cy="-2.5" r="0.35" fill="#222"/>
          <ellipse cy="-1.3" rx="0.6" ry="0.4" fill="#cc3333"/>
          <path d="M-1.5,0 Q-2.5,-1.5 -3,-2.5" stroke="#f0b890" strokeWidth="1" strokeLinecap="round" fill="none"/>
          <path d="M1.5,0 Q2.5,-1.5 3,-2.5" stroke="#f0b890" strokeWidth="1" strokeLinecap="round" fill="none"/>
        </g>

        {/* === SPLASH EFFECTS === */}
        <g filter="url(#sl-glow)">
          {/* Where slide meets pool - splash droplets */}
          <ellipse cx="60" cy="58" rx="1" ry="0.5" fill="#7fdbff" opacity="0.7" className="s-splash1"/>
          <circle cx="62" cy="56" r="0.7" fill="#b0eeff" opacity="0.6" className="s-splash2"/>
          <circle cx="58" cy="55.5" r="0.5" fill="#90e0ff" opacity="0.5" className="s-splash3"/>
          <circle cx="63" cy="57" r="0.4" fill="#c8f4ff" opacity="0.5" className="s-splash1"/>
          <circle cx="57" cy="56.5" r="0.6" fill="#a0e8ff" opacity="0.4" className="s-splash2"/>
        </g>

        {/* Water dripping from slide end */}
        <path d="M59.5,57 Q60,58 59.5,59" stroke="#7fdbff" strokeWidth="0.5" fill="none" opacity="0.6"/>
        <path d="M60.5,57.5 Q61,58.5 60.5,59.5" stroke="#7fdbff" strokeWidth="0.4" fill="none" opacity="0.5"/>

        {/* === KIDS WAITING AT TOP (alternate in sync with who's sliding) === */}
        {/* Green shirt kid waits while red shirt kid slides (visible 2nd half of cycle) */}
        <g className="s-wait-kid-2" filter="url(#sl-shadow)">
          <circle cx="32" cy="14" r="1.8" fill="#ffdab9"/>
          <ellipse cx="32" cy="13" rx="1.6" ry="1" fill="#ffaa00"/>
          <rect x="30.5" y="16" width="3" height="4" rx="1" fill="#44bb55"/>
          <rect x="30.5" y="19.5" width="3" height="2" rx="0.5" fill="#2255cc"/>
          <line x1="31.2" y1="21.5" x2="31.2" y2="24" stroke="#f0b890" strokeWidth="1" strokeLinecap="round"/>
          <line x1="32.8" y1="21.5" x2="32.8" y2="24" stroke="#f0b890" strokeWidth="1" strokeLinecap="round"/>
          <line x1="30.5" y1="17" x2="29" y2="19" stroke="#f0b890" strokeWidth="0.9" strokeLinecap="round"/>
          <line x1="33.5" y1="17" x2="35" y2="19" stroke="#f0b890" strokeWidth="0.9" strokeLinecap="round"/>
          <circle cx="31.4" cy="14" r="0.3" fill="#222"/>
          <circle cx="32.6" cy="14" r="0.3" fill="#222"/>
          <path d="M31.3,15 Q32,15.6 32.7,15" stroke="#aa6644" strokeWidth="0.3" fill="none"/>
        </g>
        {/* Red shirt kid waits while green shirt kid slides (visible 1st half of cycle) */}
        <g className="s-wait-kid-1" filter="url(#sl-shadow)">
          <circle cx="32" cy="14" r="1.8" fill="#ffdab9"/>
          <ellipse cx="32" cy="13" rx="1.6" ry="1" fill="#5a3020"/>
          <rect x="30.5" y="16" width="3" height="4" rx="1" fill="#ee4444"/>
          <rect x="30.5" y="19.5" width="3" height="2" rx="0.5" fill="#2255cc"/>
          <line x1="31.2" y1="21.5" x2="31.2" y2="24" stroke="#f0b890" strokeWidth="1" strokeLinecap="round"/>
          <line x1="32.8" y1="21.5" x2="32.8" y2="24" stroke="#f0b890" strokeWidth="1" strokeLinecap="round"/>
          <line x1="30.5" y1="17" x2="29" y2="19" stroke="#f0b890" strokeWidth="0.9" strokeLinecap="round"/>
          <line x1="33.5" y1="17" x2="35" y2="19" stroke="#f0b890" strokeWidth="0.9" strokeLinecap="round"/>
          <circle cx="31.4" cy="14" r="0.3" fill="#222"/>
          <circle cx="32.6" cy="14" r="0.3" fill="#222"/>
          <path d="M31.3,15 Q32,15.6 32.7,15" stroke="#aa6644" strokeWidth="0.3" fill="none"/>
        </g>

        {/* === DECORATIVE ELEMENTS === */}
        {/* Small flag at top */}
        <line x1="42" y1="8" x2="42" y2="11" stroke="#c0c0c8" strokeWidth="0.5" strokeLinecap="round"/>
        <polygon points="42,8 47,9.5 42,11" fill="#ff4444" opacity="0.9"/>

        {/* Small bush near pool */}
        <g filter="url(#sl-shadow)">
          <ellipse cx="74" cy="58" rx="3" ry="2" fill="#3d8c30"/>
          <ellipse cx="73" cy="57.5" rx="2" ry="1.8" fill="#4aa840"/>
          <ellipse cx="75.5" cy="58" rx="1.8" ry="1.5" fill="#358828"/>
        </g>

        {/* Small towel/mat near pool */}
        <polygon points="48,66 54,64 55,65.5 49,67.5" fill="#ff7755" opacity="0.7"/>
        <line x1="49" y1="66.2" x2="54.5" y2="64.5" stroke="#ffaa88" strokeWidth="0.3" opacity="0.6"/>
        <line x1="49.5" y1="67" x2="54.8" y2="65.2" stroke="#ffaa88" strokeWidth="0.3" opacity="0.5"/>

        {/* Flip-flops near towel */}
        <ellipse cx="50" cy="67.5" rx="0.8" ry="0.5" fill="#ffcc00"/>
        <ellipse cx="51.5" cy="67.2" rx="0.8" ry="0.5" fill="#ffcc00"/>
      </svg>
    </div>
  )
}
