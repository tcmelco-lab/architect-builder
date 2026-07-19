// CarouselScene.jsx
// Animated CSS classes:
//   .c-spin       — rotation of the carousel top/horses group
//   .c-horse1     — bobbing animation for horse 1
//   .c-horse2     — bobbing animation for horse 2
//   .c-horse3     — bobbing animation for horse 3
//   .c-lights     — blinking rim lights
//   .c-child1     — child character waving
//   .c-child2     — child character approaching

export default function CarouselScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="c-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="crs-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="crs-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="crs-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="crs-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="crs-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="crs-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Carousel base gradients */}
          <linearGradient id="crs-base-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8d44d"/>
            <stop offset="100%" stopColor="#c9a832"/>
          </linearGradient>
          <linearGradient id="crs-base-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b8922a"/>
            <stop offset="100%" stopColor="#8a6a1a"/>
          </linearGradient>

          {/* Center column gradient */}
          <linearGradient id="crs-column" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d4a840"/>
            <stop offset="30%" stopColor="#f0d060"/>
            <stop offset="70%" stopColor="#d4a840"/>
            <stop offset="100%" stopColor="#aa8030"/>
          </linearGradient>

          {/* Conical top gradient */}
          <linearGradient id="crs-top-red" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e84040"/>
            <stop offset="100%" stopColor="#c02828"/>
          </linearGradient>
          <linearGradient id="crs-top-white" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#e8e0d8"/>
          </linearGradient>

          {/* Horse gradients */}
          <linearGradient id="crs-horse-white" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#d8d0c8"/>
          </linearGradient>
          <linearGradient id="crs-horse-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0c040"/>
            <stop offset="100%" stopColor="#c89820"/>
          </linearGradient>
          <linearGradient id="crs-horse-pink" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0a0c0"/>
            <stop offset="100%" stopColor="#d07090"/>
          </linearGradient>

          {/* Pole gradient */}
          <linearGradient id="crs-pole" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#c0a030"/>
            <stop offset="40%" stopColor="#f0d860"/>
            <stop offset="100%" stopColor="#a08020"/>
          </linearGradient>

          {/* Mirror panel gradient */}
          <linearGradient id="crs-mirror" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a8e0f8"/>
            <stop offset="50%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#88c8e8"/>
          </linearGradient>

          {/* Child character gradients */}
          <linearGradient id="crs-kid1-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5088d0"/>
            <stop offset="100%" stopColor="#3868a8"/>
          </linearGradient>
          <linearGradient id="crs-kid2-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e06080"/>
            <stop offset="100%" stopColor="#c04060"/>
          </linearGradient>
          <radialGradient id="crs-skin" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#fde0c8"/>
            <stop offset="100%" stopColor="#e8b890"/>
          </radialGradient>

          {/* Rim light color */}
          <radialGradient id="crs-light-bulb" cx="0.5" cy="0.5">
            <stop offset="0%" stopColor="#ffffa0"/>
            <stop offset="60%" stopColor="#ffdd40"/>
            <stop offset="100%" stopColor="#ff9900"/>
          </radialGradient>
        </defs>

        {/* === ISOMETRIC PLATFORM === */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#crs-grass-top)" filter="url(#crs-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#crs-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#crs-grass-right)"/>

        {/* === CAROUSEL BASE (ornate octagonal platform) === */}
        {/* Base top face - ellipse for isometric look */}
        <ellipse cx="45" cy="56" rx="18" ry="8" fill="url(#crs-base-top)" filter="url(#crs-shadow)"/>
        {/* Base side face */}
        <path d="M27,56 Q27,59 45,62 Q63,59 63,56 L63,58 Q63,61 45,64 Q27,61 27,58 Z" fill="url(#crs-base-side)"/>
        {/* Decorative trim on base */}
        <ellipse cx="45" cy="56" rx="18" ry="8" fill="none" stroke="#aa8020" strokeWidth="0.5"/>
        <ellipse cx="45" cy="56" rx="16" ry="7" fill="none" stroke="#c8a838" strokeWidth="0.3"/>

        {/* === CENTER COLUMN === */}
        <rect x="43.5" y="28" width="3" height="28" fill="url(#crs-column)" filter="url(#crs-shadow)"/>
        {/* Column decorative bands */}
        <rect x="43" y="30" width="4" height="1.5" rx="0.5" fill="#e8c040"/>
        <rect x="43" y="34" width="4" height="1" rx="0.3" fill="#d0a830"/>
        <rect x="43" y="38" width="4" height="1" rx="0.3" fill="#d0a830"/>
        <rect x="43" y="42" width="4" height="1" rx="0.3" fill="#d0a830"/>

        {/* Mirror panels on center column */}
        <rect x="43.8" y="46" width="2.4" height="4" rx="0.4" fill="url(#crs-mirror)" stroke="#b89828" strokeWidth="0.3"/>
        <rect x="43.8" y="35.5" width="2.4" height="3" rx="0.4" fill="url(#crs-mirror)" stroke="#b89828" strokeWidth="0.3"/>
        {/* Mirror reflections */}
        <line x1="44.2" y1="46.5" x2="44.8" y2="49" stroke="rgba(255,255,255,0.6)" strokeWidth="0.3"/>
        <line x1="44.2" y1="36" x2="44.8" y2="38" stroke="rgba(255,255,255,0.6)" strokeWidth="0.3"/>

        {/* === CONICAL TOP (striped) === */}
        {/* Main cone shape */}
        <polygon points="45,12 27,30 63,30" fill="url(#crs-top-red)"/>
        {/* Stripes on cone - alternating red and white wedges */}
        <path d="M45,12 L30,30 L33,30 Z" fill="url(#crs-top-white)" opacity="0.9"/>
        <path d="M45,12 L36,30 L39,30 Z" fill="url(#crs-top-white)" opacity="0.9"/>
        <path d="M45,12 L42,30 L45,30 Z" fill="url(#crs-top-white)" opacity="0.9"/>
        <path d="M45,12 L48,30 L51,30 Z" fill="url(#crs-top-white)" opacity="0.9"/>
        <path d="M45,12 L54,30 L57,30 Z" fill="url(#crs-top-white)" opacity="0.9"/>
        <path d="M45,12 L60,30 L63,30 Z" fill="url(#crs-top-white)" opacity="0.9"/>

        {/* Cone bottom rim (ellipse for 3D effect) */}
        <ellipse cx="45" cy="30" rx="18" ry="4" fill="none" stroke="#aa2020" strokeWidth="0.8"/>
        <ellipse cx="45" cy="30.5" rx="18" ry="4" fill="url(#crs-base-side)" opacity="0.3"/>

        {/* Cone finial on top */}
        <circle cx="45" cy="11" r="1.5" fill="#f0d040" stroke="#c8a020" strokeWidth="0.4"/>
        <circle cx="45" cy="11" r="0.6" fill="#fff8a0"/>

        {/* Flag at top */}
        <line x1="45" y1="8" x2="45" y2="11" stroke="#aa8020" strokeWidth="0.5"/>
        <polygon points="45,8 49,9 45,10" fill="#e84040" opacity="0.9"/>

        {/* === RIM LIGHTS === */}
        <g className="c-lights" filter="url(#crs-glow)">
          <circle cx="27" cy="30" r="0.9" fill="url(#crs-light-bulb)"/>
          <circle cx="30" cy="28.5" r="0.9" fill="url(#crs-light-bulb)"/>
          <circle cx="33.5" cy="27.5" r="0.9" fill="url(#crs-light-bulb)"/>
          <circle cx="37" cy="26.8" r="0.9" fill="url(#crs-light-bulb)"/>
          <circle cx="40.5" cy="26.3" r="0.9" fill="url(#crs-light-bulb)"/>
          <circle cx="44.5" cy="26" r="0.9" fill="url(#crs-light-bulb)"/>
          <circle cx="48.5" cy="26.3" r="0.9" fill="url(#crs-light-bulb)"/>
          <circle cx="52" cy="26.8" r="0.9" fill="url(#crs-light-bulb)"/>
          <circle cx="55.5" cy="27.5" r="0.9" fill="url(#crs-light-bulb)"/>
          <circle cx="59" cy="28.5" r="0.9" fill="url(#crs-light-bulb)"/>
          <circle cx="62.5" cy="30" r="0.9" fill="url(#crs-light-bulb)"/>
        </g>

        {/* === POLES WITH HORSES === */}

        {/* Horse 1 - left side (white horse) */}
        <g className="c-horse1">
          <line x1="35" y1="31" x2="35" y2="53" stroke="url(#crs-pole)" strokeWidth="1"/>
          {/* Horse body */}
          <ellipse cx="35" cy="43" rx="3.5" ry="2" fill="url(#crs-horse-white)" filter="url(#crs-shadow)"/>
          {/* Horse head */}
          <ellipse cx="32" cy="41" rx="1.5" ry="1.2" fill="url(#crs-horse-white)"/>
          <ellipse cx="31.2" cy="40.5" rx="0.8" ry="0.6" fill="#e8ddd0"/>
          {/* Ear */}
          <polygon points="32,39.8 32.5,38.8 33,39.8" fill="#e0d4c8"/>
          {/* Eye */}
          <circle cx="31.5" cy="40.8" r="0.3" fill="#222"/>
          {/* Mane */}
          <path d="M33,40 Q33.5,41 33,42 Q33.5,43 33,44" stroke="#c8a860" strokeWidth="0.6" fill="none"/>
          {/* Legs */}
          <line x1="33.5" y1="44.5" x2="33" y2="47" stroke="#d8d0c8" strokeWidth="0.8" strokeLinecap="round"/>
          <line x1="36.5" y1="44.5" x2="37" y2="47" stroke="#d8d0c8" strokeWidth="0.8" strokeLinecap="round"/>
          {/* Saddle */}
          <ellipse cx="35" cy="42.5" rx="2" ry="1.2" fill="url(#crs-horse-gold)"/>
          {/* Tail */}
          <path d="M38.5,43 Q39.5,44 39,45.5" stroke="#c8a860" strokeWidth="0.7" fill="none" strokeLinecap="round"/>
        </g>

        {/* Horse 2 - center-right (pink horse) */}
        <g className="c-horse2">
          <line x1="52" y1="31" x2="52" y2="53" stroke="url(#crs-pole)" strokeWidth="1"/>
          {/* Horse body */}
          <ellipse cx="52" cy="45" rx="3.2" ry="1.8" fill="url(#crs-horse-pink)" filter="url(#crs-shadow)"/>
          {/* Horse head */}
          <ellipse cx="49.5" cy="43.5" rx="1.4" ry="1.1" fill="url(#crs-horse-pink)"/>
          <ellipse cx="48.8" cy="43" rx="0.7" ry="0.5" fill="#e890b0"/>
          {/* Ear */}
          <polygon points="49.5,42.3 50,41.4 50.5,42.3" fill="#d88098"/>
          {/* Eye */}
          <circle cx="49" cy="43.2" r="0.3" fill="#222"/>
          {/* Mane */}
          <path d="M50.5,42.5 Q51,43.5 50.5,44.5 Q51,45.5 50.5,46" stroke="#e0a0c0" strokeWidth="0.5" fill="none"/>
          {/* Legs */}
          <line x1="50.5" y1="46.5" x2="50" y2="49" stroke="#d88098" strokeWidth="0.7" strokeLinecap="round"/>
          <line x1="53.5" y1="46.5" x2="54" y2="49" stroke="#d88098" strokeWidth="0.7" strokeLinecap="round"/>
          {/* Saddle */}
          <ellipse cx="52" cy="44.5" rx="1.8" ry="1.1" fill="url(#crs-horse-gold)"/>
          {/* Tail */}
          <path d="M55,45 Q56,46 55.5,47.5" stroke="#e0a0c0" strokeWidth="0.6" fill="none" strokeLinecap="round"/>
        </g>

        {/* Horse 3 - far right (partially visible, gold horse) */}
        <g className="c-horse3">
          <line x1="59" y1="32" x2="59" y2="52" stroke="url(#crs-pole)" strokeWidth="0.8"/>
          {/* Horse body (slightly smaller - farther away) */}
          <ellipse cx="59" cy="44" rx="2.8" ry="1.5" fill="url(#crs-horse-gold)" filter="url(#crs-shadow)"/>
          {/* Horse head */}
          <ellipse cx="57" cy="42.5" rx="1.2" ry="0.9" fill="url(#crs-horse-gold)"/>
          {/* Eye */}
          <circle cx="56.6" cy="42.3" r="0.25" fill="#222"/>
          {/* Legs */}
          <line x1="57.8" y1="45.2" x2="57.5" y2="47.5" stroke="#c89820" strokeWidth="0.6" strokeLinecap="round"/>
          <line x1="60.2" y1="45.2" x2="60.5" y2="47.5" stroke="#c89820" strokeWidth="0.6" strokeLinecap="round"/>
          {/* Saddle */}
          <ellipse cx="59" cy="43.5" rx="1.6" ry="1" fill="#e84040"/>
          {/* Mane */}
          <path d="M58,41.5 Q58.3,42.5 57.8,43.5" stroke="#aa7818" strokeWidth="0.5" fill="none"/>
        </g>

        {/* === ADDITIONAL DECORATIVE ELEMENTS === */}

        {/* Scalloped trim hanging from roof rim */}
        <path d="M28,31 Q29.5,33 31,31 Q32.5,33 34,31 Q35.5,33 37,31 Q38.5,33 40,31 Q41.5,33 43,31 Q44.5,33 46,31 Q47.5,33 49,31 Q50.5,33 52,31 Q53.5,33 55,31 Q56.5,33 58,31 Q59.5,33 61,31" fill="none" stroke="#e84040" strokeWidth="0.6" opacity="0.8"/>

        {/* Ornamental trim on base */}
        <path d="M30,57.5 Q32,56.5 34,57.5 Q36,56.5 38,57.5 Q40,56.5 42,57.5 Q44,56.5 46,57.5 Q48,56.5 50,57.5 Q52,56.5 54,57.5 Q56,56.5 58,57.5 Q60,56.5 62,57.5" fill="none" stroke="#c8a020" strokeWidth="0.4" opacity="0.7"/>

        {/* === CHILD CHARACTER 1 (watching, left side) === */}
        <g className="c-child1" filter="url(#crs-shadow)">
          {/* Shadow on ground */}
          <ellipse cx="18" cy="62" rx="2.5" ry="0.8" fill="rgba(0,0,0,0.12)"/>
          {/* Body */}
          <rect x="16.5" y="57" width="3" height="5" rx="1.5" fill="url(#crs-kid1-body)"/>
          {/* Head */}
          <circle cx="18" cy="55.5" r="2.2" fill="url(#crs-skin)"/>
          {/* Hair */}
          <path d="M16,54.5 Q16,53 18,52.8 Q20,53 20,54.5" fill="#4a3020"/>
          {/* Eyes */}
          <circle cx="17.3" cy="55.5" r="0.4" fill="#222"/>
          <circle cx="18.7" cy="55.5" r="0.4" fill="#222"/>
          {/* Happy mouth */}
          <path d="M17.2,56.5 Q18,57.2 18.8,56.5" fill="none" stroke="#c06040" strokeWidth="0.3"/>
          {/* Waving arm */}
          <path d="M19.5,57.5 Q21,56 21.5,54" stroke="url(#crs-kid1-body)" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
          {/* Hand */}
          <circle cx="21.5" cy="53.8" r="0.7" fill="url(#crs-skin)"/>
          {/* Other arm */}
          <path d="M16.5,58 L15.5,59.5" stroke="url(#crs-kid1-body)" strokeWidth="1" strokeLinecap="round" fill="none"/>
          {/* Legs */}
          <line x1="17.2" y1="62" x2="17" y2="64" stroke="#444488" strokeWidth="1" strokeLinecap="round"/>
          <line x1="18.8" y1="62" x2="19" y2="64" stroke="#444488" strokeWidth="1" strokeLinecap="round"/>
          {/* Shoes */}
          <ellipse cx="17" cy="64.3" rx="0.8" ry="0.4" fill="#333"/>
          <ellipse cx="19" cy="64.3" rx="0.8" ry="0.4" fill="#333"/>
        </g>

        {/* === CHILD CHARACTER 2 (approaching from right) === */}
        <g className="c-child2" filter="url(#crs-shadow)">
          {/* Shadow on ground */}
          <ellipse cx="72" cy="58" rx="2.2" ry="0.7" fill="rgba(0,0,0,0.12)"/>
          {/* Body */}
          <rect x="70.5" y="53" width="3" height="4.5" rx="1.5" fill="url(#crs-kid2-body)"/>
          {/* Head */}
          <circle cx="72" cy="51.5" r="2" fill="url(#crs-skin)"/>
          {/* Hair (pigtails) */}
          <path d="M70.2,50.5 Q70,49.5 72,49.3 Q74,49.5 73.8,50.5" fill="#5a2818"/>
          <circle cx="70.2" cy="50.8" r="0.7" fill="#5a2818"/>
          <circle cx="73.8" cy="50.8" r="0.7" fill="#5a2818"/>
          {/* Eyes */}
          <circle cx="71.3" cy="51.5" r="0.35" fill="#222"/>
          <circle cx="72.7" cy="51.5" r="0.35" fill="#222"/>
          {/* Excited open mouth */}
          <ellipse cx="72" cy="52.5" rx="0.5" ry="0.4" fill="#c04040"/>
          {/* Arms reaching forward */}
          <path d="M70.5,54 Q69,53.5 68.5,53" stroke="url(#crs-kid2-body)" strokeWidth="1" strokeLinecap="round" fill="none"/>
          <path d="M73.5,54 Q74,53.5 74.5,54.5" stroke="url(#crs-kid2-body)" strokeWidth="1" strokeLinecap="round" fill="none"/>
          {/* Hands */}
          <circle cx="68.5" cy="52.8" r="0.6" fill="url(#crs-skin)"/>
          {/* Legs */}
          <line x1="71.2" y1="57.5" x2="71" y2="59.5" stroke="#554488" strokeWidth="0.9" strokeLinecap="round"/>
          <line x1="72.8" y1="57.5" x2="73.2" y2="59.5" stroke="#554488" strokeWidth="0.9" strokeLinecap="round"/>
          {/* Shoes */}
          <ellipse cx="71" cy="59.8" rx="0.7" ry="0.35" fill="#444"/>
          <ellipse cx="73.2" cy="59.8" rx="0.7" ry="0.35" fill="#444"/>
        </g>

        {/* === GROUND DETAILS === */}
        {/* Small flowers/grass tufts on platform */}
        <g opacity="0.7">
          <circle cx="14" cy="57" r="0.5" fill="#ff8888"/>
          <circle cx="13.5" cy="57.3" r="0.4" fill="#ff6666"/>
          <path d="M13.8,57.5 L13.8,58.5" stroke="#4a8030" strokeWidth="0.3"/>
        </g>
        <g opacity="0.7">
          <circle cx="76" cy="54" r="0.4" fill="#ffaa44"/>
          <circle cx="76.4" cy="54.2" r="0.35" fill="#ff8822"/>
          <path d="M76.2,54.4 L76.2,55.3" stroke="#4a8030" strokeWidth="0.25"/>
        </g>
        <g opacity="0.6">
          <path d="M24,63 Q24.3,62 24.6,63" stroke="#5aaa40" strokeWidth="0.3" fill="none"/>
          <path d="M24.3,63 Q24.6,61.8 24.9,63" stroke="#4a9030" strokeWidth="0.3" fill="none"/>
        </g>
        <g opacity="0.6">
          <path d="M65,60 Q65.3,59 65.6,60" stroke="#5aaa40" strokeWidth="0.3" fill="none"/>
          <path d="M65.3,60 Q65.6,58.8 65.9,60" stroke="#4a9030" strokeWidth="0.3" fill="none"/>
        </g>

        {/* Ticket on the ground */}
        <g filter="url(#crs-shadow)">
          <rect x="25" y="64" width="3" height="1.8" rx="0.3" fill="#fff8e0" transform="rotate(-10,26.5,65)"/>
          <line x1="25.5" y1="64.5" x2="27.5" y2="64.2" stroke="#cc4040" strokeWidth="0.2" transform="rotate(-10,26.5,65)"/>
          <line x1="25.5" y1="65" x2="27" y2="64.7" stroke="#cc4040" strokeWidth="0.15" transform="rotate(-10,26.5,65)"/>
        </g>
      </svg>
    </div>
  );
}
