/**
 * LivingRoomScene - Isometric 3D claymation-style living room
 *
 * Animatable CSS classes:
 *   .lv-tv-glow       - TV screen glow pulse
 *   .lv-lamp-light    - Floor lamp light flicker
 *   .lv-curtain-left  - Left curtain sway
 *   .lv-curtain-right - Right curtain sway
 *   .lv-person-sit    - Person sitting on sofa (idle bob)
 *   .lv-cat           - Cat on sofa (tail wag)
 */
export default function LivingRoomScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="lv-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="lv-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="lv-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="lv-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="lv-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="lv-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="lv-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Floor gradient */}
          <linearGradient id="lv-floor" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#d4a86a"/>
            <stop offset="50%" stopColor="#c49858"/>
            <stop offset="100%" stopColor="#b08848"/>
          </linearGradient>

          {/* Wall gradients */}
          <linearGradient id="lv-wall-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5ece0"/>
            <stop offset="100%" stopColor="#e8ddd0"/>
          </linearGradient>
          <linearGradient id="lv-wall-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ddd4c6"/>
            <stop offset="100%" stopColor="#ccc2b4"/>
          </linearGradient>

          {/* Sofa gradient */}
          <linearGradient id="lv-sofa-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5a7ab0"/>
            <stop offset="100%" stopColor="#4a6a98"/>
          </linearGradient>
          <linearGradient id="lv-sofa-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3d5a88"/>
            <stop offset="100%" stopColor="#2e4a70"/>
          </linearGradient>
          <linearGradient id="lv-sofa-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#344e78"/>
            <stop offset="100%" stopColor="#283e60"/>
          </linearGradient>

          {/* Cushion gradient */}
          <linearGradient id="lv-cushion" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#f0c860"/>
            <stop offset="100%" stopColor="#d4a830"/>
          </linearGradient>

          {/* TV gradient */}
          <linearGradient id="lv-tv-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a2a2a"/>
            <stop offset="100%" stopColor="#1a1a1a"/>
          </linearGradient>
          <linearGradient id="lv-tv-screen" x1="0" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#a0d4ff"/>
            <stop offset="40%" stopColor="#70b8ee"/>
            <stop offset="100%" stopColor="#4090d0"/>
          </linearGradient>

          {/* Bookshelf gradient */}
          <linearGradient id="lv-shelf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b6040"/>
            <stop offset="100%" stopColor="#6a4828"/>
          </linearGradient>
          <linearGradient id="lv-shelf-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5a3820"/>
            <stop offset="100%" stopColor="#4a2e18"/>
          </linearGradient>

          {/* Rug gradient */}
          <linearGradient id="lv-rug" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c0445a"/>
            <stop offset="50%" stopColor="#a83848"/>
            <stop offset="100%" stopColor="#902830"/>
          </linearGradient>

          {/* Lamp gradient */}
          <linearGradient id="lv-lamp-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8e8c0"/>
            <stop offset="100%" stopColor="#e0c890"/>
          </linearGradient>
          <radialGradient id="lv-lamp-glow" cx="0.5" cy="0.8">
            <stop offset="0%" stopColor="#fff8d0" stopOpacity="0.7"/>
            <stop offset="100%" stopColor="#ffee80" stopOpacity="0"/>
          </radialGradient>

          {/* Coffee table gradient */}
          <linearGradient id="lv-table-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#a07848"/>
            <stop offset="100%" stopColor="#886838"/>
          </linearGradient>
          <linearGradient id="lv-table-leg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#705030"/>
            <stop offset="100%" stopColor="#584028"/>
          </linearGradient>

          {/* Window gradient */}
          <linearGradient id="lv-window" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c8e8ff"/>
            <stop offset="100%" stopColor="#90c8ee"/>
          </linearGradient>

          {/* Curtain gradient */}
          <linearGradient id="lv-curtain" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8b050"/>
            <stop offset="100%" stopColor="#c89030"/>
          </linearGradient>

          {/* Person skin */}
          <linearGradient id="lv-skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5c8a0"/>
            <stop offset="100%" stopColor="#e0a878"/>
          </linearGradient>

          {/* Person shirt */}
          <linearGradient id="lv-shirt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e06050"/>
            <stop offset="100%" stopColor="#c04438"/>
          </linearGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#lv-grass-top)" filter="url(#lv-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#lv-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#lv-grass-right)"/>

        {/* Room floor (isometric diamond, slightly inset from platform) */}
        <polygon points="45,64 74,53 45,42 16,53" fill="url(#lv-floor)" filter="url(#lv-shadow)"/>

        {/* Rug (isometric diamond centered on floor) */}
        <polygon points="45,60 58,54 45,48 32,54" fill="url(#lv-rug)" opacity="0.85"/>
        {/* Rug border pattern */}
        <polygon points="45,59 56,53.5 45,49 34,53.5" fill="none" stroke="#f0d080" strokeWidth="0.4" opacity="0.6"/>
        <polygon points="45,58 54,53 45,50 36,53" fill="none" stroke="#f0d080" strokeWidth="0.3" opacity="0.4"/>

        {/* Back wall */}
        <polygon points="16,53 45,42 74,53 74,28 45,17 16,28" fill="url(#lv-wall-back)"/>
        {/* Side wall (right) */}
        <polygon points="74,53 74,28 82,24 82,49" fill="url(#lv-wall-side)" opacity="0.5"/>

        {/* Window on back wall */}
        <g>
          <polygon points="25,44 35,39 35,28 25,33" fill="url(#lv-window)" stroke="#8a7050" strokeWidth="0.5"/>
          {/* Window frame cross */}
          <line x1="30" y1="31" x2="30" y2="42" stroke="#8a7050" strokeWidth="0.4"/>
          <line x1="25" y1="36.5" x2="35" y2="33.5" stroke="#8a7050" strokeWidth="0.4"/>
          {/* Left curtain */}
          <path d="M24,33 L24,45 Q25,44.5 25.5,45 Q26,43 26.5,44 L27,32" fill="url(#lv-curtain)" opacity="0.85" className="lv-curtain-left"/>
          {/* Right curtain */}
          <path d="M33,29 L33,40 Q34,39.5 34.5,40 Q35,38 35.5,39 L36,28" fill="url(#lv-curtain)" opacity="0.85" className="lv-curtain-right"/>
        </g>

        {/* Bookshelf on back wall (right section) */}
        <g filter="url(#lv-shadow)">
          {/* Shelf frame front */}
          <polygon points="58,45 70,40 70,24 58,29" fill="url(#lv-shelf)"/>
          {/* Shelf frame side */}
          <polygon points="70,40 73,39 73,23 70,24" fill="url(#lv-shelf-side)"/>
          {/* Shelf boards */}
          <line x1="58" y1="33" x2="70" y2="28.5" stroke="#7a5230" strokeWidth="0.6"/>
          <line x1="58" y1="37" x2="70" y2="32.5" stroke="#7a5230" strokeWidth="0.6"/>
          <line x1="58" y1="41" x2="70" y2="36.5" stroke="#7a5230" strokeWidth="0.6"/>
          {/* Books row 1 */}
          <rect x="59" y="29.5" width="1.2" height="3" rx="0.2" fill="#d04040"/>
          <rect x="60.5" y="29" width="1" height="3.5" rx="0.2" fill="#4080c0"/>
          <rect x="61.8" y="29.2" width="1.3" height="3.3" rx="0.2" fill="#50a050"/>
          <rect x="63.4" y="29.4" width="0.9" height="3.1" rx="0.2" fill="#e0a020"/>
          <rect x="64.6" y="29" width="1.2" height="3.5" rx="0.2" fill="#8050a0"/>
          <rect x="66.1" y="29.3" width="1.1" height="3.2" rx="0.2" fill="#c06030"/>
          {/* Books row 2 */}
          <rect x="59" y="33.5" width="1.4" height="3" rx="0.2" fill="#3070a0"/>
          <rect x="60.7" y="33.8" width="1" height="2.7" rx="0.2" fill="#e07050"/>
          <rect x="62" y="33.3" width="1.2" height="3.2" rx="0.2" fill="#50b070"/>
          <rect x="63.5" y="33.6" width="1.3" height="2.9" rx="0.2" fill="#d0a040"/>
          <rect x="65.1" y="33.4" width="1" height="3.1" rx="0.2" fill="#9040a0"/>
          {/* Books row 3 */}
          <rect x="59" y="37.5" width="1.1" height="3" rx="0.2" fill="#c04848"/>
          <rect x="60.4" y="37.8" width="1.3" height="2.7" rx="0.2" fill="#4090d0"/>
          <rect x="62" y="37.5" width="0.9" height="3" rx="0.2" fill="#60b060"/>
          <rect x="63.2" y="37.7" width="1.4" height="2.8" rx="0.2" fill="#e8b830"/>
          <rect x="64.9" y="37.5" width="1.1" height="3" rx="0.2" fill="#7050c0"/>
          <rect x="66.3" y="37.8" width="1" height="2.7" rx="0.2" fill="#c87040"/>
        </g>

        {/* TV Stand */}
        <g filter="url(#lv-shadow)">
          {/* Stand top face */}
          <polygon points="43,48 55,43 55,42 43,47" fill="#5a4028"/>
          {/* Stand front face */}
          <polygon points="43,47 55,42 55,44 43,49" fill="#4a3420"/>
          {/* Stand legs */}
          <line x1="44" y1="49" x2="44" y2="51" stroke="#3a2a18" strokeWidth="0.8"/>
          <line x1="54" y1="44" x2="54" y2="46" stroke="#3a2a18" strokeWidth="0.8"/>
        </g>

        {/* TV */}
        <g filter="url(#lv-shadow)">
          {/* TV body (front face) */}
          <rect x="43.5" y="37" width="11" height="10" rx="0.5" fill="url(#lv-tv-body)"/>
          {/* TV screen */}
          <rect x="44.5" y="38" width="9" height="7.5" rx="0.3" fill="url(#lv-tv-screen)" className="lv-tv-glow"/>
          {/* Screen content - simple abstract shapes */}
          <rect x="45.5" y="40" width="3" height="2" rx="0.2" fill="#ffffff" opacity="0.3"/>
          <circle cx="51" cy="41" r="1.2" fill="#ffffff" opacity="0.2"/>
          <line x1="45" y1="44" x2="53" y2="44" stroke="#ffffff" strokeWidth="0.3" opacity="0.3"/>
          {/* TV glow effect */}
          <rect x="43" y="36" width="12" height="12" rx="1" fill="none" stroke="#a0d4ff" strokeWidth="0.3" opacity="0.4" filter="url(#lv-glow)"/>
        </g>

        {/* L-shaped Sofa - bottom section (facing right) */}
        <g filter="url(#lv-shadow)">
          {/* Sofa seat top face */}
          <polygon points="18,58 35,51 35,49 18,56" fill="url(#lv-sofa-top)"/>
          {/* Sofa front face */}
          <polygon points="18,56 35,49 35,53 18,60" fill="url(#lv-sofa-front)"/>
          {/* Sofa back (raised back cushion) */}
          <polygon points="18,56 35,49 35,47 18,54" fill="url(#lv-sofa-side)"/>
          {/* Sofa left armrest */}
          <polygon points="16,56 18,56 18,54 16,54" fill="url(#lv-sofa-side)"/>
          <polygon points="16,54 18,54 18,56 16,58" fill="#2e4a70"/>
        </g>

        {/* L-shaped Sofa - right section (facing forward) */}
        <g filter="url(#lv-shadow)">
          {/* Seat top */}
          <polygon points="35,51 42,48 42,46 35,49" fill="url(#lv-sofa-top)"/>
          {/* Front face */}
          <polygon points="35,49 42,46 42,50 35,53" fill="url(#lv-sofa-front)"/>
          {/* Back cushion */}
          <polygon points="35,49 42,46 42,44 35,47" fill="url(#lv-sofa-side)"/>
          {/* Right armrest */}
          <polygon points="42,46 44,45 44,47 42,48" fill="url(#lv-sofa-side)"/>
          <polygon points="42,44 44,43 44,45 42,46" fill="#283e60"/>
        </g>

        {/* Sofa cushion (decorative pillow) */}
        <ellipse cx="22" cy="55.5" rx="2" ry="1.5" fill="url(#lv-cushion)" filter="url(#lv-shadow)"/>
        <ellipse cx="38" cy="48.5" rx="1.5" ry="1.2" fill="url(#lv-cushion)" filter="url(#lv-shadow)"/>

        {/* Coffee table */}
        <g filter="url(#lv-shadow)">
          {/* Table top (isometric) */}
          <polygon points="30,56 40,52 40,51.5 30,55.5" fill="url(#lv-table-top)"/>
          <polygon points="30,55.5 40,51.5 40,52 30,56" fill="#906838"/>
          {/* Table front face (thin) */}
          <polygon points="30,56 40,52 40,52.8 30,56.8" fill="url(#lv-table-leg)"/>
          {/* Legs */}
          <line x1="31" y1="56.5" x2="31" y2="58.5" stroke="#584028" strokeWidth="0.6"/>
          <line x1="39" y1="52.5" x2="39" y2="54.5" stroke="#584028" strokeWidth="0.6"/>
          <line x1="31" y1="55" x2="31" y2="57" stroke="#584028" strokeWidth="0.6" opacity="0"/>
          {/* Items on table - mug */}
          <ellipse cx="33" cy="54.5" rx="1" ry="0.5" fill="#ffffff" stroke="#ddd" strokeWidth="0.2"/>
          <rect x="32.2" y="53.8" width="1.6" height="1.2" rx="0.3" fill="#ffffff" stroke="#ddd" strokeWidth="0.2"/>
          {/* Items on table - book */}
          <rect x="35" y="51.8" width="3" height="2" rx="0.2" fill="#c04848" opacity="0.8"/>
        </g>

        {/* Floor lamp */}
        <g className="lv-lamp-light">
          {/* Lamp base */}
          <ellipse cx="14" cy="53" rx="2" ry="1" fill="#3a3a3a"/>
          {/* Lamp pole */}
          <line x1="14" y1="53" x2="14" y2="36" stroke="#555" strokeWidth="0.8"/>
          {/* Lamp shade */}
          <path d="M11,36 Q12,33 14,33 Q16,33 17,36 Z" fill="url(#lv-lamp-shade)" filter="url(#lv-shadow)"/>
          {/* Lamp glow */}
          <ellipse cx="14" cy="38" rx="4" ry="6" fill="url(#lv-lamp-glow)" opacity="0.5" filter="url(#lv-soft)"/>
        </g>

        {/* Person sitting on sofa */}
        <g className="lv-person-sit" filter="url(#lv-shadow)">
          {/* Body */}
          <rect x="25" y="50" width="4" height="5" rx="1.5" fill="url(#lv-shirt)"/>
          {/* Head */}
          <circle cx="27" cy="48.5" r="2.2" fill="url(#lv-skin)"/>
          {/* Hair */}
          <path d="M25,48 Q25.5,46 27,46 Q28.5,46 29,47.5 L29,48.5 Q28.5,47.5 27,47.5 Q25.5,47.5 25,48.5 Z" fill="#4a3020"/>
          {/* Eyes */}
          <circle cx="26.3" cy="48.5" r="0.35" fill="#222"/>
          <circle cx="27.7" cy="48.5" r="0.35" fill="#222"/>
          {/* Smile */}
          <path d="M26.3,49.5 Q27,50 27.7,49.5" fill="none" stroke="#aa7050" strokeWidth="0.3"/>
          {/* Arm holding remote */}
          <path d="M29,51 L31,52 L32,51.5" stroke="url(#lv-skin)" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
          {/* Remote */}
          <rect x="31.5" y="51" width="1.5" height="0.7" rx="0.2" fill="#222"/>
          {/* Legs */}
          <path d="M26,55 L25.5,57.5" stroke="#3a5080" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M28,55 L28.5,57.5" stroke="#3a5080" strokeWidth="1.5" strokeLinecap="round"/>
          {/* Feet */}
          <ellipse cx="25.5" cy="57.8" rx="1" ry="0.5" fill="#4a3020"/>
          <ellipse cx="28.5" cy="57.8" rx="1" ry="0.5" fill="#4a3020"/>
        </g>

        {/* Cat on the L-section of sofa */}
        <g className="lv-cat" filter="url(#lv-shadow)">
          {/* Cat body */}
          <ellipse cx="39" cy="47" rx="2" ry="1.2" fill="#f0a040"/>
          {/* Cat head */}
          <circle cx="37.5" cy="46.5" r="1" fill="#f0a040"/>
          {/* Ears */}
          <polygon points="37,45.8 36.8,45 37.4,45.5" fill="#f0a040"/>
          <polygon points="38,45.8 38.2,45 37.6,45.5" fill="#f0a040"/>
          <polygon points="37.1,45.7 36.9,45.2 37.3,45.5" fill="#e08020" opacity="0.5"/>
          <polygon points="37.9,45.7 38.1,45.2 37.7,45.5" fill="#e08020" opacity="0.5"/>
          {/* Eyes */}
          <ellipse cx="37.2" cy="46.5" rx="0.25" ry="0.15" fill="#222"/>
          <ellipse cx="37.9" cy="46.5" rx="0.25" ry="0.15" fill="#222"/>
          {/* Tail */}
          <path d="M41,47 Q42,46 42.5,47 Q43,48 42,47.5" stroke="#f0a040" strokeWidth="0.8" fill="none" strokeLinecap="round"/>
          {/* Stripes */}
          <path d="M38.5,46.5 L38.8,47.5" stroke="#d08020" strokeWidth="0.3" opacity="0.5"/>
          <path d="M39.5,46.5 L39.8,47.5" stroke="#d08020" strokeWidth="0.3" opacity="0.5"/>
          <path d="M40,46.5 L40.3,47.5" stroke="#d08020" strokeWidth="0.3" opacity="0.5"/>
        </g>

        {/* Wall baseboard detail */}
        <line x1="16" y1="53" x2="45" y2="42" stroke="#b09878" strokeWidth="0.5" opacity="0.4"/>
        <line x1="45" y1="42" x2="74" y2="53" stroke="#b09878" strokeWidth="0.5" opacity="0.4"/>

        {/* Picture frame on wall */}
        <g>
          <rect x="44" y="25" width="6" height="5" rx="0.3" fill="#8a6840" stroke="#6a4828" strokeWidth="0.4"/>
          <rect x="44.8" y="25.8" width="4.4" height="3.4" rx="0.2" fill="#90c890"/>
          {/* Simple landscape inside frame */}
          <path d="M44.8,28.5 Q46,27 47,28 Q48,26.5 49.2,28.5 L49.2,29.2 L44.8,29.2 Z" fill="#5a9a50" opacity="0.7"/>
          <circle cx="48" cy="26.5" r="0.5" fill="#f0e060" opacity="0.8"/>
        </g>

        {/* Ambient light rays from window */}
        <polygon points="25,44 35,39 30,53 20,56" fill="#fffde0" opacity="0.06"/>
      </svg>
    </div>
  );
}
