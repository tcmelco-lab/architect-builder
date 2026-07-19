// TreeScene.jsx - Palm Tree on isometric platform
// Animatable CSS classes:
//   .t-leaves-sway    — palm leaf fronds swaying in breeze
//   .t-coconut-drop   — coconut wobble/drop animation
//   .t-character-wave — small character waving
//   .t-shadow-pulse   — ground shadow gentle pulse

export default function TreeScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="t-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="t-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="t-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.2" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="t-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="t-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="t-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="t-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Trunk gradients */}
          <linearGradient id="t-trunk-main" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8B6914"/>
            <stop offset="30%" stopColor="#a07828"/>
            <stop offset="70%" stopColor="#7a5a10"/>
            <stop offset="100%" stopColor="#5c4008"/>
          </linearGradient>
          <linearGradient id="t-trunk-dark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6a4e10"/>
            <stop offset="100%" stopColor="#4a3508"/>
          </linearGradient>

          {/* Leaf gradients */}
          <linearGradient id="t-leaf-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2e8b20"/>
            <stop offset="40%" stopColor="#3da832"/>
            <stop offset="100%" stopColor="#1a6e12"/>
          </linearGradient>
          <linearGradient id="t-leaf-dark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a6e12"/>
            <stop offset="100%" stopColor="#0d5a08"/>
          </linearGradient>
          <linearGradient id="t-leaf-light" x1="0" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#4abf3a"/>
            <stop offset="100%" stopColor="#2e9820"/>
          </linearGradient>

          {/* Coconut gradient */}
          <radialGradient id="t-coconut" cx="0.35" cy="0.3">
            <stop offset="0%" stopColor="#8B5E3C"/>
            <stop offset="60%" stopColor="#6B3A1F"/>
            <stop offset="100%" stopColor="#4a2810"/>
          </radialGradient>

          {/* Small plant gradients */}
          <linearGradient id="t-plant-a" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5cb848"/>
            <stop offset="100%" stopColor="#3a8828"/>
          </linearGradient>
          <linearGradient id="t-plant-b" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#78d060"/>
            <stop offset="100%" stopColor="#4a9e38"/>
          </linearGradient>

          {/* Character gradients */}
          <linearGradient id="t-char-shirt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff6b5a"/>
            <stop offset="100%" stopColor="#e04535"/>
          </linearGradient>
          <linearGradient id="t-char-pants" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4488cc"/>
            <stop offset="100%" stopColor="#2a6699"/>
          </linearGradient>
          <radialGradient id="t-char-skin" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#f5d0a8"/>
            <stop offset="100%" stopColor="#d4a878"/>
          </radialGradient>

          {/* Shadow on ground */}
          <radialGradient id="t-ground-shadow" cx="0.5" cy="0.5" rx="0.5" ry="0.5">
            <stop offset="0%" stopColor="rgba(0,0,0,0.25)"/>
            <stop offset="100%" stopColor="rgba(0,0,0,0)"/>
          </radialGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#t-grass-top)" filter="url(#t-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#t-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#t-grass-right)"/>

        {/* Tree shadow on platform */}
        <ellipse cx="50" cy="58" rx="14" ry="5" fill="url(#t-ground-shadow)" className="t-shadow-pulse"/>

        {/* Small tropical plants at base — left cluster */}
        <g filter="url(#t-shadow)">
          {/* Fern-like plant left */}
          <path d="M30,60 Q28,56 26,57" stroke="url(#t-plant-a)" strokeWidth="1" fill="none" strokeLinecap="round"/>
          <path d="M30,60 Q29,55 27,54.5" stroke="url(#t-plant-a)" strokeWidth="0.9" fill="none" strokeLinecap="round"/>
          <path d="M30,60 Q31,55 30,53" stroke="url(#t-plant-b)" strokeWidth="1" fill="none" strokeLinecap="round"/>
          <path d="M30,60 Q32,57 33,56" stroke="url(#t-plant-b)" strokeWidth="0.8" fill="none" strokeLinecap="round"/>
          {/* Small leaves */}
          <ellipse cx="26" cy="57" rx="1.5" ry="0.7" fill="url(#t-plant-a)" transform="rotate(-15,26,57)"/>
          <ellipse cx="27" cy="54.5" rx="1.4" ry="0.6" fill="url(#t-plant-a)" transform="rotate(-25,27,54.5)"/>
          <ellipse cx="30" cy="53" rx="1.3" ry="0.6" fill="url(#t-plant-b)" transform="rotate(5,30,53)"/>
          <ellipse cx="33" cy="56" rx="1.2" ry="0.6" fill="url(#t-plant-b)" transform="rotate(20,33,56)"/>
        </g>

        {/* Small tropical plants — right cluster */}
        <g filter="url(#t-shadow)">
          <path d="M56,59 Q54,56 53,56.5" stroke="url(#t-plant-b)" strokeWidth="0.9" fill="none" strokeLinecap="round"/>
          <path d="M56,59 Q57,55.5 56.5,54" stroke="url(#t-plant-a)" strokeWidth="0.9" fill="none" strokeLinecap="round"/>
          <path d="M56,59 Q58,57 59.5,57" stroke="url(#t-plant-b)" strokeWidth="0.8" fill="none" strokeLinecap="round"/>
          <ellipse cx="53" cy="56.5" rx="1.3" ry="0.6" fill="url(#t-plant-b)" transform="rotate(-10,53,56.5)"/>
          <ellipse cx="56.5" cy="54" rx="1.2" ry="0.6" fill="url(#t-plant-a)" transform="rotate(8,56.5,54)"/>
          <ellipse cx="59.5" cy="57" rx="1.1" ry="0.55" fill="url(#t-plant-b)" transform="rotate(15,59.5,57)"/>
        </g>

        {/* Flower at base */}
        <g>
          <circle cx="33" cy="61" r="0.8" fill="#ff88aa"/>
          <circle cx="33" cy="61" r="0.4" fill="#ffee66"/>
          <circle cx="57.5" cy="60.5" r="0.7" fill="#ffaa44"/>
          <circle cx="57.5" cy="60.5" r="0.35" fill="#ffee88"/>
        </g>

        {/* Palm trunk — curved upward with segmented bark texture */}
        <g filter="url(#t-shadow)">
          {/* Main trunk shape — curved path */}
          <path d="M44,62 Q42,50 40,42 Q38,34 41,24 Q42,20 44,17"
                stroke="url(#t-trunk-main)" strokeWidth="4.5" fill="none" strokeLinecap="round"/>
          {/* Trunk dark side shading */}
          <path d="M44,62 Q42,50 40,42 Q38,34 41,24 Q42,20 44,17"
                stroke="url(#t-trunk-dark)" strokeWidth="4.5" fill="none" strokeLinecap="round" opacity="0.3"
                strokeDasharray="0.5 0.5" strokeDashoffset="0.25"/>

          {/* Bark ring segments */}
          <path d="M42.2,59 Q43.5,58.5 45.2,59" stroke="#5c4008" strokeWidth="0.4" fill="none" opacity="0.6"/>
          <path d="M41.8,56 Q43,55.5 44.8,56" stroke="#5c4008" strokeWidth="0.4" fill="none" opacity="0.6"/>
          <path d="M41.3,53 Q42.5,52.5 44.3,53" stroke="#5c4008" strokeWidth="0.4" fill="none" opacity="0.6"/>
          <path d="M40.8,50 Q42,49.5 43.8,50" stroke="#5c4008" strokeWidth="0.4" fill="none" opacity="0.6"/>
          <path d="M40.2,47 Q41.5,46.5 43.2,47" stroke="#5c4008" strokeWidth="0.4" fill="none" opacity="0.55"/>
          <path d="M39.8,44 Q41,43.5 42.8,44" stroke="#5c4008" strokeWidth="0.4" fill="none" opacity="0.55"/>
          <path d="M39.5,41 Q40.7,40.5 42.3,41" stroke="#5c4008" strokeWidth="0.4" fill="none" opacity="0.5"/>
          <path d="M39.5,38 Q40.7,37.5 42.2,38" stroke="#5c4008" strokeWidth="0.4" fill="none" opacity="0.5"/>
          <path d="M39.8,35 Q41,34.5 42.3,35" stroke="#5c4008" strokeWidth="0.4" fill="none" opacity="0.45"/>
          <path d="M40,32 Q41.2,31.5 42.5,32" stroke="#5c4008" strokeWidth="0.4" fill="none" opacity="0.45"/>
          <path d="M40.5,29 Q41.5,28.5 42.8,29" stroke="#5c4008" strokeWidth="0.4" fill="none" opacity="0.4"/>
          <path d="M41,26 Q42,25.5 43.2,26" stroke="#5c4008" strokeWidth="0.4" fill="none" opacity="0.4"/>
          <path d="M41.5,23 Q42.5,22.5 43.5,23" stroke="#5c4008" strokeWidth="0.4" fill="none" opacity="0.35"/>
          <path d="M42.2,20 Q43,19.5 43.8,20" stroke="#5c4008" strokeWidth="0.4" fill="none" opacity="0.35"/>
        </g>

        {/* Coconuts cluster at top of trunk */}
        <g filter="url(#t-shadow)">
          <circle cx="43.5" cy="17.5" r="1.8" fill="url(#t-coconut)" className="t-coconut-drop"/>
          <circle cx="45.8" cy="16.8" r="1.6" fill="url(#t-coconut)"/>
          <circle cx="44.5" cy="15.5" r="1.5" fill="url(#t-coconut)"/>
          {/* Coconut highlights */}
          <circle cx="43" cy="16.8" r="0.4" fill="rgba(255,255,255,0.15)"/>
          <circle cx="45.3" cy="16" r="0.35" fill="rgba(255,255,255,0.12)"/>
          <circle cx="44" cy="15" r="0.3" fill="rgba(255,255,255,0.12)"/>
        </g>

        {/* Palm leaves — fan-shaped fronds radiating from crown */}
        <g className="t-leaves-sway">
          {/* Leaf 1 — drooping right */}
          <path d="M44,16 Q52,12 60,14 Q56,14.5 52,16 Q56,13.5 61,15.5"
                fill="none" stroke="url(#t-leaf-top)" strokeWidth="0.6" strokeLinecap="round"/>
          <path d="M44,16 Q52,11.5 60,13.5" fill="url(#t-leaf-top)" opacity="0.85"/>
          {/* Leaf vein */}
          <path d="M44,15.5 Q52,12 58,14" stroke="#1a5510" strokeWidth="0.3" fill="none" opacity="0.5"/>

          {/* Leaf 2 — upper right */}
          <path d="M44,15 Q50,8 56,6 Q53,9 50,11" fill="url(#t-leaf-light)" opacity="0.9"/>
          <path d="M44,15 Q50,8 56,6" fill="none" stroke="#2a7a1a" strokeWidth="0.5" strokeLinecap="round"/>

          {/* Leaf 3 — upper left */}
          <path d="M43,15 Q36,8 30,7 Q34,9.5 37,12" fill="url(#t-leaf-top)" opacity="0.9"/>
          <path d="M43,15 Q36,8 30,7" fill="none" stroke="#1a6510" strokeWidth="0.5" strokeLinecap="round"/>

          {/* Leaf 4 — drooping left */}
          <path d="M43,16 Q35,13 27,16 Q32,14.5 36,15.5" fill="url(#t-leaf-dark)" opacity="0.85"/>
          <path d="M43,16 Q35,12.5 27,15.5" fill="none" stroke="url(#t-leaf-dark)" strokeWidth="0.6" strokeLinecap="round"/>

          {/* Leaf 5 — far drooping right-down */}
          <path d="M45,16.5 Q54,16 62,20 Q57,18 52,18.5" fill="url(#t-leaf-dark)" opacity="0.75"/>
          <path d="M45,16.5 Q54,15.5 62,19.5" fill="none" stroke="#155a0a" strokeWidth="0.5" strokeLinecap="round"/>

          {/* Leaf 6 — back-left drooping */}
          <path d="M42.5,15.5 Q34,12 25,14.5 Q30,13 35,14" fill="url(#t-leaf-top)" opacity="0.7"/>
          <path d="M42.5,15.5 Q34,11.5 25,14" fill="none" stroke="#1a5510" strokeWidth="0.45" strokeLinecap="round"/>

          {/* Leaf 7 — top center-right */}
          <path d="M44,14.5 Q48,6 52,3 Q49,7 47,10" fill="url(#t-leaf-light)" opacity="0.85"/>
          <path d="M44,14.5 Q48,6 52,3" fill="none" stroke="#2a8018" strokeWidth="0.45" strokeLinecap="round"/>

          {/* Leaf 8 — top center-left */}
          <path d="M43,14.5 Q39,6 36,4 Q38,7.5 40.5,10.5" fill="url(#t-leaf-top)" opacity="0.8"/>
          <path d="M43,14.5 Q39,6 36,4" fill="none" stroke="#1a6510" strokeWidth="0.45" strokeLinecap="round"/>

          {/* Extra leaf detail — small secondary frond tips */}
          <path d="M60,14 Q62,15 63,17" stroke="#1a5a0a" strokeWidth="0.35" fill="none" opacity="0.6" strokeLinecap="round"/>
          <path d="M27,16 Q25,17.5 24,19" stroke="#155a0a" strokeWidth="0.35" fill="none" opacity="0.6" strokeLinecap="round"/>
          <path d="M52,3 Q53,2 53.5,1" stroke="#2a8018" strokeWidth="0.3" fill="none" opacity="0.5" strokeLinecap="round"/>
          <path d="M36,4 Q34.5,3 34,2" stroke="#1a6510" strokeWidth="0.3" fill="none" opacity="0.5" strokeLinecap="round"/>
        </g>

        {/* Character — small person sitting against tree base */}
        <g filter="url(#t-shadow)" className="t-character-wave">
          {/* Shadow under character */}
          <ellipse cx="22" cy="63" rx="3.5" ry="1" fill="rgba(0,0,0,0.15)"/>

          {/* Legs (sitting cross-legged) */}
          <path d="M20,62.5 Q21,63.5 23,63 Q24,62.5 24.5,63" stroke="url(#t-char-pants)" strokeWidth="2" fill="none" strokeLinecap="round"/>

          {/* Body */}
          <ellipse cx="22" cy="59.5" rx="2.5" ry="3" fill="url(#t-char-shirt)"/>

          {/* Arms */}
          <path d="M20,58.5 Q18,59.5 17.5,61" stroke="url(#t-char-skin)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
          <path d="M24,58 Q26,56 27,54.5" stroke="url(#t-char-skin)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
          {/* Waving hand */}
          <circle cx="27" cy="54" r="0.8" fill="url(#t-char-skin)"/>

          {/* Head */}
          <circle cx="22" cy="55.5" r="2.5" fill="url(#t-char-skin)"/>

          {/* Hair */}
          <path d="M19.8,54.5 Q22,52.5 24.2,54.5" fill="#3a2a1a"/>
          <ellipse cx="22" cy="54" rx="2.4" ry="1.5" fill="#3a2a1a"/>

          {/* Face */}
          <circle cx="21.2" cy="55.5" r="0.4" fill="#2a1a0a"/>
          <circle cx="22.8" cy="55.5" r="0.4" fill="#2a1a0a"/>
          <path d="M21.3,56.8 Q22,57.3 22.7,56.8" stroke="#aa6644" strokeWidth="0.35" fill="none" strokeLinecap="round"/>

          {/* Sun hat */}
          <ellipse cx="22" cy="53.8" rx="3.5" ry="1" fill="#f0d878"/>
          <ellipse cx="22" cy="53.5" rx="2.2" ry="1.5" fill="#e8c850"/>
          <path d="M19.8,53.5 Q22,52 24.2,53.5" fill="#daba40" opacity="0.5"/>
        </g>

        {/* Second character — standing, looking up at coconuts */}
        <g filter="url(#t-shadow)">
          {/* Shadow */}
          <ellipse cx="63" cy="56" rx="2.5" ry="0.8" fill="rgba(0,0,0,0.12)"/>

          {/* Legs */}
          <rect x="62" y="53.5" width="1.3" height="3" rx="0.5" fill="url(#t-char-pants)"/>
          <rect x="64" y="53.5" width="1.3" height="3" rx="0.5" fill="url(#t-char-pants)"/>

          {/* Body */}
          <ellipse cx="63.5" cy="51.5" rx="2.2" ry="2.8" fill="#44bb88"/>

          {/* Arms raised up — pointing at coconuts */}
          <path d="M61.5,50.5 Q60,48 59.5,46" stroke="url(#t-char-skin)" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
          <path d="M65.5,50 Q67,47.5 67.5,45.5" stroke="url(#t-char-skin)" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
          {/* Pointing hand */}
          <circle cx="59.5" cy="45.5" r="0.7" fill="url(#t-char-skin)"/>

          {/* Head (looking up) */}
          <circle cx="63.5" cy="48" r="2.2" fill="url(#t-char-skin)"/>

          {/* Hair */}
          <ellipse cx="63.5" cy="46.8" rx="2" ry="1.3" fill="#1a1a2a"/>

          {/* Face looking up */}
          <circle cx="62.8" cy="47.8" r="0.35" fill="#2a1a0a"/>
          <circle cx="64.2" cy="47.8" r="0.35" fill="#2a1a0a"/>
          <ellipse cx="63.5" cy="49" rx="0.5" ry="0.6" fill="#c08060" opacity="0.6"/>

          {/* Shoes */}
          <ellipse cx="62.5" cy="56.3" rx="1" ry="0.5" fill="#4a3020"/>
          <ellipse cx="64.8" cy="56.3" rx="1" ry="0.5" fill="#4a3020"/>
        </g>

        {/* Fallen coconut on ground */}
        <g>
          <circle cx="55" cy="62" r="1.3" fill="url(#t-coconut)"/>
          <circle cx="54.6" cy="61.5" r="0.3" fill="rgba(255,255,255,0.12)"/>
        </g>

        {/* Small bird on a leaf */}
        <g>
          <ellipse cx="58" cy="11" rx="1" ry="0.7" fill="#ff4444"/>
          <circle cx="58.8" cy="10.5" r="0.5" fill="#ff5555"/>
          <circle cx="59" cy="10.4" r="0.15" fill="#111"/>
          <path d="M59.3,10.5 L60,10.3 L59.3,10.6" fill="#ffaa00"/>
          <path d="M57,11.3 L56.5,12 L57.3,11.5" fill="#cc3333"/>
        </g>
      </svg>
    </div>
  )
}
