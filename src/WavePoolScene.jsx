// WavePoolScene.jsx
// CSS animation classes:
//   .wp-wave1, .wp-wave2, .wp-wave3 — wave lines that undulate
//   .wp-rider1, .wp-rider2 — people on boogie boards bobbing
//   .wp-machine-piston — wave machine piston pumping
//   .wp-splash1, .wp-splash2 — splash particles

export default function WavePoolScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="wp-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="wp-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="wp-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="wp-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="wp-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="wp-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="wp-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Pool water gradients */}
          <linearGradient id="wp-water-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4fc3f7"/>
            <stop offset="40%" stopColor="#29b6f6"/>
            <stop offset="100%" stopColor="#0288d1"/>
          </linearGradient>
          <linearGradient id="wp-water-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0277bd"/>
            <stop offset="100%" stopColor="#01579b"/>
          </linearGradient>
          <linearGradient id="wp-water-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0288d1"/>
            <stop offset="100%" stopColor="#014f86"/>
          </linearGradient>

          {/* Pool edge/rim gradient */}
          <linearGradient id="wp-rim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e0e0e0"/>
            <stop offset="50%" stopColor="#bdbdbd"/>
            <stop offset="100%" stopColor="#9e9e9e"/>
          </linearGradient>
          <linearGradient id="wp-rim-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9e9e9e"/>
            <stop offset="100%" stopColor="#757575"/>
          </linearGradient>

          {/* Wave machine structure */}
          <linearGradient id="wp-machine-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#78909c"/>
            <stop offset="100%" stopColor="#546e7a"/>
          </linearGradient>
          <linearGradient id="wp-machine-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#546e7a"/>
            <stop offset="100%" stopColor="#37474f"/>
          </linearGradient>
          <linearGradient id="wp-machine-top" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#90a4ae"/>
            <stop offset="100%" stopColor="#78909c"/>
          </linearGradient>

          {/* Boogie board gradient */}
          <linearGradient id="wp-board1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ff7043"/>
            <stop offset="100%" stopColor="#e64a19"/>
          </linearGradient>
          <linearGradient id="wp-board2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ab47bc"/>
            <stop offset="100%" stopColor="#7b1fa2"/>
          </linearGradient>

          {/* Person skin */}
          <linearGradient id="wp-skin1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffcc99"/>
            <stop offset="100%" stopColor="#e6a870"/>
          </linearGradient>
          <linearGradient id="wp-skin2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8d5524"/>
            <stop offset="100%" stopColor="#6b3a1a"/>
          </linearGradient>

          {/* Depth marker gradient */}
          <linearGradient id="wp-marker" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#e0e0e0"/>
          </linearGradient>

          {/* Splash */}
          <radialGradient id="wp-splash-g" cx="0.5" cy="0.5">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9"/>
            <stop offset="100%" stopColor="#b3e5fc" stopOpacity="0"/>
          </radialGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#wp-grass-top)" filter="url(#wp-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#wp-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#wp-grass-right)"/>

        {/* === POOL STRUCTURE === */}

        {/* Pool rim/edge - outer border (isometric rectangle on platform) */}
        {/* Pool top surface (water) — isometric diamond shape inset from platform */}
        <polygon points="45,64 72,53 45,43 18,53" fill="url(#wp-rim)" filter="url(#wp-shadow)"/>

        {/* Pool rim front face */}
        <polygon points="18,53 45,64 45,66 18,55" fill="url(#wp-rim-front)"/>
        {/* Pool rim right face */}
        <polygon points="72,53 45,64 45,66 72,55" fill="url(#wp-rim-front)" opacity="0.8"/>

        {/* Water surface — slightly inset from rim */}
        <polygon points="45,62.5 69,52.5 45,44.5 21,52.5" fill="url(#wp-water-top)"/>

        {/* Pool front wall visible below water line */}
        <polygon points="21,52.5 45,62.5 45,64 21,54" fill="url(#wp-water-front)"/>
        <polygon points="69,52.5 45,62.5 45,64 69,54" fill="url(#wp-water-right)"/>

        {/* === DEPTH MARKERS on front rim === */}
        {/* Shallow end marker */}
        <g>
          <rect x="24" y="53.2" width="3" height="2.2" rx="0.3" fill="url(#wp-marker)" filter="url(#wp-shadow)"/>
          <text x="25.5" y="54.8" fontSize="1.4" fontWeight="bold" fill="#0277bd" textAnchor="middle">3ft</text>
        </g>
        {/* Mid depth marker */}
        <g>
          <rect x="33" y="56.5" width="3" height="2.2" rx="0.3" fill="url(#wp-marker)" filter="url(#wp-shadow)"/>
          <text x="34.5" y="58.1" fontSize="1.4" fontWeight="bold" fill="#0277bd" textAnchor="middle">5ft</text>
        </g>
        {/* Deep end marker */}
        <g>
          <rect x="42" y="58.8" width="3" height="2.2" rx="0.3" fill="url(#wp-marker)" filter="url(#wp-shadow)"/>
          <text x="43.5" y="60.4" fontSize="1.4" fontWeight="bold" fill="#d32f2f" textAnchor="middle">8ft</text>
        </g>

        {/* === WAVE LINES (curved blue/white) === */}
        <path d="M25,50 Q30,48.5 35,50 Q40,51.5 45,50 Q50,48.5 55,50 Q60,51.5 65,50"
          fill="none" stroke="#b3e5fc" strokeWidth="0.6" opacity="0.8" className="wp-wave1"/>
        <path d="M23,53 Q28,51.5 33,53 Q38,54.5 43,53 Q48,51.5 53,53 Q58,54.5 63,53"
          fill="none" stroke="#e1f5fe" strokeWidth="0.5" opacity="0.7" className="wp-wave2"/>
        <path d="M26,56 Q31,54.5 36,56 Q41,57.5 46,56 Q51,54.5 56,56 Q61,57.5 66,56"
          fill="none" stroke="#b3e5fc" strokeWidth="0.5" opacity="0.6" className="wp-wave3"/>
        {/* Additional subtle wave highlights */}
        <path d="M28,48 Q33,46.8 38,48 Q43,49.2 48,48 Q53,46.8 58,48 Q63,49.2 67,48"
          fill="none" stroke="#ffffff" strokeWidth="0.3" opacity="0.4"/>
        <path d="M24,59 Q29,57.5 34,59 Q39,60.5 44,59 Q49,57.5 54,59 Q59,60.5 64,59"
          fill="none" stroke="#ffffff" strokeWidth="0.3" opacity="0.3"/>

        {/* === WAVE MACHINE STRUCTURE at the back === */}
        {/* Machine body — isometric box at far edge of pool */}
        <polygon points="35,42 55,42 60,39 40,39" fill="url(#wp-machine-top)"/>
        <polygon points="35,42 55,42 55,45 35,45" fill="url(#wp-machine-body)" filter="url(#wp-shadow)"/>
        <polygon points="55,42 60,39 60,42 55,45" fill="url(#wp-machine-side)"/>

        {/* Machine details — vents/grates */}
        <rect x="37" y="42.5" width="2.5" height="2" rx="0.3" fill="#37474f"/>
        <rect x="40.5" y="42.5" width="2.5" height="2" rx="0.3" fill="#37474f"/>
        <rect x="44" y="42.5" width="2.5" height="2" rx="0.3" fill="#37474f"/>
        <rect x="47.5" y="42.5" width="2.5" height="2" rx="0.3" fill="#37474f"/>
        <rect x="51" y="42.5" width="2.5" height="2" rx="0.3" fill="#37474f"/>

        {/* Vent grille lines */}
        <line x1="37.3" y1="43" x2="39.2" y2="43" stroke="#546e7a" strokeWidth="0.2"/>
        <line x1="37.3" y1="43.5" x2="39.2" y2="43.5" stroke="#546e7a" strokeWidth="0.2"/>
        <line x1="37.3" y1="44" x2="39.2" y2="44" stroke="#546e7a" strokeWidth="0.2"/>
        <line x1="40.8" y1="43" x2="42.7" y2="43" stroke="#546e7a" strokeWidth="0.2"/>
        <line x1="40.8" y1="43.5" x2="42.7" y2="43.5" stroke="#546e7a" strokeWidth="0.2"/>
        <line x1="40.8" y1="44" x2="42.7" y2="44" stroke="#546e7a" strokeWidth="0.2"/>

        {/* Machine pistons/pipes */}
        <rect x="38" y="38" width="1.5" height="4" rx="0.5" fill="#607d8b" className="wp-machine-piston"/>
        <rect x="48" y="38" width="1.5" height="4" rx="0.5" fill="#607d8b"/>
        <rect x="43" y="37" width="1.5" height="5" rx="0.5" fill="#78909c"/>

        {/* Pipe connecting tops */}
        <path d="M38.7,38 Q43.7,36 48.7,38" stroke="#90a4ae" strokeWidth="0.8" fill="none" strokeLinecap="round"/>

        {/* Warning light on machine */}
        <circle cx="44" cy="37.5" r="1" fill="#ffeb3b" filter="url(#wp-glow)" opacity="0.9"/>
        <circle cx="44" cy="37.5" r="0.5" fill="#fff"/>

        {/* === PERSON 1 on boogie board (left area) === */}
        <g className="wp-rider1" filter="url(#wp-shadow)">
          {/* Boogie board */}
          <ellipse cx="30" cy="54" rx="4" ry="1.5" fill="url(#wp-board1)"/>
          <ellipse cx="30" cy="54" rx="3.2" ry="1" fill="none" stroke="#ffcc80" strokeWidth="0.3"/>
          {/* Body lying prone on board */}
          <ellipse cx="30" cy="53.2" rx="2.5" ry="1.2" fill="#42a5f5"/>
          {/* Head */}
          <circle cx="28" cy="52.5" r="1.5" fill="url(#wp-skin1)"/>
          {/* Hair */}
          <path d="M27,51.5 Q28,50.5 29.2,51.3" fill="#5d4037" stroke="none"/>
          {/* Arms in water */}
          <path d="M28.5,53.5 L27,55.5" stroke="url(#wp-skin1)" strokeWidth="0.8" strokeLinecap="round"/>
          <path d="M31.5,53 L33,55" stroke="url(#wp-skin1)" strokeWidth="0.8" strokeLinecap="round"/>
          {/* Smile */}
          <path d="M27.5,53 Q28,53.4 28.5,53" stroke="#5d4037" strokeWidth="0.25" fill="none"/>
          {/* Eyes */}
          <circle cx="27.5" cy="52.2" r="0.3" fill="#1a1a1a"/>
          <circle cx="28.5" cy="52.2" r="0.3" fill="#1a1a1a"/>
        </g>

        {/* === PERSON 2 on boogie board (right area) === */}
        <g className="wp-rider2" filter="url(#wp-shadow)">
          {/* Boogie board */}
          <ellipse cx="55" cy="51" rx="3.8" ry="1.4" fill="url(#wp-board2)"/>
          <ellipse cx="55" cy="51" rx="3" ry="0.9" fill="none" stroke="#ce93d8" strokeWidth="0.3"/>
          {/* Body lying prone */}
          <ellipse cx="55" cy="50.3" rx="2.3" ry="1.1" fill="#66bb6a"/>
          {/* Head */}
          <circle cx="53.2" cy="49.6" r="1.4" fill="url(#wp-skin2)"/>
          {/* Hair */}
          <path d="M52.2,48.8 Q53.2,48 54.3,48.6" fill="#1a1a1a" stroke="none"/>
          {/* Arms */}
          <path d="M53.8,50.5 L52.5,52.2" stroke="url(#wp-skin2)" strokeWidth="0.7" strokeLinecap="round"/>
          <path d="M56.2,50.2 L57.5,52" stroke="url(#wp-skin2)" strokeWidth="0.7" strokeLinecap="round"/>
          {/* Face */}
          <circle cx="52.7" cy="49.4" r="0.25" fill="#fff"/>
          <circle cx="53.6" cy="49.4" r="0.25" fill="#fff"/>
          <path d="M52.5,50.1 Q53.2,50.5 53.8,50.1" stroke="#fff" strokeWidth="0.2" fill="none"/>
        </g>

        {/* === PERSON 3 standing at edge (watching) === */}
        <g filter="url(#wp-shadow)">
          {/* Legs */}
          <rect x="62" y="52" width="1.2" height="4" rx="0.4" fill="#1565c0"/>
          <rect x="64" y="52" width="1.2" height="4" rx="0.4" fill="#1565c0"/>
          {/* Body (torso) */}
          <rect x="61.5" y="48" width="4" height="4.5" rx="1.5" fill="#ef5350"/>
          {/* Head */}
          <circle cx="63.5" cy="46.5" r="1.8" fill="url(#wp-skin1)"/>
          {/* Hair */}
          <path d="M61.8,46 Q63.5,44.5 65.2,46" fill="#f9a825"/>
          {/* Sunglasses */}
          <rect x="62.3" y="46" width="1" height="0.7" rx="0.3" fill="#212121"/>
          <rect x="63.8" y="46" width="1" height="0.7" rx="0.3" fill="#212121"/>
          <line x1="63.3" y1="46.3" x2="63.8" y2="46.3" stroke="#212121" strokeWidth="0.15"/>
          {/* Arm pointing at pool */}
          <path d="M61.5,49.5 L59.5,51" stroke="url(#wp-skin1)" strokeWidth="0.9" strokeLinecap="round"/>
          <path d="M65.5,49.5 L67,48.5" stroke="url(#wp-skin1)" strokeWidth="0.9" strokeLinecap="round"/>
          {/* Towel draped over arm */}
          <path d="M67,48.5 L68,49 L67.5,50.5 L66.5,50" fill="#fff176" opacity="0.8"/>
        </g>

        {/* === SPLASH EFFECTS === */}
        <g className="wp-splash1" filter="url(#wp-soft)">
          <circle cx="26" cy="51.5" r="0.8" fill="url(#wp-splash-g)"/>
          <circle cx="27.5" cy="50.5" r="0.5" fill="#ffffff" opacity="0.7"/>
          <circle cx="25" cy="50.8" r="0.4" fill="#ffffff" opacity="0.5"/>
        </g>
        <g className="wp-splash2" filter="url(#wp-soft)">
          <circle cx="57" cy="48.5" r="0.7" fill="url(#wp-splash-g)"/>
          <circle cx="58.5" cy="48" r="0.4" fill="#ffffff" opacity="0.6"/>
          <circle cx="56" cy="47.8" r="0.35" fill="#ffffff" opacity="0.5"/>
        </g>

        {/* === POOL LANE LINES (graduated depth) === */}
        <line x1="32" y1="47.5" x2="40" y2="60" stroke="#ffffff" strokeWidth="0.2" opacity="0.25" strokeDasharray="1 1"/>
        <line x1="45" y1="45" x2="45" y2="62" stroke="#ffffff" strokeWidth="0.2" opacity="0.2" strokeDasharray="1 1"/>
        <line x1="58" y1="47.5" x2="50" y2="60" stroke="#ffffff" strokeWidth="0.2" opacity="0.25" strokeDasharray="1 1"/>

        {/* === POOL LADDER (left side) === */}
        <g filter="url(#wp-shadow)">
          <rect x="19.5" y="49" width="0.6" height="6" rx="0.2" fill="#bdbdbd"/>
          <rect x="22.5" y="49" width="0.6" height="6" rx="0.2" fill="#bdbdbd"/>
          <rect x="19.5" y="50.5" width="3.6" height="0.5" rx="0.2" fill="#e0e0e0"/>
          <rect x="19.5" y="52" width="3.6" height="0.5" rx="0.2" fill="#e0e0e0"/>
          <rect x="19.5" y="53.5" width="3.6" height="0.5" rx="0.2" fill="#e0e0e0"/>
        </g>

        {/* === SAFETY SIGN near ladder === */}
        <g filter="url(#wp-shadow)">
          <rect x="16" y="48" width="0.5" height="5" fill="#757575"/>
          <rect x="14.5" y="47" width="3.5" height="2.5" rx="0.3" fill="#fff9c4"/>
          <text x="16.25" y="48.2" fontSize="0.8" fontWeight="bold" fill="#d32f2f" textAnchor="middle">NO</text>
          <text x="16.25" y="49.1" fontSize="0.7" fill="#d32f2f" textAnchor="middle">DIVING</text>
        </g>

        {/* Water surface sheen/reflection highlights */}
        <ellipse cx="38" cy="53" rx="6" ry="2" fill="#ffffff" opacity="0.08"/>
        <ellipse cx="52" cy="49" rx="4" ry="1.5" fill="#ffffff" opacity="0.06"/>
        <ellipse cx="45" cy="57" rx="5" ry="1.8" fill="#ffffff" opacity="0.05"/>
      </svg>
    </div>
  )
}
