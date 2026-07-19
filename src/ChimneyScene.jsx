/*
  ChimneyScene – Isometric 3D claymation-style chimney scene
  Animatable CSS classes:
    .ch-smoke1, .ch-smoke2, .ch-smoke3 – smoke puffs (translate-y + opacity)
    .ch-bird – bird on nest (subtle bob)
    .ch-antenna-signal – antenna signal arcs (opacity pulse)
    .ch-person – chimney sweep character (subtle sway)
*/
export default function ChimneyScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="hh-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="ch-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="ch-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.2" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="ch-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.5"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="ch-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="ch-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="ch-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Roof gradients */}
          <linearGradient id="ch-roof-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b6b4a"/>
            <stop offset="50%" stopColor="#7a5c3e"/>
            <stop offset="100%" stopColor="#6a4e35"/>
          </linearGradient>
          <linearGradient id="ch-roof-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5c4030"/>
            <stop offset="100%" stopColor="#3e2a1e"/>
          </linearGradient>
          <linearGradient id="ch-roof-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4e3528"/>
            <stop offset="100%" stopColor="#352218"/>
          </linearGradient>

          {/* Brick chimney gradients */}
          <linearGradient id="ch-brick-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c4634a"/>
            <stop offset="40%" stopColor="#b5523c"/>
            <stop offset="100%" stopColor="#983e2e"/>
          </linearGradient>
          <linearGradient id="ch-brick-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9a4530"/>
            <stop offset="100%" stopColor="#7a3222"/>
          </linearGradient>
          <linearGradient id="ch-brick-top" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d4745a"/>
            <stop offset="100%" stopColor="#c06048"/>
          </linearGradient>

          {/* Chimney cap gradient */}
          <linearGradient id="ch-cap" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5a5a5a"/>
            <stop offset="50%" stopColor="#444"/>
            <stop offset="100%" stopColor="#333"/>
          </linearGradient>
          <linearGradient id="ch-cap-top" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6a6a6a"/>
            <stop offset="100%" stopColor="#555"/>
          </linearGradient>

          {/* Smoke gradient */}
          <radialGradient id="ch-smoke-g" cx="0.5" cy="0.5">
            <stop offset="0%" stopColor="rgba(180,180,190,0.5)"/>
            <stop offset="100%" stopColor="rgba(160,160,170,0.1)"/>
          </radialGradient>

          {/* Nest gradient */}
          <linearGradient id="ch-nest" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8a6a30"/>
            <stop offset="100%" stopColor="#5a4020"/>
          </linearGradient>

          {/* Antenna gradient */}
          <linearGradient id="ch-antenna" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#707070"/>
            <stop offset="100%" stopColor="#4a4a4a"/>
          </linearGradient>

          {/* Person gradients */}
          <linearGradient id="ch-person-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a2a2a"/>
            <stop offset="100%" stopColor="#1a1a1a"/>
          </linearGradient>
          <radialGradient id="ch-person-head" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#f5c8a0"/>
            <stop offset="100%" stopColor="#d4a070"/>
          </radialGradient>
          <linearGradient id="ch-hat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#333"/>
            <stop offset="100%" stopColor="#1a1a1a"/>
          </linearGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#ch-grass-top)" filter="url(#ch-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#ch-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#ch-grass-right)"/>

        {/* === ROOF SECTION === */}
        {/* Roof base — isometric roof slab sitting on platform */}
        {/* Top face of roof */}
        <polygon points="25,52 55,52 70,44 40,44" fill="url(#ch-roof-top)" filter="url(#ch-shadow)"/>
        {/* Front face of roof (thickness) */}
        <polygon points="25,52 55,52 55,55 25,55" fill="url(#ch-roof-front)"/>
        {/* Right face of roof (thickness) */}
        <polygon points="55,52 70,44 70,47 55,55" fill="url(#ch-roof-right)"/>

        {/* Roof ridge line */}
        <line x1="32" y1="48" x2="62" y2="48" stroke="#4a3525" strokeWidth="0.4" opacity="0.5"/>

        {/* Roof shingle lines */}
        <line x1="26" y1="50" x2="54" y2="50" stroke="#5a4030" strokeWidth="0.3" opacity="0.4"/>
        <line x1="27" y1="51" x2="54" y2="51" stroke="#5a4030" strokeWidth="0.3" opacity="0.3"/>
        <line x1="56" y1="45.5" x2="69" y2="45.5" stroke="#403020" strokeWidth="0.3" opacity="0.3"/>
        <line x1="56" y1="46.5" x2="68.5" y2="46.5" stroke="#403020" strokeWidth="0.3" opacity="0.3"/>

        {/* Roof tiles detail - front slope */}
        <line x1="30" y1="52" x2="30" y2="50" stroke="#5a4030" strokeWidth="0.2" opacity="0.3"/>
        <line x1="35" y1="52" x2="35" y2="50" stroke="#5a4030" strokeWidth="0.2" opacity="0.3"/>
        <line x1="40" y1="52" x2="40" y2="50" stroke="#5a4030" strokeWidth="0.2" opacity="0.3"/>
        <line x1="45" y1="52" x2="45" y2="50" stroke="#5a4030" strokeWidth="0.2" opacity="0.3"/>
        <line x1="50" y1="52" x2="50" y2="50" stroke="#5a4030" strokeWidth="0.2" opacity="0.3"/>

        {/* === CHIMNEY === */}
        <g filter="url(#ch-shadow)">
          {/* Chimney front face */}
          <rect x="38" y="24" width="10" height="28" fill="url(#ch-brick-front)"/>
          {/* Chimney right side face (isometric perspective) */}
          <polygon points="48,24 55,20 55,48 48,52" fill="url(#ch-brick-side)"/>
          {/* Chimney top face */}
          <polygon points="38,24 48,24 55,20 45,20" fill="url(#ch-brick-top)"/>

          {/* Brick texture - front face */}
          {/* Row 1 */}
          <line x1="38" y1="27" x2="48" y2="27" stroke="#7a3020" strokeWidth="0.3" opacity="0.5"/>
          <line x1="43" y1="24" x2="43" y2="27" stroke="#7a3020" strokeWidth="0.3" opacity="0.4"/>
          {/* Row 2 */}
          <line x1="38" y1="30" x2="48" y2="30" stroke="#7a3020" strokeWidth="0.3" opacity="0.5"/>
          <line x1="40.5" y1="27" x2="40.5" y2="30" stroke="#7a3020" strokeWidth="0.3" opacity="0.4"/>
          <line x1="45.5" y1="27" x2="45.5" y2="30" stroke="#7a3020" strokeWidth="0.3" opacity="0.4"/>
          {/* Row 3 */}
          <line x1="38" y1="33" x2="48" y2="33" stroke="#7a3020" strokeWidth="0.3" opacity="0.5"/>
          <line x1="43" y1="30" x2="43" y2="33" stroke="#7a3020" strokeWidth="0.3" opacity="0.4"/>
          {/* Row 4 */}
          <line x1="38" y1="36" x2="48" y2="36" stroke="#7a3020" strokeWidth="0.3" opacity="0.5"/>
          <line x1="40.5" y1="33" x2="40.5" y2="36" stroke="#7a3020" strokeWidth="0.3" opacity="0.4"/>
          <line x1="45.5" y1="33" x2="45.5" y2="36" stroke="#7a3020" strokeWidth="0.3" opacity="0.4"/>
          {/* Row 5 */}
          <line x1="38" y1="39" x2="48" y2="39" stroke="#7a3020" strokeWidth="0.3" opacity="0.5"/>
          <line x1="43" y1="36" x2="43" y2="39" stroke="#7a3020" strokeWidth="0.3" opacity="0.4"/>
          {/* Row 6 */}
          <line x1="38" y1="42" x2="48" y2="42" stroke="#7a3020" strokeWidth="0.3" opacity="0.5"/>
          <line x1="40.5" y1="39" x2="40.5" y2="42" stroke="#7a3020" strokeWidth="0.3" opacity="0.4"/>
          <line x1="45.5" y1="39" x2="45.5" y2="42" stroke="#7a3020" strokeWidth="0.3" opacity="0.4"/>
          {/* Row 7 */}
          <line x1="38" y1="45" x2="48" y2="45" stroke="#7a3020" strokeWidth="0.3" opacity="0.5"/>
          <line x1="43" y1="42" x2="43" y2="45" stroke="#7a3020" strokeWidth="0.3" opacity="0.4"/>
          {/* Row 8 */}
          <line x1="38" y1="48" x2="48" y2="48" stroke="#7a3020" strokeWidth="0.3" opacity="0.5"/>
          <line x1="40.5" y1="45" x2="40.5" y2="48" stroke="#7a3020" strokeWidth="0.3" opacity="0.4"/>
          <line x1="45.5" y1="45" x2="45.5" y2="48" stroke="#7a3020" strokeWidth="0.3" opacity="0.4"/>

          {/* Brick texture - right side face */}
          <line x1="48" y1="27.5" x2="55" y2="23.5" stroke="#5a2518" strokeWidth="0.3" opacity="0.4"/>
          <line x1="48" y1="31" x2="55" y2="27" stroke="#5a2518" strokeWidth="0.3" opacity="0.4"/>
          <line x1="48" y1="34.5" x2="55" y2="30.5" stroke="#5a2518" strokeWidth="0.3" opacity="0.4"/>
          <line x1="48" y1="38" x2="55" y2="34" stroke="#5a2518" strokeWidth="0.3" opacity="0.4"/>
          <line x1="48" y1="41.5" x2="55" y2="37.5" stroke="#5a2518" strokeWidth="0.3" opacity="0.4"/>
          <line x1="48" y1="45" x2="55" y2="41" stroke="#5a2518" strokeWidth="0.3" opacity="0.4"/>
          <line x1="48" y1="48.5" x2="55" y2="44.5" stroke="#5a2518" strokeWidth="0.3" opacity="0.4"/>
          {/* Vertical mortar on right side */}
          <line x1="51" y1="21.5" x2="51" y2="46" stroke="#5a2518" strokeWidth="0.2" opacity="0.3"/>
          <line x1="53" y1="20.5" x2="53" y2="45" stroke="#5a2518" strokeWidth="0.2" opacity="0.3"/>
        </g>

        {/* === CHIMNEY CAP === */}
        <g filter="url(#ch-shadow)">
          {/* Cap ledge - wider than chimney */}
          <polygon points="36,23 50,23 57,19 43,19" fill="url(#ch-cap-top)"/>
          {/* Cap front face */}
          <rect x="36" y="23" width="14" height="2" fill="url(#ch-cap)"/>
          {/* Cap right face */}
          <polygon points="50,23 57,19 57,21 50,25" fill="#3a3a3a"/>
          {/* Cap top crown pieces (posts) */}
          <rect x="37.5" y="20" width="2" height="3" rx="0.3" fill="#4a4a4a"/>
          <rect x="41" y="20" width="2" height="3" rx="0.3" fill="#4a4a4a"/>
          <rect x="44.5" y="20" width="2" height="3" rx="0.3" fill="#4a4a4a"/>
          {/* Cap flat cover on top */}
          <polygon points="37,19.5 47.5,19.5 54,16 43.5,16" fill="#555"/>
          <polygon points="37,19.5 47.5,19.5 47.5,20 37,20" fill="#3a3a3a"/>
          <polygon points="47.5,19.5 54,16 54,16.5 47.5,20" fill="#2d2d2d"/>
        </g>

        {/* === SMOKE === */}
        <g filter="url(#ch-soft)">
          <ellipse cx="44" cy="13" rx="2.5" ry="2" fill="url(#ch-smoke-g)" className="ch-smoke1"/>
          <ellipse cx="46" cy="9" rx="2" ry="1.5" fill="url(#ch-smoke-g)" className="ch-smoke2" opacity="0.7"/>
          <ellipse cx="43.5" cy="5.5" rx="2.8" ry="1.8" fill="url(#ch-smoke-g)" className="ch-smoke3" opacity="0.4"/>
          <ellipse cx="47" cy="3" rx="1.8" ry="1.2" fill="url(#ch-smoke-g)" opacity="0.25"/>
        </g>

        {/* === BIRD NEST on left side of chimney === */}
        <g filter="url(#ch-shadow)">
          {/* Nest base - bowl shape */}
          <ellipse cx="35" cy="33" rx="4" ry="1.5" fill="url(#ch-nest)"/>
          <path d="M31,33 Q31,31 33,31.5 Q34,31 35,31.2 Q36,31 37,31.5 Q39,31 39,33" fill="#7a5a28" stroke="#5a4020" strokeWidth="0.3"/>
          {/* Nest straw texture */}
          <path d="M31.5,32 Q33,31.5 34.5,32.2" stroke="#9a7a40" strokeWidth="0.3" fill="none"/>
          <path d="M35,31.5 Q36.5,31.8 38,32.5" stroke="#9a7a40" strokeWidth="0.3" fill="none"/>
          <path d="M32,33 Q33.5,32.5 35.5,33" stroke="#a08a48" strokeWidth="0.2" fill="none"/>
          {/* Eggs in nest */}
          <ellipse cx="34" cy="32" rx="1" ry="0.7" fill="#f0ece4"/>
          <ellipse cx="36" cy="32.2" rx="0.9" ry="0.65" fill="#ede8e0"/>
          <ellipse cx="34.8" cy="32.5" rx="0.8" ry="0.6" fill="#eae5dc"/>
        </g>

        {/* Bird sitting on nest */}
        <g className="ch-bird" filter="url(#ch-shadow)">
          {/* Bird body */}
          <ellipse cx="35" cy="29.5" rx="2.5" ry="1.8" fill="#4a7a9a"/>
          {/* Bird head */}
          <circle cx="33.2" cy="28" r="1.5" fill="#5088a8"/>
          {/* Eye */}
          <circle cx="32.6" cy="27.7" r="0.4" fill="#fff"/>
          <circle cx="32.5" cy="27.7" r="0.2" fill="#111"/>
          {/* Beak */}
          <polygon points="31.5,28.2 32,27.8 32,28.6" fill="#e8a020"/>
          {/* Wing */}
          <ellipse cx="36" cy="29.2" rx="1.8" ry="1.2" fill="#3a6a88"/>
          {/* Tail feathers */}
          <polygon points="37,29.5 38.5,28.5 38.8,30" fill="#3a6888"/>
        </g>

        {/* === TV ANTENNA on right side of roof === */}
        <g filter="url(#ch-shadow)">
          {/* Antenna pole */}
          <rect x="64" y="30" width="1" height="14" fill="url(#ch-antenna)"/>
          {/* Antenna base clamp on roof */}
          <rect x="62.5" y="42" width="4" height="2" rx="0.5" fill="#555"/>
          {/* Cross bar */}
          <rect x="59" y="32" width="11" height="0.8" rx="0.3" fill="#606060"/>
          {/* Antenna arms - V shapes */}
          <line x1="60" y1="32" x2="58.5" y2="29" stroke="#606060" strokeWidth="0.7" strokeLinecap="round"/>
          <line x1="60" y1="32" x2="58.5" y2="35" stroke="#606060" strokeWidth="0.7" strokeLinecap="round"/>
          <line x1="62" y1="32" x2="61" y2="29.5" stroke="#606060" strokeWidth="0.6" strokeLinecap="round"/>
          <line x1="62" y1="32" x2="61" y2="34.5" stroke="#606060" strokeWidth="0.6" strokeLinecap="round"/>
          <line x1="67" y1="32" x2="68" y2="29.5" stroke="#606060" strokeWidth="0.6" strokeLinecap="round"/>
          <line x1="67" y1="32" x2="68" y2="34.5" stroke="#606060" strokeWidth="0.6" strokeLinecap="round"/>
          <line x1="69" y1="32" x2="70.5" y2="29" stroke="#606060" strokeWidth="0.7" strokeLinecap="round"/>
          <line x1="69" y1="32" x2="70.5" y2="35" stroke="#606060" strokeWidth="0.7" strokeLinecap="round"/>
          {/* Tip ball */}
          <circle cx="64.5" cy="30" r="0.8" fill="#888"/>
        </g>

        {/* Antenna signal arcs */}
        <g className="ch-antenna-signal" opacity="0.4">
          <path d="M63,27 Q64.5,25.5 66,27" fill="none" stroke="#88bbdd" strokeWidth="0.4"/>
          <path d="M62,25 Q64.5,23 67,25" fill="none" stroke="#88bbdd" strokeWidth="0.3"/>
          <path d="M61,23 Q64.5,20.5 68,23" fill="none" stroke="#88bbdd" strokeWidth="0.25"/>
        </g>

        {/* === CHIMNEY SWEEP CHARACTER === */}
        <g className="ch-person" filter="url(#ch-shadow)">
          {/* Shadow on roof */}
          <ellipse cx="22" cy="54" rx="3.5" ry="1.2" fill="rgba(0,0,0,0.15)"/>
          {/* Body */}
          <rect x="19.5" y="47" width="5" height="7" rx="2" fill="url(#ch-person-body)"/>
          {/* Head */}
          <circle cx="22" cy="44.5" r="2.5" fill="url(#ch-person-head)"/>
          {/* Top hat */}
          <rect x="19.8" y="40" width="4.4" height="4" rx="0.5" fill="url(#ch-hat)"/>
          <rect x="19" y="43.5" width="6" height="1" rx="0.3" fill="#222"/>
          {/* Hat band */}
          <rect x="19.8" y="42.5" width="4.4" height="0.6" fill="#8a4020"/>
          {/* Eyes */}
          <circle cx="21.2" cy="44.2" r="0.4" fill="#fff"/>
          <circle cx="22.8" cy="44.2" r="0.4" fill="#fff"/>
          <circle cx="21.2" cy="44.3" r="0.2" fill="#222"/>
          <circle cx="22.8" cy="44.3" r="0.2" fill="#222"/>
          {/* Smile */}
          <path d="M21,45.5 Q22,46.2 23,45.5" fill="none" stroke="#6a4030" strokeWidth="0.3" strokeLinecap="round"/>
          {/* Soot on face */}
          <circle cx="21" cy="45" r="0.5" fill="rgba(50,50,50,0.2)"/>
          <circle cx="23" cy="44.8" r="0.4" fill="rgba(50,50,50,0.15)"/>
          {/* Arms */}
          <path d="M19.5,48 L17,46 L16,44" stroke="#2a2a2a" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
          <path d="M24.5,48 L27,49 L28,48.5" stroke="#2a2a2a" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
          {/* Hands */}
          <circle cx="16" cy="44" r="0.8" fill="#d4a070"/>
          <circle cx="28" cy="48.5" r="0.8" fill="#d4a070"/>
          {/* Legs */}
          <path d="M20.5,54 L20,56.5" stroke="#2a2a2a" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
          <path d="M23.5,54 L24,56.5" stroke="#2a2a2a" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
          {/* Boots */}
          <ellipse cx="20" cy="57" rx="1.3" ry="0.7" fill="#1a1a1a"/>
          <ellipse cx="24" cy="57" rx="1.3" ry="0.7" fill="#1a1a1a"/>
          {/* Chimney brush (held in left hand) */}
          <line x1="16" y1="44" x2="16" y2="35" stroke="#6a5030" strokeWidth="0.7" strokeLinecap="round"/>
          <ellipse cx="16" cy="34.5" rx="1.8" ry="1.2" fill="#333"/>
          <line x1="14.5" y1="34.5" x2="14.5" y2="33" stroke="#222" strokeWidth="0.4"/>
          <line x1="15.2" y1="34.5" x2="15.2" y2="32.8" stroke="#222" strokeWidth="0.4"/>
          <line x1="16" y1="34.5" x2="16" y2="32.5" stroke="#222" strokeWidth="0.4"/>
          <line x1="16.8" y1="34.5" x2="16.8" y2="32.8" stroke="#222" strokeWidth="0.4"/>
          <line x1="17.5" y1="34.5" x2="17.5" y2="33" stroke="#222" strokeWidth="0.4"/>
        </g>

        {/* === LADDER leaning against chimney === */}
        <g filter="url(#ch-shadow)">
          {/* Side rails */}
          <line x1="29" y1="55" x2="33" y2="30" stroke="#b08040" strokeWidth="0.8" strokeLinecap="round"/>
          <line x1="32" y1="55" x2="36" y2="30" stroke="#b08040" strokeWidth="0.8" strokeLinecap="round"/>
          {/* Rungs */}
          <line x1="29.3" y1="53" x2="32.3" y2="53" stroke="#a07030" strokeWidth="0.6" strokeLinecap="round"/>
          <line x1="29.7" y1="50" x2="32.7" y2="50" stroke="#a07030" strokeWidth="0.6" strokeLinecap="round"/>
          <line x1="30.1" y1="47" x2="33.1" y2="47" stroke="#a07030" strokeWidth="0.6" strokeLinecap="round"/>
          <line x1="30.5" y1="44" x2="33.5" y2="44" stroke="#a07030" strokeWidth="0.6" strokeLinecap="round"/>
          <line x1="30.9" y1="41" x2="33.9" y2="41" stroke="#a07030" strokeWidth="0.6" strokeLinecap="round"/>
          <line x1="31.3" y1="38" x2="34.3" y2="38" stroke="#a07030" strokeWidth="0.6" strokeLinecap="round"/>
          <line x1="31.7" y1="35" x2="34.7" y2="35" stroke="#a07030" strokeWidth="0.6" strokeLinecap="round"/>
          <line x1="32.1" y1="32" x2="35.1" y2="32" stroke="#a07030" strokeWidth="0.6" strokeLinecap="round"/>
        </g>

        {/* === SMALL TOOLBOX on roof === */}
        <g filter="url(#ch-shadow)">
          <rect x="12" y="55" width="5" height="3" rx="0.4" fill="#c03030"/>
          <rect x="12" y="55" width="5" height="0.8" rx="0.3" fill="#d04040"/>
          <rect x="13.8" y="54.2" width="1.4" height="1" rx="0.4" fill="#888"/>
          <rect x="14.2" y="54.5" width="0.6" height="0.5" rx="0.2" fill="#666"/>
        </g>

        {/* === SOOT MARKS near chimney base === */}
        <circle cx="40" cy="50" r="0.6" fill="rgba(30,30,30,0.2)"/>
        <circle cx="42" cy="51.5" r="0.5" fill="rgba(30,30,30,0.15)"/>
        <circle cx="46" cy="50.5" r="0.4" fill="rgba(30,30,30,0.18)"/>
        <circle cx="48" cy="51" r="0.3" fill="rgba(30,30,30,0.12)"/>
      </svg>
    </div>
  );
}
