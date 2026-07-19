// DivingBoardScene.jsx
// Animatable CSS classes:
//   .db-diver        — the diver mid-jump (translate/rotate for dive arc)
//   .db-splash1      — first splash ring (scale/opacity pulse)
//   .db-splash2      — second splash ring (scale/opacity pulse, delayed)
//   .db-splash3      — third splash ring (scale/opacity pulse, delayed more)
//   .db-water-ripple — subtle water surface ripple
//   .db-wave         — gentle wave motion on pool surface

export default function DivingBoardScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="db-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="db-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="db-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="db-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="db-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="db-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="db-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Pool water gradients */}
          <linearGradient id="db-water-top" x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor="#4fc3f7"/>
            <stop offset="40%" stopColor="#29b6f6"/>
            <stop offset="100%" stopColor="#0288d1"/>
          </linearGradient>
          <linearGradient id="db-water-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0277bd"/>
            <stop offset="100%" stopColor="#01579b"/>
          </linearGradient>
          <linearGradient id="db-water-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#015a8e"/>
            <stop offset="100%" stopColor="#003f6b"/>
          </linearGradient>

          {/* Tower/platform structure */}
          <linearGradient id="db-tower-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b0bec5"/>
            <stop offset="50%" stopColor="#90a4ae"/>
            <stop offset="100%" stopColor="#78909c"/>
          </linearGradient>
          <linearGradient id="db-tower-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#78909c"/>
            <stop offset="100%" stopColor="#546e7a"/>
          </linearGradient>
          <linearGradient id="db-tower-top" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#cfd8dc"/>
            <stop offset="100%" stopColor="#b0bec5"/>
          </linearGradient>

          {/* Diving board gradients */}
          <linearGradient id="db-board-top" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#e8e0d0"/>
            <stop offset="50%" stopColor="#f5f0e8"/>
            <stop offset="100%" stopColor="#ddd5c5"/>
          </linearGradient>
          <linearGradient id="db-board-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c8bfb0"/>
            <stop offset="100%" stopColor="#a09888"/>
          </linearGradient>

          {/* Ladder gradient */}
          <linearGradient id="db-ladder" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9e9e9e"/>
            <stop offset="50%" stopColor="#e0e0e0"/>
            <stop offset="100%" stopColor="#9e9e9e"/>
          </linearGradient>

          {/* Diver body gradient */}
          <linearGradient id="db-skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffcc99"/>
            <stop offset="100%" stopColor="#e6a870"/>
          </linearGradient>
          <linearGradient id="db-suit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e53935"/>
            <stop offset="100%" stopColor="#b71c1c"/>
          </linearGradient>

          {/* Pool edge/tile */}
          <linearGradient id="db-tile" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eceff1"/>
            <stop offset="100%" stopColor="#cfd8dc"/>
          </linearGradient>

          {/* Splash gradient */}
          <radialGradient id="db-splash-g" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="rgba(255,255,255,0.8)"/>
            <stop offset="60%" stopColor="rgba(179,229,252,0.5)"/>
            <stop offset="100%" stopColor="rgba(79,195,247,0)"/>
          </radialGradient>
        </defs>

        {/* === ISOMETRIC PLATFORM === */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#db-grass-top)" filter="url(#db-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#db-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#db-grass-right)"/>

        {/* === POOL (isometric diamond inset on platform) === */}
        {/* Pool tile border */}
        <polygon points="45,64 70,53 45,48 20,53" fill="url(#db-tile)" filter="url(#db-shadow)"/>
        {/* Pool water surface */}
        <polygon points="45,63 68,52.5 45,49 22,52.5" fill="url(#db-water-top)" className="db-wave"/>
        {/* Pool front face */}
        <polygon points="22,52.5 45,63 45,66 22,55.5" fill="url(#db-water-front)"/>
        {/* Pool right face */}
        <polygon points="68,52.5 45,63 45,66 68,55.5" fill="url(#db-water-side)"/>

        {/* Pool lane lines */}
        <line x1="35" y1="56" x2="55" y2="50" stroke="rgba(255,255,255,0.2)" strokeWidth="0.3"/>
        <line x1="38" y1="57.5" x2="58" y2="51.5" stroke="rgba(255,255,255,0.15)" strokeWidth="0.3"/>
        <line x1="32" y1="54.5" x2="52" y2="48.5" stroke="rgba(255,255,255,0.15)" strokeWidth="0.3"/>

        {/* Water ripple/reflection highlights */}
        <ellipse cx="40" cy="55" rx="3" ry="1" fill="rgba(255,255,255,0.12)" className="db-water-ripple"/>
        <ellipse cx="52" cy="52" rx="2" ry="0.7" fill="rgba(255,255,255,0.1)"/>
        <ellipse cx="35" cy="53" rx="1.5" ry="0.5" fill="rgba(255,255,255,0.08)"/>

        {/* === DIVING TOWER (tall structure, left side of pool) === */}
        {/* Tower base — front face */}
        <rect x="15" y="35" width="6" height="28" fill="url(#db-tower-front)" filter="url(#db-shadow)"/>
        {/* Tower base — side face */}
        <polygon points="21,35 25,33 25,61 21,63" fill="url(#db-tower-side)"/>
        {/* Tower base — top face */}
        <polygon points="15,35 19,33 25,33 21,35" fill="url(#db-tower-top)"/>

        {/* === LADDER (on front face of tower) === */}
        {/* Left rail */}
        <rect x="16.2" y="38" width="0.6" height="24" rx="0.2" fill="url(#db-ladder)"/>
        {/* Right rail */}
        <rect x="19.2" y="38" width="0.6" height="24" rx="0.2" fill="url(#db-ladder)"/>
        {/* Rungs */}
        <rect x="16.2" y="40" width="3.6" height="0.6" rx="0.2" fill="#bbb"/>
        <rect x="16.2" y="43" width="3.6" height="0.6" rx="0.2" fill="#bbb"/>
        <rect x="16.2" y="46" width="3.6" height="0.6" rx="0.2" fill="#bbb"/>
        <rect x="16.2" y="49" width="3.6" height="0.6" rx="0.2" fill="#bbb"/>
        <rect x="16.2" y="52" width="3.6" height="0.6" rx="0.2" fill="#bbb"/>
        <rect x="16.2" y="55" width="3.6" height="0.6" rx="0.2" fill="#bbb"/>
        <rect x="16.2" y="58" width="3.6" height="0.6" rx="0.2" fill="#bbb"/>

        {/* === 1m BOARD (lower level) === */}
        {/* Board support bracket */}
        <rect x="20" y="50" width="2" height="1.5" rx="0.3" fill="#78909c"/>
        {/* Board top face */}
        <polygon points="22,49.5 34,49.5 34,50.5 22,50.5" fill="url(#db-board-top)"/>
        {/* Board front face */}
        <polygon points="22,50.5 34,50.5 34,51.2 22,51.2" fill="url(#db-board-front)"/>
        {/* Board texture lines */}
        <line x1="24" y1="50" x2="32" y2="50" stroke="rgba(0,0,0,0.06)" strokeWidth="0.2"/>
        {/* 1m label */}
        <text x="16" y="52" fontSize="2" fill="#455a64" fontFamily="sans-serif" fontWeight="bold">1m</text>

        {/* === 3m BOARD (upper level) === */}
        {/* Board support bracket */}
        <rect x="20" y="36" width="2" height="1.5" rx="0.3" fill="#78909c"/>
        {/* Board top face */}
        <polygon points="22,35.5 36,35.5 36,36.5 22,36.5" fill="url(#db-board-top)" filter="url(#db-shadow)"/>
        {/* Board front face */}
        <polygon points="22,36.5 36,36.5 36,37.3 22,37.3" fill="url(#db-board-front)"/>
        {/* Board texture lines */}
        <line x1="24" y1="36" x2="34" y2="36" stroke="rgba(0,0,0,0.06)" strokeWidth="0.2"/>
        {/* Non-slip grip at end */}
        <rect x="33" y="35.5" width="3" height="1" rx="0.2" fill="#e0d8c8" stroke="#c0b8a8" strokeWidth="0.15"/>
        <line x1="33.5" y1="35.7" x2="33.5" y2="36.3" stroke="rgba(0,0,0,0.1)" strokeWidth="0.2"/>
        <line x1="34.2" y1="35.7" x2="34.2" y2="36.3" stroke="rgba(0,0,0,0.1)" strokeWidth="0.2"/>
        <line x1="34.9" y1="35.7" x2="34.9" y2="36.3" stroke="rgba(0,0,0,0.1)" strokeWidth="0.2"/>
        <line x1="35.6" y1="35.7" x2="35.6" y2="36.3" stroke="rgba(0,0,0,0.1)" strokeWidth="0.2"/>
        {/* 3m label */}
        <text x="16" y="38.5" fontSize="2" fill="#455a64" fontFamily="sans-serif" fontWeight="bold">3m</text>

        {/* Tower top rail / safety railing */}
        <line x1="15" y1="35" x2="15" y2="32" stroke="#90a4ae" strokeWidth="0.6" strokeLinecap="round"/>
        <line x1="21" y1="35" x2="21" y2="32" stroke="#90a4ae" strokeWidth="0.6" strokeLinecap="round"/>
        <line x1="15" y1="32" x2="21" y2="32" stroke="#90a4ae" strokeWidth="0.6" strokeLinecap="round"/>

        {/* === DIVER (mid-jump from 3m board) === */}
        <g className="db-diver" filter="url(#db-shadow)">
          {/* Shadow on water below */}
          <ellipse cx="40" cy="55.5" rx="2" ry="0.7" fill="rgba(0,0,0,0.15)"/>

          {/* Body — red swimsuit */}
          <ellipse cx="38" cy="27" rx="2" ry="3.5" fill="url(#db-suit)"/>

          {/* Head */}
          <circle cx="38" cy="22.5" r="2.2" fill="url(#db-skin)"/>
          {/* Swim cap */}
          <path d="M35.9,22 Q36,20 38,19.8 Q40,20 40.1,22" fill="#1565c0"/>
          {/* Goggles */}
          <ellipse cx="37.2" cy="22.8" rx="0.8" ry="0.6" fill="#263238" opacity="0.8"/>
          <ellipse cx="38.8" cy="22.8" rx="0.8" ry="0.6" fill="#263238" opacity="0.8"/>
          <line x1="35.8" y1="22.5" x2="37" y2="22.6" stroke="#37474f" strokeWidth="0.3"/>
          <line x1="39.6" y1="22.6" x2="40.2" y2="22.5" stroke="#37474f" strokeWidth="0.3"/>

          {/* Arms — stretched up (pike position beginning) */}
          <path d="M36.5,25 Q35,22 34.5,19" stroke="url(#db-skin)" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
          <path d="M39.5,25 Q41,22 41.5,19" stroke="url(#db-skin)" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
          {/* Hands */}
          <circle cx="34.5" cy="18.8" r="0.6" fill="#f0b880"/>
          <circle cx="41.5" cy="18.8" r="0.6" fill="#f0b880"/>

          {/* Legs — together and straight */}
          <path d="M37,30 L36.8,36" stroke="url(#db-skin)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          <path d="M39,30 L39.2,36" stroke="url(#db-skin)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          {/* Pointed feet */}
          <path d="M36.8,36 L36.5,37.5" stroke="#f0b880" strokeWidth="1" strokeLinecap="round"/>
          <path d="M39.2,36 L39.5,37.5" stroke="#f0b880" strokeWidth="1" strokeLinecap="round"/>
        </g>

        {/* === SPLASH RINGS (in pool below diver) === */}
        <ellipse cx="40" cy="54" rx="4" ry="1.5" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="0.5" className="db-splash1"/>
        <ellipse cx="40" cy="54" rx="6" ry="2.2" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.4" className="db-splash2"/>
        <ellipse cx="40" cy="54" rx="8" ry="3" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.3" className="db-splash3"/>

        {/* Water splash droplets */}
        <circle cx="38" cy="52" r="0.4" fill="rgba(179,229,252,0.7)"/>
        <circle cx="42" cy="51.5" r="0.35" fill="rgba(179,229,252,0.6)"/>
        <circle cx="39.5" cy="51" r="0.3" fill="rgba(255,255,255,0.6)"/>
        <circle cx="41" cy="52.5" r="0.25" fill="rgba(179,229,252,0.5)"/>

        {/* === SPECTATOR / PERSON WAITING (on pool deck) === */}
        <g filter="url(#db-shadow)">
          {/* Standing person near pool edge, watching the diver */}
          {/* Body */}
          <rect x="62" y="47" width="3.5" height="5" rx="1.5" fill="#ff8f00"/>
          {/* Head */}
          <circle cx="63.8" cy="45.5" r="1.8" fill="url(#db-skin)"/>
          {/* Hair */}
          <path d="M62.2,45 Q63,43 65,43.5 Q66,44 65.5,45" fill="#4e342e"/>
          {/* Eyes looking up at diver */}
          <circle cx="63.2" cy="45.7" r="0.3" fill="#1a1a1a"/>
          <circle cx="64.4" cy="45.7" r="0.3" fill="#1a1a1a"/>
          {/* Mouth (open, amazed) */}
          <ellipse cx="63.8" cy="46.8" rx="0.5" ry="0.4" fill="#5d4037"/>
          {/* Arms — one pointing up */}
          <path d="M62,48 Q60.5,46 60,44" stroke="#e6a870" strokeWidth="1" strokeLinecap="round" fill="none"/>
          <path d="M65.5,48 Q66.5,49 67,50" stroke="#e6a870" strokeWidth="1" strokeLinecap="round" fill="none"/>
          {/* Legs */}
          <path d="M63,52 L62.5,55.5" stroke="#1565c0" strokeWidth="1.3" strokeLinecap="round"/>
          <path d="M64.5,52 L65,55.5" stroke="#1565c0" strokeWidth="1.3" strokeLinecap="round"/>
          {/* Feet */}
          <ellipse cx="62.5" cy="55.8" rx="1" ry="0.4" fill="#5d4037"/>
          <ellipse cx="65" cy="55.8" rx="1" ry="0.4" fill="#5d4037"/>
        </g>

        {/* === TOWEL draped on railing === */}
        <g>
          <path d="M72,47 Q73,45 74,47 Q75,49 74.5,51" fill="#ab47bc" opacity="0.8"/>
          <path d="M72.2,47.2 Q73,45.5 73.8,47.2" fill="none" stroke="#7b1fa2" strokeWidth="0.3"/>
        </g>

        {/* === SMALL DETAILS === */}
        {/* Pool depth marker on tile edge */}
        <text x="48" y="65" fontSize="1.5" fill="#0277bd" fontFamily="sans-serif">3.5m</text>

        {/* Safety sign on tower */}
        <rect x="15.5" y="42" width="4.5" height="3" rx="0.3" fill="#fff9c4" stroke="#f9a825" strokeWidth="0.3"/>
        <text x="16" y="44" fontSize="1.3" fill="#e65100" fontFamily="sans-serif">!</text>

        {/* Starting block at pool edge (right side) */}
        <polygon points="55,48.5 58,47 60,48 57,49.5" fill="#eceff1" stroke="#90a4ae" strokeWidth="0.3"/>
        <polygon points="55,48.5 57,49.5 57,50.5 55,49.5" fill="#b0bec5"/>
        <polygon points="57,49.5 60,48 60,49 57,50.5" fill="#90a4ae"/>
      </svg>
    </div>
  );
}
