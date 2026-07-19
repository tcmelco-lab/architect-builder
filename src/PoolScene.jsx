/*
  PoolScene — Isometric 3D claymation-style swimming pool illustration.

  Animatable CSS classes:
    .p-water-ripple1, .p-water-ripple2, .p-water-ripple3 — water surface ripple effects
    .p-swimmer1 — first swimmer doing laps
    .p-swimmer2 — second swimmer floating
    .p-swimmer3 — third swimmer on floatie
    .p-diving-board — diving board bounce animation
    .p-lane-divider — subtle lane divider bob
*/
export default function PoolScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="p-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="p-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="p-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="p-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="p-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="p-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="p-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Pool water gradient */}
          <linearGradient id="p-water-top" x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor="#5bc0eb"/>
            <stop offset="40%" stopColor="#3aa5d8"/>
            <stop offset="100%" stopColor="#2590c5"/>
          </linearGradient>
          <linearGradient id="p-water-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a78a8"/>
            <stop offset="100%" stopColor="#105a80"/>
          </linearGradient>
          <linearGradient id="p-water-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1568a0"/>
            <stop offset="100%" stopColor="#0e4a70"/>
          </linearGradient>

          {/* Pool tile/edge gradient */}
          <linearGradient id="p-tile-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0ece0"/>
            <stop offset="50%" stopColor="#e8e0d0"/>
            <stop offset="100%" stopColor="#d8d0c0"/>
          </linearGradient>
          <linearGradient id="p-tile-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c8c0b0"/>
            <stop offset="100%" stopColor="#a89880"/>
          </linearGradient>
          <linearGradient id="p-tile-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b8b0a0"/>
            <stop offset="100%" stopColor="#988870"/>
          </linearGradient>

          {/* Diving board gradient */}
          <linearGradient id="p-board-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5f5f5"/>
            <stop offset="100%" stopColor="#d0d0d0"/>
          </linearGradient>
          <linearGradient id="p-board-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#aaaaaa"/>
            <stop offset="100%" stopColor="#888888"/>
          </linearGradient>
          <linearGradient id="p-board-support" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#808080"/>
            <stop offset="100%" stopColor="#555555"/>
          </linearGradient>

          {/* Ladder gradient */}
          <linearGradient id="p-ladder" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#c0c0c0"/>
            <stop offset="50%" stopColor="#e0e0e0"/>
            <stop offset="100%" stopColor="#a0a0a0"/>
          </linearGradient>

          {/* Swimmer skin tones */}
          <radialGradient id="p-skin1" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#ffccaa"/>
            <stop offset="100%" stopColor="#e8a878"/>
          </radialGradient>
          <radialGradient id="p-skin2" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#c68e5a"/>
            <stop offset="100%" stopColor="#a06838"/>
          </radialGradient>
          <radialGradient id="p-skin3" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#ffe0c0"/>
            <stop offset="100%" stopColor="#f0c090"/>
          </radialGradient>

          {/* Floatie gradient */}
          <linearGradient id="p-floatie" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff6b8a"/>
            <stop offset="50%" stopColor="#ff4570"/>
            <stop offset="100%" stopColor="#e03060"/>
          </linearGradient>

          {/* Lane divider */}
          <linearGradient id="p-lane" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ff4040"/>
            <stop offset="25%" stopColor="#ffffff"/>
            <stop offset="50%" stopColor="#ff4040"/>
            <stop offset="75%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#ff4040"/>
          </linearGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#p-grass-top)" filter="url(#p-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#p-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#p-grass-right)"/>

        {/* Pool structure — isometric rectangle on the platform */}
        {/* Pool tile edge — outer border (top face) */}
        <polygon points="45,63 72,51 45,40 18,51" fill="url(#p-tile-top)" filter="url(#p-shadow)"/>
        {/* Pool tile edge front face */}
        <polygon points="18,51 45,63 45,66 18,54" fill="url(#p-tile-front)"/>
        {/* Pool tile edge right face */}
        <polygon points="72,51 45,63 45,66 72,54" fill="url(#p-tile-right)"/>

        {/* Tile pattern on top edge — small squares for texture */}
        <g opacity="0.25">
          <line x1="22" y1="51.5" x2="27" y2="49" stroke="#888" strokeWidth="0.2"/>
          <line x1="30" y1="48.5" x2="35" y2="46.5" stroke="#888" strokeWidth="0.2"/>
          <line x1="38" y1="46" x2="43" y2="44" stroke="#888" strokeWidth="0.2"/>
          <line x1="50" y1="44" x2="55" y2="46" stroke="#888" strokeWidth="0.2"/>
          <line x1="58" y1="46.5" x2="63" y2="48.5" stroke="#888" strokeWidth="0.2"/>
          <line x1="66" y1="49.5" x2="70" y2="51" stroke="#888" strokeWidth="0.2"/>
          <line x1="22" y1="54" x2="30" y2="57.5" stroke="#888" strokeWidth="0.2"/>
          <line x1="33" y1="58.5" x2="38" y2="60.5" stroke="#888" strokeWidth="0.2"/>
          <line x1="50" y1="60.5" x2="55" y2="58.5" stroke="#888" strokeWidth="0.2"/>
          <line x1="60" y1="57" x2="68" y2="53.5" stroke="#888" strokeWidth="0.2"/>
        </g>

        {/* Pool water surface (inset from tile edge) */}
        <polygon points="45,61 68,50 45,42 22,52" fill="url(#p-water-top)"/>
        {/* Pool water front face (depth) */}
        <polygon points="22,52 45,61 45,63.5 22,54.5" fill="url(#p-water-front)"/>
        {/* Pool water right face (depth) */}
        <polygon points="68,50 45,61 45,63.5 68,52.5" fill="url(#p-water-right)"/>

        {/* Water surface highlights/ripples */}
        <g opacity="0.35">
          <ellipse cx="35" cy="54" rx="4" ry="1.5" fill="none" stroke="#a0e8ff" strokeWidth="0.4" className="p-water-ripple1"/>
          <ellipse cx="50" cy="52" rx="3.5" ry="1.2" fill="none" stroke="#80d8ff" strokeWidth="0.35" className="p-water-ripple2"/>
          <ellipse cx="42" cy="48" rx="3" ry="1" fill="none" stroke="#90e0ff" strokeWidth="0.3" className="p-water-ripple3"/>
        </g>

        {/* Water reflection highlights */}
        <g opacity="0.2">
          <path d="M30,53 Q33,52 36,53" stroke="#fff" strokeWidth="0.5" fill="none"/>
          <path d="M48,49 Q51,48 54,49" stroke="#fff" strokeWidth="0.4" fill="none"/>
          <path d="M38,56 Q41,55 44,56" stroke="#fff" strokeWidth="0.4" fill="none"/>
        </g>

        {/* Pool floor lines (visible through water) */}
        <g opacity="0.12">
          <line x1="28" y1="54" x2="45" y2="44" stroke="#003355" strokeWidth="0.6"/>
          <line x1="35" y1="57" x2="55" y2="47" stroke="#003355" strokeWidth="0.6"/>
          <line x1="42" y1="59" x2="62" y2="49" stroke="#003355" strokeWidth="0.6"/>
        </g>

        {/* Lane dividers */}
        <g className="p-lane-divider">
          <line x1="30" y1="55.5" x2="57" y2="47" stroke="url(#p-lane)" strokeWidth="0.7" opacity="0.7"/>
          <line x1="35" y1="57.5" x2="62" y2="49" stroke="url(#p-lane)" strokeWidth="0.7" opacity="0.7"/>
          {/* Lane divider floats */}
          <circle cx="34" cy="55.8" r="0.5" fill="#ff4040" opacity="0.8"/>
          <circle cx="38" cy="54.5" r="0.5" fill="#fff" opacity="0.8"/>
          <circle cx="42" cy="53" r="0.5" fill="#ff4040" opacity="0.8"/>
          <circle cx="46" cy="51.5" r="0.5" fill="#fff" opacity="0.8"/>
          <circle cx="50" cy="50" r="0.5" fill="#ff4040" opacity="0.8"/>
          <circle cx="54" cy="48.5" r="0.5" fill="#fff" opacity="0.8"/>
          <circle cx="39" cy="57.8" r="0.5" fill="#ff4040" opacity="0.8"/>
          <circle cx="43" cy="56.3" r="0.5" fill="#fff" opacity="0.8"/>
          <circle cx="47" cy="55" r="0.5" fill="#ff4040" opacity="0.8"/>
          <circle cx="51" cy="53.5" r="0.5" fill="#fff" opacity="0.8"/>
          <circle cx="55" cy="52" r="0.5" fill="#ff4040" opacity="0.8"/>
          <circle cx="59" cy="50.5" r="0.5" fill="#fff" opacity="0.8"/>
        </g>

        {/* Diving board — at the far end of pool */}
        <g filter="url(#p-shadow)" className="p-diving-board">
          {/* Support pillar */}
          <rect x="43" y="38" width="2.5" height="7" rx="0.3" fill="url(#p-board-support)"/>
          <rect x="42.5" y="37" width="3.5" height="1.5" rx="0.3" fill="#666"/>
          {/* Board top face */}
          <polygon points="42,37 42,33 49,30 49,34" fill="url(#p-board-top)"/>
          {/* Board side face */}
          <polygon points="42,37 42,37.8 49,34.8 49,34" fill="url(#p-board-side)"/>
          {/* Board texture line */}
          <line x1="43" y1="36" x2="48" y2="33.5" stroke="#bbb" strokeWidth="0.3" opacity="0.5"/>
          {/* Non-slip texture dots */}
          <circle cx="44" cy="35.5" r="0.2" fill="#999" opacity="0.5"/>
          <circle cx="45.5" cy="34.8" r="0.2" fill="#999" opacity="0.5"/>
          <circle cx="47" cy="34" r="0.2" fill="#999" opacity="0.5"/>
          <circle cx="44.5" cy="34.3" r="0.2" fill="#999" opacity="0.5"/>
          <circle cx="46" cy="33.5" r="0.2" fill="#999" opacity="0.5"/>
        </g>

        {/* Ladder — on the near-right side of pool */}
        <g filter="url(#p-shadow)">
          {/* Ladder rails */}
          <path d="M62,50 L62,46" stroke="url(#p-ladder)" strokeWidth="0.8" strokeLinecap="round"/>
          <path d="M64,49 L64,45" stroke="url(#p-ladder)" strokeWidth="0.8" strokeLinecap="round"/>
          {/* Ladder rungs */}
          <line x1="62" y1="47" x2="64" y2="46" stroke="#d0d0d0" strokeWidth="0.6" strokeLinecap="round"/>
          <line x1="62" y1="48.5" x2="64" y2="47.5" stroke="#d0d0d0" strokeWidth="0.6" strokeLinecap="round"/>
          <line x1="62" y1="50" x2="64" y2="49" stroke="#d0d0d0" strokeWidth="0.6" strokeLinecap="round"/>
          {/* Curved handle tops */}
          <path d="M62,46 Q62,44.5 62.5,44.5" stroke="#c8c8c8" strokeWidth="0.7" fill="none" strokeLinecap="round"/>
          <path d="M64,45 Q64,43.5 64.5,43.5" stroke="#c8c8c8" strokeWidth="0.7" fill="none" strokeLinecap="round"/>
        </g>

        {/* === SWIMMERS === */}

        {/* Swimmer 1 — doing laps, arms extended (in left lane) */}
        <g className="p-swimmer1" filter="url(#p-soft)">
          {/* Body in water */}
          <ellipse cx="30" cy="54.5" rx="3" ry="1.2" fill="url(#p-skin1)" opacity="0.85"/>
          {/* Head */}
          <circle cx="28" cy="54" r="1.5" fill="url(#p-skin1)"/>
          {/* Swim cap */}
          <path d="M26.8,53.2 Q28,51.8 29.2,53" fill="#4488cc" stroke="#3377bb" strokeWidth="0.2"/>
          {/* Goggles */}
          <ellipse cx="27.5" cy="54" rx="0.7" ry="0.4" fill="#222" opacity="0.7"/>
          <ellipse cx="28.8" cy="53.8" rx="0.7" ry="0.4" fill="#222" opacity="0.7"/>
          <line x1="28.1" y1="53.9" x2="28.4" y2="53.8" stroke="#333" strokeWidth="0.2"/>
          {/* Extended arm (freestyle stroke) */}
          <path d="M32.5,54 Q34,53.5 35,53" stroke="#e8a878" strokeWidth="1" strokeLinecap="round" fill="none"/>
          {/* Splash near arm */}
          <circle cx="35" cy="52.8" r="0.4" fill="#a0e8ff" opacity="0.5"/>
          <circle cx="34.5" cy="53.5" r="0.3" fill="#80d8ff" opacity="0.4"/>
          {/* Wake/splash behind */}
          <path d="M27,55 Q26,55.5 25.5,55" stroke="#a0e8ff" strokeWidth="0.3" fill="none" opacity="0.5"/>
        </g>

        {/* Swimmer 2 — floating on back (in middle lane) */}
        <g className="p-swimmer2" filter="url(#p-soft)">
          {/* Body floating */}
          <ellipse cx="45" cy="52" rx="3.2" ry="1.3" fill="url(#p-skin2)" opacity="0.8"/>
          {/* Head */}
          <circle cx="43" cy="51.5" r="1.4" fill="url(#p-skin2)"/>
          {/* Hair */}
          <path d="M41.8,51 Q43,49.8 44.2,50.8" fill="#2a1a0a"/>
          {/* Arms out to sides (floating) */}
          <path d="M42,52.5 Q40.5,53 39.5,52.5" stroke="#a06838" strokeWidth="0.8" strokeLinecap="round" fill="none"/>
          <path d="M48,51.5 Q49,52 49.8,51.5" stroke="#a06838" strokeWidth="0.8" strokeLinecap="round" fill="none"/>
          {/* Legs slightly visible */}
          <path d="M47,52.5 Q48,53 48.5,52.8" stroke="#a06838" strokeWidth="0.7" strokeLinecap="round" fill="none"/>
        </g>

        {/* Swimmer 3 — on a pink floatie (in right area) */}
        <g className="p-swimmer3" filter="url(#p-soft)">
          {/* Floatie ring */}
          <ellipse cx="56" cy="49" rx="3.5" ry="1.8" fill="url(#p-floatie)" opacity="0.9"/>
          <ellipse cx="56" cy="49" rx="2" ry="1" fill="url(#p-water-top)" opacity="0.7"/>
          {/* Floatie highlight */}
          <ellipse cx="54.5" cy="48.2" rx="1.2" ry="0.5" fill="#ff8aa8" opacity="0.5"/>
          {/* Body draped over floatie */}
          <ellipse cx="56" cy="48.5" rx="2" ry="1.2" fill="url(#p-skin3)" opacity="0.85"/>
          {/* Head */}
          <circle cx="54.5" cy="47.5" r="1.3" fill="url(#p-skin3)"/>
          {/* Sunglasses */}
          <path d="M53.5,47.5 L55.5,47.3" stroke="#222" strokeWidth="0.6" strokeLinecap="round"/>
          {/* Hair */}
          <path d="M53.5,46.5 Q54.5,45.8 55.5,46.5" fill="#f5c542"/>
          {/* Arm dangling in water */}
          <path d="M57.5,49.5 Q58.5,50 58.8,50.5" stroke="#f0c090" strokeWidth="0.7" strokeLinecap="round" fill="none"/>
          {/* Legs in water */}
          <path d="M57,50 Q58,50.8 58,51.5" stroke="#f0c090" strokeWidth="0.6" strokeLinecap="round" fill="none"/>
        </g>

        {/* Additional water splashes and details */}
        <g opacity="0.4">
          <circle cx="33" cy="53" r="0.3" fill="#fff"/>
          <circle cx="34" cy="53.8" r="0.2" fill="#fff"/>
          <circle cx="44" cy="50.5" r="0.25" fill="#fff"/>
          <circle cx="57" cy="48" r="0.2" fill="#fff"/>
        </g>

        {/* Pool edge detail — starting blocks suggestion at far end */}
        <g opacity="0.7">
          <rect x="35" y="41.5" width="3" height="1.5" rx="0.2" fill="#d8d0c0"/>
          <rect x="39" y="40.8" width="3" height="1.5" rx="0.2" fill="#d8d0c0"/>
        </g>

        {/* Towel draped on near edge */}
        <g filter="url(#p-shadow)">
          <path d="M25,57 Q27,56 28,57.5 Q27,58.5 25,58" fill="#ff8844" opacity="0.8"/>
          <path d="M25.5,57.5 Q26.5,57 27,57.5" stroke="#cc6622" strokeWidth="0.2" fill="none" opacity="0.5"/>
        </g>

        {/* Water bottle on edge */}
        <g filter="url(#p-shadow)">
          <rect x="66" y="49" width="1" height="2.5" rx="0.3" fill="#44aaee"/>
          <rect x="66.2" y="48.5" width="0.6" height="0.8" rx="0.2" fill="#3388cc"/>
        </g>
      </svg>
    </div>
  )
}
