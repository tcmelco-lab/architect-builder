/*
  DoorScene – "Front Door"
  Animatable CSS classes:
    .d-door-swing    – the door panel (for open/close animation)
    .d-mat-pulse     – the welcome mat (for subtle pulse/glow)
    .d-plant-sway-l  – left potted plant (gentle sway)
    .d-plant-sway-r  – right potted plant (gentle sway)
    .d-bell-ring     – doorbell button (ring animation)
    .d-person-wave   – visitor character arm wave
    .d-light-flicker – transom window glow flicker
*/
export default function DoorScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="d-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="d-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="d-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="d-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="d-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="d-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Brick wall gradients */}
          <linearGradient id="d-brick-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c4553a"/>
            <stop offset="50%" stopColor="#a8422e"/>
            <stop offset="100%" stopColor="#8e3525"/>
          </linearGradient>
          <linearGradient id="d-brick-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8e3525"/>
            <stop offset="100%" stopColor="#6e2518"/>
          </linearGradient>

          {/* Door gradients */}
          <linearGradient id="d-door-face" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5c3a1e"/>
            <stop offset="40%" stopColor="#4a2e16"/>
            <stop offset="100%" stopColor="#3a2210"/>
          </linearGradient>
          <linearGradient id="d-doorframe" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5f0e8"/>
            <stop offset="100%" stopColor="#d8d0c0"/>
          </linearGradient>

          {/* Transom window glow */}
          <radialGradient id="d-transom-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#fff8cc"/>
            <stop offset="60%" stopColor="#ffe866"/>
            <stop offset="100%" stopColor="#e8c020"/>
          </radialGradient>

          {/* Pot gradient */}
          <linearGradient id="d-pot" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c87040"/>
            <stop offset="100%" stopColor="#8a4020"/>
          </linearGradient>

          {/* Plant leaf gradient */}
          <linearGradient id="d-leaf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5aaa40"/>
            <stop offset="100%" stopColor="#2e7a20"/>
          </linearGradient>

          {/* Welcome mat */}
          <linearGradient id="d-mat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b6914"/>
            <stop offset="50%" stopColor="#7a5c12"/>
            <stop offset="100%" stopColor="#6a4e0f"/>
          </linearGradient>

          {/* Person body */}
          <linearGradient id="d-person-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4488cc"/>
            <stop offset="100%" stopColor="#336699"/>
          </linearGradient>

          {/* Person head */}
          <radialGradient id="d-person-head" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#f5c8a0"/>
            <stop offset="100%" stopColor="#d4a070"/>
          </radialGradient>

          {/* Brass/gold for hardware */}
          <radialGradient id="d-brass" cx="0.35" cy="0.35">
            <stop offset="0%" stopColor="#f0d060"/>
            <stop offset="100%" stopColor="#b8880a"/>
          </radialGradient>

          {/* Doorbell */}
          <radialGradient id="d-bell-btn" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#cccccc"/>
          </radialGradient>
        </defs>

        {/* === PLATFORM === */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#d-grass-top)" filter="url(#d-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#d-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#d-grass-right)"/>

        {/* === BRICK WALL SECTION === */}
        {/* Front face of wall */}
        <rect x="22" y="20" width="36" height="42" fill="url(#d-brick-front)" filter="url(#d-shadow)"/>
        {/* Side face of wall (isometric right) */}
        <polygon points="58,20 70,15 70,57 58,62" fill="url(#d-brick-side)"/>
        {/* Wall top face */}
        <polygon points="22,20 58,20 70,15 34,15" fill="#d06848"/>

        {/* Brick detail lines on front face */}
        <g opacity="0.2" stroke="#6e2518" strokeWidth="0.3">
          <line x1="22" y1="25" x2="58" y2="25"/>
          <line x1="22" y1="29" x2="58" y2="29"/>
          <line x1="22" y1="33" x2="58" y2="33"/>
          <line x1="22" y1="37" x2="58" y2="37"/>
          <line x1="22" y1="41" x2="58" y2="41"/>
          <line x1="22" y1="45" x2="58" y2="45"/>
          <line x1="22" y1="49" x2="58" y2="49"/>
          <line x1="22" y1="53" x2="58" y2="53"/>
          <line x1="22" y1="57" x2="58" y2="57"/>
          {/* Vertical brick offsets - alternating rows */}
          <line x1="28" y1="25" x2="28" y2="29"/>
          <line x1="34" y1="25" x2="34" y2="29"/>
          <line x1="40" y1="25" x2="40" y2="29"/>
          <line x1="46" y1="25" x2="46" y2="29"/>
          <line x1="52" y1="25" x2="52" y2="29"/>
          <line x1="25" y1="29" x2="25" y2="33"/>
          <line x1="31" y1="29" x2="31" y2="33"/>
          <line x1="37" y1="29" x2="37" y2="33"/>
          <line x1="43" y1="29" x2="43" y2="33"/>
          <line x1="49" y1="29" x2="49" y2="33"/>
          <line x1="55" y1="29" x2="55" y2="33"/>
          <line x1="28" y1="33" x2="28" y2="37"/>
          <line x1="34" y1="33" x2="34" y2="37"/>
          <line x1="40" y1="33" x2="40" y2="37"/>
          <line x1="46" y1="33" x2="46" y2="37"/>
          <line x1="52" y1="33" x2="52" y2="37"/>
          <line x1="25" y1="37" x2="25" y2="41"/>
          <line x1="31" y1="37" x2="31" y2="41"/>
          <line x1="37" y1="37" x2="37" y2="41"/>
          <line x1="43" y1="37" x2="43" y2="41"/>
          <line x1="49" y1="37" x2="49" y2="41"/>
          <line x1="55" y1="37" x2="55" y2="41"/>
        </g>

        {/* Brick detail on side face */}
        <g opacity="0.15" stroke="#4e1510" strokeWidth="0.25">
          <line x1="58" y1="25" x2="70" y2="20"/>
          <line x1="58" y1="29" x2="70" y2="24"/>
          <line x1="58" y1="33" x2="70" y2="28"/>
          <line x1="58" y1="37" x2="70" y2="32"/>
          <line x1="58" y1="41" x2="70" y2="36"/>
          <line x1="58" y1="45" x2="70" y2="40"/>
          <line x1="58" y1="49" x2="70" y2="44"/>
          <line x1="58" y1="53" x2="70" y2="48"/>
          <line x1="58" y1="57" x2="70" y2="52"/>
        </g>

        {/* === DOOR FRAME === */}
        {/* Outer frame (white trim) */}
        <rect x="33" y="30" width="14" height="32" rx="0.5" fill="url(#d-doorframe)" filter="url(#d-shadow)"/>

        {/* === SEMICIRCULAR TRANSOM WINDOW === */}
        <path d="M34,35 A6,6 0 0 1 46,35 L46,35 L34,35 Z" fill="url(#d-doorframe)"/>
        <path d="M35,35 A5,5 0 0 1 45,35 L45,35 L35,35 Z" fill="url(#d-transom-glow)" className="d-light-flicker" filter="url(#d-glow)"/>
        {/* Transom mullions */}
        <line x1="40" y1="30" x2="40" y2="35" stroke="#c8c0b0" strokeWidth="0.5"/>
        <line x1="37" y1="31.5" x2="37" y2="35" stroke="#c8c0b0" strokeWidth="0.4"/>
        <line x1="43" y1="31.5" x2="43" y2="35" stroke="#c8c0b0" strokeWidth="0.4"/>
        {/* Arch top of transom */}
        <path d="M34,35 A6,6 0 0 1 46,35" fill="none" stroke="#b8b0a0" strokeWidth="0.6"/>

        {/* === THE DOOR ITSELF === */}
        <g className="d-door-swing">
          <rect x="34" y="35" width="12" height="27" fill="url(#d-door-face)"/>
          {/* Door panels (recessed rectangles) */}
          <rect x="35.5" y="37" width="4" height="6" rx="0.4" fill="none" stroke="#6e4828" strokeWidth="0.5"/>
          <rect x="40.5" y="37" width="4" height="6" rx="0.4" fill="none" stroke="#6e4828" strokeWidth="0.5"/>
          <rect x="35.5" y="45" width="4" height="9" rx="0.4" fill="none" stroke="#6e4828" strokeWidth="0.5"/>
          <rect x="40.5" y="45" width="4" height="9" rx="0.4" fill="none" stroke="#6e4828" strokeWidth="0.5"/>
          {/* Panel inner shading */}
          <rect x="35.8" y="37.3" width="3.4" height="5.4" rx="0.3" fill="#4a2e16" opacity="0.3"/>
          <rect x="40.8" y="37.3" width="3.4" height="5.4" rx="0.3" fill="#4a2e16" opacity="0.3"/>
          <rect x="35.8" y="45.3" width="3.4" height="8.4" rx="0.3" fill="#4a2e16" opacity="0.3"/>
          <rect x="40.8" y="45.3" width="3.4" height="8.4" rx="0.3" fill="#4a2e16" opacity="0.3"/>
          {/* Door handle/knob */}
          <circle cx="44" cy="50" r="1.2" fill="url(#d-brass)" filter="url(#d-shadow)"/>
          <circle cx="44" cy="50" r="0.5" fill="#8a6800"/>
          {/* Keyhole */}
          <ellipse cx="44" cy="52" rx="0.4" ry="0.7" fill="#2a1a08"/>
        </g>

        {/* === HOUSE NUMBER === */}
        <rect x="48" y="38" width="5" height="4" rx="0.5" fill="#222" filter="url(#d-shadow)"/>
        <text x="50.5" y="41.2" textAnchor="middle" fontSize="2.8" fontFamily="serif" fill="url(#d-brass)" fontWeight="bold">42</text>

        {/* === DOORBELL === */}
        <g className="d-bell-ring" filter="url(#d-shadow)">
          <rect x="48.5" y="48" width="2.5" height="3.5" rx="0.5" fill="#e8e0d8"/>
          <circle cx="49.75" cy="49.8" r="0.8" fill="url(#d-bell-btn)"/>
          <circle cx="49.75" cy="49.8" r="0.5" fill="#ffdd55"/>
        </g>

        {/* === WELCOME MAT === */}
        <g className="d-mat-pulse">
          {/* Mat is an isometric parallelogram on platform */}
          <polygon points="34,63 46,63 48,65 32,65" fill="url(#d-mat)" filter="url(#d-shadow)"/>
          {/* Mat border */}
          <polygon points="34.5,63.3 45.5,63.3 47.3,64.7 32.7,64.7" fill="none" stroke="#5a4008" strokeWidth="0.3"/>
          {/* WELCOME text */}
          <text x="40" y="64.5" textAnchor="middle" fontSize="1.6" fontFamily="sans-serif" fill="#3a2a05" letterSpacing="0.5" fontWeight="bold">WELCOME</text>
        </g>

        {/* === LEFT POTTED PLANT === */}
        <g className="d-plant-sway-l" filter="url(#d-shadow)">
          {/* Pot */}
          <path d="M25,62 L26,57 L30,57 L31,62 Z" fill="url(#d-pot)"/>
          <rect x="25.5" y="56" width="5" height="1.5" rx="0.3" fill="#d08050"/>
          {/* Soil */}
          <ellipse cx="28" cy="57" rx="2" ry="0.6" fill="#3a2a1a"/>
          {/* Leaves */}
          <path d="M28,57 Q26,52 24,51" stroke="url(#d-leaf)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
          <path d="M28,56 Q29,52 31,50" stroke="url(#d-leaf)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
          <path d="M28,56.5 Q27,53 26.5,52" stroke="#4a9a35" strokeWidth="0.9" fill="none" strokeLinecap="round"/>
          <path d="M28,55.5 Q30,53 31.5,52" stroke="#4a9a35" strokeWidth="0.9" fill="none" strokeLinecap="round"/>
          <path d="M28,56 Q28.5,51 28,49" stroke="url(#d-leaf)" strokeWidth="1" fill="none" strokeLinecap="round"/>
          {/* Flower */}
          <circle cx="24" cy="50.5" r="1.2" fill="#e84060"/>
          <circle cx="24" cy="50.5" r="0.5" fill="#ffdd55"/>
        </g>

        {/* === RIGHT POTTED PLANT === */}
        <g className="d-plant-sway-r" filter="url(#d-shadow)">
          {/* Pot */}
          <path d="M49,62 L50,57 L54,57 L55,62 Z" fill="url(#d-pot)"/>
          <rect x="49.5" y="56" width="5" height="1.5" rx="0.3" fill="#d08050"/>
          {/* Soil */}
          <ellipse cx="52" cy="57" rx="2" ry="0.6" fill="#3a2a1a"/>
          {/* Leaves */}
          <path d="M52,57 Q50,52 48.5,51" stroke="url(#d-leaf)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
          <path d="M52,56 Q53.5,52 55.5,50" stroke="url(#d-leaf)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
          <path d="M52,56.5 Q51,53 50.5,52" stroke="#4a9a35" strokeWidth="0.9" fill="none" strokeLinecap="round"/>
          <path d="M52,55.5 Q53.5,53 55,52" stroke="#4a9a35" strokeWidth="0.9" fill="none" strokeLinecap="round"/>
          <path d="M52,56 Q52.5,51 52,49" stroke="url(#d-leaf)" strokeWidth="1" fill="none" strokeLinecap="round"/>
          {/* Flower */}
          <circle cx="55.5" cy="49.5" r="1.2" fill="#cc55dd"/>
          <circle cx="55.5" cy="49.5" r="0.5" fill="#ffee88"/>
        </g>

        {/* === VISITOR CHARACTER === */}
        <g className="d-person-wave" filter="url(#d-shadow)">
          {/* Shadow on ground */}
          <ellipse cx="18" cy="63" rx="4" ry="1.5" fill="rgba(0,0,0,0.15)"/>
          {/* Body */}
          <rect x="15" y="54" width="6" height="8" rx="3" fill="url(#d-person-body)"/>
          {/* Head */}
          <circle cx="18" cy="51" r="3" fill="url(#d-person-head)"/>
          {/* Hair */}
          <path d="M15.5,50 Q16,47.5 18,47.5 Q20,47.5 20.5,50" fill="#4a3020" stroke="none"/>
          {/* Eyes */}
          <circle cx="17" cy="51" r="0.5" fill="#222"/>
          <circle cx="19" cy="51" r="0.5" fill="#222"/>
          {/* Smile */}
          <path d="M16.8,52.5 Q18,53.5 19.2,52.5" fill="none" stroke="#8a5030" strokeWidth="0.4" strokeLinecap="round"/>
          {/* Left arm (waving) */}
          <path d="M15,55 Q12,52 11,49" stroke="url(#d-person-body)" strokeWidth="2" strokeLinecap="round" fill="none"/>
          {/* Hand */}
          <circle cx="11" cy="49" r="1" fill="url(#d-person-head)"/>
          {/* Right arm (down) */}
          <path d="M21,55 Q22,58 21.5,61" stroke="url(#d-person-body)" strokeWidth="2" strokeLinecap="round" fill="none"/>
          {/* Legs */}
          <path d="M16.5,62 L16,65" stroke="#3a3a6a" strokeWidth="2" strokeLinecap="round"/>
          <path d="M19.5,62 L20,65" stroke="#3a3a6a" strokeWidth="2" strokeLinecap="round"/>
          {/* Shoes */}
          <ellipse cx="16" cy="65.5" rx="1.5" ry="0.8" fill="#2a2a2a"/>
          <ellipse cx="20" cy="65.5" rx="1.5" ry="0.8" fill="#2a2a2a"/>
        </g>

        {/* === OVERHEAD LAMP === */}
        <g filter="url(#d-glow)">
          <rect x="39" y="26" width="2" height="4" rx="0.3" fill="#4a4a4a"/>
          <path d="M37.5,30 L42.5,30 L41.5,32 L38.5,32 Z" fill="#2a2a2a"/>
          <ellipse cx="40" cy="32.5" rx="1.5" ry="0.7" fill="#fff4aa" opacity="0.7"/>
        </g>

        {/* === STEPPING STONES (path to door) === */}
        <ellipse cx="35" cy="66" rx="2.5" ry="1" fill="#a09888" opacity="0.6"/>
        <ellipse cx="30" cy="67.5" rx="2.2" ry="0.9" fill="#9a9080" opacity="0.5"/>
        <ellipse cx="25" cy="66.5" rx="2" ry="0.8" fill="#9a9080" opacity="0.4"/>
      </svg>
    </div>
  );
}
