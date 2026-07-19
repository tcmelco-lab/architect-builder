// CabanaScene.jsx — Thatched-roof beach cabana with lounge chairs, tropical drinks, and a character
// Animatable CSS classes:
//   .c-curtain-left, .c-curtain-right — striped curtains that can sway
//   .c-palm-leaf1, .c-palm-leaf2, .c-palm-leaf3 — palm leaves on roof that can rustle
//   .c-drink-straw — straw in drink that can wiggle
//   .c-person-arm — person's arm reaching for drink
//   .c-smoke — steam/condensation rising from cold drink

export default function CabanaScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="c-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="cb-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="cb-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="cb-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="cb-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="cb-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="cb-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Thatch roof gradients */}
          <linearGradient id="cb-thatch-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d4a84a"/>
            <stop offset="30%" stopColor="#c49438"/>
            <stop offset="70%" stopColor="#b08030"/>
            <stop offset="100%" stopColor="#9a6a25"/>
          </linearGradient>
          <linearGradient id="cb-thatch-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a07028"/>
            <stop offset="100%" stopColor="#7a5018"/>
          </linearGradient>
          <linearGradient id="cb-thatch-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8a6020"/>
            <stop offset="100%" stopColor="#604015"/>
          </linearGradient>

          {/* Wooden pole gradient */}
          <linearGradient id="cb-pole" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a07848"/>
            <stop offset="40%" stopColor="#c09060"/>
            <stop offset="100%" stopColor="#7a5a30"/>
          </linearGradient>

          {/* Curtain gradients */}
          <linearGradient id="cb-curtain-white" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="25%" stopColor="#f8f0e8"/>
            <stop offset="50%" stopColor="#ffffff"/>
            <stop offset="75%" stopColor="#f0e8e0"/>
            <stop offset="100%" stopColor="#ffffff"/>
          </linearGradient>
          <linearGradient id="cb-curtain-stripe" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#e85040"/>
            <stop offset="25%" stopColor="#ffffff"/>
            <stop offset="50%" stopColor="#e85040"/>
            <stop offset="75%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#e85040"/>
          </linearGradient>

          {/* Lounge chair gradient */}
          <linearGradient id="cb-chair" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5f0e8"/>
            <stop offset="100%" stopColor="#ddd5c8"/>
          </linearGradient>
          <linearGradient id="cb-chair-frame" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c8a870"/>
            <stop offset="100%" stopColor="#9a7848"/>
          </linearGradient>

          {/* Drink gradients */}
          <linearGradient id="cb-drink-orange" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffb840"/>
            <stop offset="100%" stopColor="#f09020"/>
          </linearGradient>
          <linearGradient id="cb-drink-blue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60d0f0"/>
            <stop offset="100%" stopColor="#30a0d0"/>
          </linearGradient>
          <linearGradient id="cb-glass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0.4)"/>
            <stop offset="50%" stopColor="rgba(255,255,255,0.1)"/>
            <stop offset="100%" stopColor="rgba(255,255,255,0.3)"/>
          </linearGradient>

          {/* Table gradient */}
          <linearGradient id="cb-table-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b89060"/>
            <stop offset="100%" stopColor="#9a7040"/>
          </linearGradient>
          <linearGradient id="cb-table-leg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8a6030"/>
            <stop offset="100%" stopColor="#6a4820"/>
          </linearGradient>

          {/* Palm leaf gradient */}
          <linearGradient id="cb-palm" x1="0" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#4a9a30"/>
            <stop offset="50%" stopColor="#3a8020"/>
            <stop offset="100%" stopColor="#2a6018"/>
          </linearGradient>

          {/* Person skin */}
          <radialGradient id="cb-skin" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#f0c8a0"/>
            <stop offset="100%" stopColor="#d4a070"/>
          </radialGradient>

          {/* Sand/floor */}
          <linearGradient id="cb-sand" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#f5e8c8"/>
            <stop offset="100%" stopColor="#e8d4a8"/>
          </linearGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#cb-grass-top)" filter="url(#cb-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#cb-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#cb-grass-right)"/>

        {/* Sand patch on platform */}
        <polygon points="45,64 70,53 45,47 20,53" fill="url(#cb-sand)" opacity="0.6"/>

        {/* === CABANA STRUCTURE === */}

        {/* Back poles */}
        <rect x="56" y="24" width="2" height="32" rx="0.8" fill="url(#cb-pole)" filter="url(#cb-shadow)"/>
        <rect x="36" y="22" width="2" height="34" rx="0.8" fill="url(#cb-pole)" filter="url(#cb-shadow)"/>

        {/* Back cross beam */}
        <rect x="36" y="24" width="22" height="1.5" rx="0.5" fill="#8a6030"/>

        {/* Lounge chair 1 (back, right side) */}
        <g filter="url(#cb-shadow)">
          {/* Chair frame */}
          <path d="M48,57 L48,55 L55,51 L55,53 Z" fill="url(#cb-chair-frame)"/>
          <path d="M55,51 L55,47 L53,48 L53,53 Z" fill="url(#cb-chair-frame)" opacity="0.8"/>
          {/* Chair cushion */}
          <path d="M48.5,56.5 L48.5,55.5 L54.5,51.5 L54.5,52.5 Z" fill="url(#cb-chair)" rx="0.3"/>
          <path d="M54.5,51.5 L54.5,48 L53.5,48.5 L53.5,52.5 Z" fill="#e8e0d8"/>
          {/* Legs */}
          <line x1="49" y1="57" x2="49" y2="58.5" stroke="#9a7040" strokeWidth="0.8" strokeLinecap="round"/>
          <line x1="54" y1="53" x2="54" y2="54.5" stroke="#9a7040" strokeWidth="0.8" strokeLinecap="round"/>
        </g>

        {/* Lounge chair 2 (front, left side) */}
        <g filter="url(#cb-shadow)">
          {/* Chair frame */}
          <path d="M28,61 L28,59 L35,55 L35,57 Z" fill="url(#cb-chair-frame)"/>
          <path d="M35,55 L35,51 L33,52 L33,57 Z" fill="url(#cb-chair-frame)" opacity="0.8"/>
          {/* Chair cushion */}
          <path d="M28.5,60.5 L28.5,59.5 L34.5,55.5 L34.5,56.5 Z" fill="url(#cb-chair)"/>
          <path d="M34.5,55.5 L34.5,52 L33.5,52.5 L33.5,56.5 Z" fill="#e8e0d8"/>
          {/* Legs */}
          <line x1="29" y1="61" x2="29" y2="62.5" stroke="#9a7040" strokeWidth="0.8" strokeLinecap="round"/>
          <line x1="34" y1="57" x2="34" y2="58.5" stroke="#9a7040" strokeWidth="0.8" strokeLinecap="round"/>
        </g>

        {/* Small table between chairs */}
        <g filter="url(#cb-shadow)">
          {/* Table top - isometric diamond */}
          <polygon points="41,55 46,52.5 41,50 36,52.5" fill="url(#cb-table-top)"/>
          {/* Table front face */}
          <polygon points="36,52.5 41,55 41,56.5 36,54" fill="url(#cb-table-leg)"/>
          {/* Table right face */}
          <polygon points="46,52.5 41,55 41,56.5 46,54" fill="#5a3818"/>
          {/* Table legs */}
          <line x1="37" y1="53.5" x2="37" y2="57" stroke="#6a4820" strokeWidth="0.7" strokeLinecap="round"/>
          <line x1="45" y1="53.5" x2="45" y2="57" stroke="#6a4820" strokeWidth="0.7" strokeLinecap="round"/>
        </g>

        {/* Tropical drinks on table */}
        <g>
          {/* Orange drink */}
          <path d="M39,50 L38.5,52 L40,52 L39.5,50 Z" fill="url(#cb-drink-orange)"/>
          <path d="M39,50 L38.5,52 L40,52 L39.5,50 Z" fill="url(#cb-glass)" opacity="0.4"/>
          <ellipse cx="39.25" cy="50" rx="0.6" ry="0.25" fill="#ffc850"/>
          {/* Orange slice */}
          <circle cx="40" cy="50.5" r="0.5" fill="#ff8020" stroke="#ffaa40" strokeWidth="0.15"/>
          {/* Straw */}
          <line x1="39" y1="48.5" x2="39.3" y2="50.5" stroke="#e84040" strokeWidth="0.3" strokeLinecap="round" className="c-drink-straw"/>

          {/* Blue drink */}
          <path d="M42,49.5 L41.5,51.5 L43,51.5 L42.5,49.5 Z" fill="url(#cb-drink-blue)"/>
          <path d="M42,49.5 L41.5,51.5 L43,51.5 L42.5,49.5 Z" fill="url(#cb-glass)" opacity="0.3"/>
          <ellipse cx="42.25" cy="49.5" rx="0.6" ry="0.25" fill="#70e0ff"/>
          {/* Umbrella */}
          <line x1="42.3" y1="47.5" x2="42.3" y2="50.5" stroke="#804020" strokeWidth="0.2"/>
          <path d="M41,48 Q42.3,47 43.5,48" fill="#ff4080" stroke="none"/>
          {/* Condensation wisps */}
          <circle cx="41.8" cy="47" r="0.4" fill="rgba(255,255,255,0.3)" className="c-smoke"/>
          <circle cx="42.5" cy="46.5" r="0.3" fill="rgba(255,255,255,0.2)" className="c-smoke"/>
        </g>

        {/* Front poles */}
        <rect x="22" y="26" width="2" height="34" rx="0.8" fill="url(#cb-pole)" filter="url(#cb-shadow)"/>
        <rect x="64" y="28" width="2" height="28" rx="0.8" fill="url(#cb-pole)" filter="url(#cb-shadow)"/>

        {/* Front cross beam */}
        <rect x="22" y="28" width="44" height="1.5" rx="0.5" fill="#9a6838"/>

        {/* Striped curtain - left */}
        <g className="c-curtain-left" opacity="0.85">
          <path d="M23,28 Q24,35 23.5,42 Q23,46 24,48 L24,28 Z" fill="url(#cb-curtain-stripe)"/>
          <path d="M24,28 Q25.5,34 25,40 Q24.5,44 25.5,47 L25.5,28 Z" fill="url(#cb-curtain-white)" opacity="0.7"/>
          {/* Curtain folds */}
          <path d="M23.2,32 Q24,33 23.5,35" stroke="rgba(200,50,40,0.3)" strokeWidth="0.2" fill="none"/>
          <path d="M23.5,38 Q24.5,39 24,41" stroke="rgba(200,50,40,0.3)" strokeWidth="0.2" fill="none"/>
        </g>

        {/* Striped curtain - right */}
        <g className="c-curtain-right" opacity="0.85">
          <path d="M65,28 Q64,35 64.5,42 Q65,46 64,48 L64,28 Z" fill="url(#cb-curtain-stripe)"/>
          <path d="M64,28 Q62.5,34 63,40 Q63.5,44 62.5,47 L62.5,28 Z" fill="url(#cb-curtain-white)" opacity="0.7"/>
          {/* Curtain folds */}
          <path d="M64.8,32 Q64,33 64.5,35" stroke="rgba(200,50,40,0.3)" strokeWidth="0.2" fill="none"/>
          <path d="M64.5,38 Q63.5,39 64,41" stroke="rgba(200,50,40,0.3)" strokeWidth="0.2" fill="none"/>
        </g>

        {/* === THATCHED ROOF === */}

        {/* Roof main shape - front face */}
        <polygon points="20,28 45,16 70,28" fill="url(#cb-thatch-front)" filter="url(#cb-shadow)"/>
        {/* Roof right slope */}
        <polygon points="45,16 70,28 72,26 47,14" fill="url(#cb-thatch-side)"/>
        {/* Roof top ridge */}
        <polygon points="45,16 47,14 47,15.5 45,17.5" fill="#c49838"/>

        {/* Thatch texture lines - front face */}
        <line x1="25" y1="27" x2="33" y2="22" stroke="#8a5818" strokeWidth="0.3" opacity="0.4"/>
        <line x1="30" y1="27.5" x2="38" y2="21" stroke="#9a6820" strokeWidth="0.25" opacity="0.35"/>
        <line x1="35" y1="27.8" x2="43" y2="19" stroke="#8a5818" strokeWidth="0.3" opacity="0.4"/>
        <line x1="45" y1="27" x2="47" y2="19" stroke="#9a6820" strokeWidth="0.25" opacity="0.35"/>
        <line x1="50" y1="27.2" x2="50" y2="21" stroke="#8a5818" strokeWidth="0.3" opacity="0.4"/>
        <line x1="55" y1="27.5" x2="52" y2="21" stroke="#9a6820" strokeWidth="0.25" opacity="0.35"/>
        <line x1="60" y1="27.8" x2="55" y2="22" stroke="#8a5818" strokeWidth="0.3" opacity="0.4"/>
        <line x1="65" y1="28" x2="58" y2="23" stroke="#9a6820" strokeWidth="0.25" opacity="0.3"/>

        {/* Thatch texture - right slope */}
        <line x1="50" y1="18" x2="55" y2="21" stroke="#6a4015" strokeWidth="0.25" opacity="0.4"/>
        <line x1="53" y1="17.5" x2="60" y2="22" stroke="#6a4015" strokeWidth="0.25" opacity="0.35"/>
        <line x1="56" y1="18" x2="65" y2="24" stroke="#6a4015" strokeWidth="0.25" opacity="0.4"/>
        <line x1="60" y1="19" x2="68" y2="25" stroke="#6a4015" strokeWidth="0.25" opacity="0.35"/>

        {/* Roof overhang fringe */}
        <path d="M20,28 Q22,29.5 24,28 Q26,29.5 28,28 Q30,29.5 32,28 Q34,29.5 36,28 Q38,29.5 40,28 Q42,29.5 44,28 Q46,29.5 48,28 Q50,29.5 52,28 Q54,29.5 56,28 Q58,29.5 60,28 Q62,29.5 64,28 Q66,29.5 68,28 Q69,29.5 70,28" fill="none" stroke="#b08030" strokeWidth="0.8" strokeLinecap="round"/>
        <path d="M20,28.8 Q22,30 24,28.8 Q26,30 28,28.8 Q30,30 32,28.8 Q34,30 36,28.8 Q38,30 40,28.8 Q42,30 44,28.8 Q46,30 48,28.8 Q50,30 52,28.8 Q54,30 56,28.8 Q58,30 60,28.8 Q62,30 64,28.8 Q66,30 68,28.8 Q69,30 70,28.8" fill="none" stroke="#9a6820" strokeWidth="0.5" opacity="0.6"/>

        {/* Palm leaves on roof */}
        <g className="c-palm-leaf1">
          <path d="M44,15 Q38,10 32,11 Q36,12 38,14 Q35,11 30,12 Q36,13.5 44,15" fill="url(#cb-palm)" opacity="0.9"/>
        </g>
        <g className="c-palm-leaf2">
          <path d="M46,14 Q52,9 58,10 Q54,11 52,13 Q55,10 60,11 Q54,12.5 46,14" fill="url(#cb-palm)" opacity="0.85"/>
        </g>
        <g className="c-palm-leaf3">
          <path d="M45,14 Q45,8 48,5 Q46,9 46,12 Q47,7 50,4 Q47,10 45,14" fill="url(#cb-palm)" opacity="0.8"/>
        </g>

        {/* Roof ridge decorative knot */}
        <ellipse cx="45.5" cy="15.5" rx="1.5" ry="1" fill="#b08030" filter="url(#cb-shadow)"/>
        <path d="M44.5,15.5 Q45.5,14.5 46.5,15.5" stroke="#7a5020" strokeWidth="0.3" fill="none"/>

        {/* === PERSON LOUNGING === */}
        <g filter="url(#cb-shadow)">
          {/* Person on chair 2 */}
          {/* Legs */}
          <path d="M29.5,59 L32,57.5" stroke="url(#cb-skin)" strokeWidth="1.8" strokeLinecap="round"/>
          <path d="M30,59.5 L32.5,58" stroke="url(#cb-skin)" strokeWidth="1.8" strokeLinecap="round"/>
          {/* Body */}
          <ellipse cx="33" cy="55" rx="2" ry="2.5" fill="#2090c0"/>
          {/* Head */}
          <circle cx="33.5" cy="52" r="2" fill="url(#cb-skin)"/>
          {/* Sunglasses */}
          <path d="M32.2,51.8 L34.8,51.8" stroke="#222" strokeWidth="0.4"/>
          <ellipse cx="32.7" cy="51.8" rx="0.6" ry="0.5" fill="#1a1a1a"/>
          <ellipse cx="34.3" cy="51.8" rx="0.6" ry="0.5" fill="#1a1a1a"/>
          {/* Hair */}
          <path d="M31.8,51 Q33.5,49.5 35.2,51" fill="#4a2a10" stroke="none"/>
          {/* Sun hat */}
          <ellipse cx="33.5" cy="50.5" rx="3" ry="1" fill="#f0e0b0"/>
          <ellipse cx="33.5" cy="50" rx="1.8" ry="1.2" fill="#e8d4a0"/>
          {/* Arm reaching for drink */}
          <path d="M34.5,54.5 Q36,53 38,51.5" stroke="url(#cb-skin)" strokeWidth="1.2" strokeLinecap="round" fill="none" className="c-person-arm"/>
          {/* Hand */}
          <circle cx="38" cy="51.5" r="0.7" fill="#e8b888"/>
          {/* Shorts */}
          <path d="M31.5,57 Q33,57.5 34.5,57" fill="#ff6050" stroke="none"/>
        </g>

        {/* === SECOND PERSON STANDING BY POLE === */}
        <g filter="url(#cb-shadow)">
          {/* Body */}
          <ellipse cx="62" cy="50" rx="2" ry="3" fill="#f06088"/>
          {/* Head */}
          <circle cx="62" cy="46" r="2.2" fill="url(#cb-skin)"/>
          {/* Hair */}
          <path d="M60,45.5 Q62,43.5 64,45.5 Q63.5,44 62,44 Q60.5,44 60,45.5" fill="#3a1a0a"/>
          {/* Eyes */}
          <circle cx="61.4" cy="46" r="0.3" fill="#222"/>
          <circle cx="62.6" cy="46" r="0.3" fill="#222"/>
          {/* Smile */}
          <path d="M61.3,47 Q62,47.6 62.7,47" stroke="#a06040" strokeWidth="0.25" fill="none"/>
          {/* Legs */}
          <line x1="61.5" y1="53" x2="61" y2="56" stroke="url(#cb-skin)" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="62.5" y1="53" x2="63" y2="56" stroke="url(#cb-skin)" strokeWidth="1.5" strokeLinecap="round"/>
          {/* Sandals */}
          <ellipse cx="61" cy="56.5" rx="1" ry="0.4" fill="#8a6030"/>
          <ellipse cx="63" cy="56.5" rx="1" ry="0.4" fill="#8a6030"/>
          {/* Arm holding drink */}
          <path d="M63.5,49 Q64.5,48 65,47" stroke="url(#cb-skin)" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
          {/* Coconut drink in hand */}
          <circle cx="65.2" cy="46.5" r="1.3" fill="#6a4a20"/>
          <ellipse cx="65.2" cy="45.8" rx="0.8" ry="0.4" fill="#f8f8f0"/>
          <line x1="65.2" y1="44.5" x2="65.5" y2="46" stroke="#40a040" strokeWidth="0.3"/>
          <path d="M64.8,44.2 Q65.5,43.8 66.2,44.5" fill="#40a040" stroke="none"/>
        </g>

        {/* Decorative string lights along front beam */}
        <g filter="url(#cb-glow)">
          <path d="M24,28.5 Q28,30 32,28.5 Q36,30 40,28.5 Q44,30 48,28.5 Q52,30 56,28.5 Q60,30 64,28.5" fill="none" stroke="#806030" strokeWidth="0.2"/>
          <circle cx="28" cy="29.5" r="0.6" fill="#ffee44" opacity="0.8"/>
          <circle cx="36" cy="29.5" r="0.6" fill="#ff8844" opacity="0.8"/>
          <circle cx="44" cy="29.5" r="0.6" fill="#ffee44" opacity="0.8"/>
          <circle cx="52" cy="29.5" r="0.6" fill="#ff8844" opacity="0.8"/>
          <circle cx="60" cy="29.5" r="0.6" fill="#ffee44" opacity="0.8"/>
        </g>

        {/* Small towel draped over chair 1 */}
        <path d="M49,54.5 Q50,54 51,54.5 Q51.5,55.5 51,56.5 Q50,57 49,56.5 Q48.5,55.5 49,54.5" fill="#40c0a0" opacity="0.7"/>
        <path d="M51,54.5 L52,55 L51.5,56.5 L51,56.5" fill="#30a888" opacity="0.6"/>

        {/* Flip flops on the ground */}
        <ellipse cx="40" cy="62" rx="1.2" ry="0.6" fill="#ff9040"/>
        <ellipse cx="42" cy="61.5" rx="1.2" ry="0.6" fill="#ff9040"/>
        <path d="M39.5,61.8 Q40,61.2 40.5,61.8" stroke="#c06020" strokeWidth="0.25" fill="none"/>
        <path d="M41.5,61.3 Q42,60.7 42.5,61.3" stroke="#c06020" strokeWidth="0.25" fill="none"/>
      </svg>
    </div>
  );
}
