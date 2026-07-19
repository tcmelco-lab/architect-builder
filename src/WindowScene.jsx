{/*
  WindowScene — A window set in a brick wall section with flower box below,
  colorful flowers, curtains visible inside, cross-frame panes, shutters,
  and a cat sitting on the windowsill.

  Animatable CSS classes:
    .w-curtain-left   — left curtain (sway animation)
    .w-curtain-right  — right curtain (sway animation)
    .w-cat-tail       — cat tail (gentle wave)
    .w-flower1        — first flower (gentle bob)
    .w-flower2        — second flower (gentle bob, offset)
    .w-flower3        — third flower (gentle bob, offset)
    .w-butterfly      — butterfly near flowers (float animation)
    .w-person         — person standing near window (idle animation)
*/}

export default function WindowScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="w-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="w-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="w-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="w-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="w-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="w-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="w-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Brick wall gradients */}
          <linearGradient id="w-wall-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c4785a"/>
            <stop offset="50%" stopColor="#b06848"/>
            <stop offset="100%" stopColor="#9a5838"/>
          </linearGradient>
          <linearGradient id="w-wall-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8e4c32"/>
            <stop offset="100%" stopColor="#703a24"/>
          </linearGradient>
          <linearGradient id="w-wall-top" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d08a6a"/>
            <stop offset="100%" stopColor="#b87050"/>
          </linearGradient>

          {/* Window frame gradient */}
          <linearGradient id="w-frame" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5f0e8"/>
            <stop offset="100%" stopColor="#d8d0c4"/>
          </linearGradient>

          {/* Glass gradient */}
          <linearGradient id="w-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a8d8f0"/>
            <stop offset="40%" stopColor="#88c4e8"/>
            <stop offset="100%" stopColor="#6ab0d8"/>
          </linearGradient>

          {/* Shutter gradient */}
          <linearGradient id="w-shutter" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2e7d5a"/>
            <stop offset="50%" stopColor="#256b4a"/>
            <stop offset="100%" stopColor="#1c5a3a"/>
          </linearGradient>

          {/* Curtain gradient */}
          <linearGradient id="w-curtain" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f0e0d0"/>
            <stop offset="50%" stopColor="#fff8f0"/>
            <stop offset="100%" stopColor="#e8d8c8"/>
          </linearGradient>

          {/* Flower box gradient */}
          <linearGradient id="w-flowerbox" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5e3c"/>
            <stop offset="100%" stopColor="#5c3d26"/>
          </linearGradient>
          <linearGradient id="w-flowerbox-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6b4a2e"/>
            <stop offset="100%" stopColor="#4a3018"/>
          </linearGradient>

          {/* Flower gradients */}
          <radialGradient id="w-flower-red" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#ff6b6b"/>
            <stop offset="100%" stopColor="#d83030"/>
          </radialGradient>
          <radialGradient id="w-flower-yellow" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#ffe066"/>
            <stop offset="100%" stopColor="#f0b030"/>
          </radialGradient>
          <radialGradient id="w-flower-purple" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#c88aff"/>
            <stop offset="100%" stopColor="#8040c0"/>
          </radialGradient>
          <radialGradient id="w-flower-pink" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#ffaacc"/>
            <stop offset="100%" stopColor="#e06090"/>
          </radialGradient>

          {/* Cat gradient */}
          <linearGradient id="w-cat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a3a3a"/>
            <stop offset="100%" stopColor="#1a1a1a"/>
          </linearGradient>

          {/* Person shirt */}
          <linearGradient id="w-shirt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a90d0"/>
            <stop offset="100%" stopColor="#3070b0"/>
          </linearGradient>

          {/* Sill gradient */}
          <linearGradient id="w-sill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8e0d8"/>
            <stop offset="100%" stopColor="#c8c0b8"/>
          </linearGradient>
        </defs>

        {/* ===== PLATFORM ===== */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#w-grass-top)" filter="url(#w-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#w-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#w-grass-right)"/>

        {/* ===== BRICK WALL SECTION ===== */}
        {/* Wall front face */}
        <polygon points="25,60 60,60 60,18 25,18" fill="url(#w-wall-front)" filter="url(#w-shadow)"/>
        {/* Wall side face (isometric right) */}
        <polygon points="60,18 75,12 75,54 60,60" fill="url(#w-wall-side)"/>
        {/* Wall top face */}
        <polygon points="25,18 40,12 75,12 60,18" fill="url(#w-wall-top)"/>

        {/* Brick pattern on front wall */}
        <g opacity="0.3" stroke="#7a4028" strokeWidth="0.3" fill="none">
          {/* Horizontal mortar lines */}
          <line x1="25" y1="22" x2="60" y2="22"/>
          <line x1="25" y1="26" x2="60" y2="26"/>
          <line x1="25" y1="30" x2="60" y2="30"/>
          <line x1="25" y1="54" x2="60" y2="54"/>
          <line x1="25" y1="58" x2="60" y2="58"/>
          {/* Vertical mortar lines — staggered */}
          <line x1="30" y1="18" x2="30" y2="22"/>
          <line x1="37" y1="18" x2="37" y2="22"/>
          <line x1="44" y1="18" x2="44" y2="22"/>
          <line x1="51" y1="18" x2="51" y2="22"/>
          <line x1="58" y1="18" x2="58" y2="22"/>
          <line x1="27" y1="22" x2="27" y2="26"/>
          <line x1="34" y1="22" x2="34" y2="26"/>
          <line x1="41" y1="22" x2="41" y2="26"/>
          <line x1="48" y1="22" x2="48" y2="26"/>
          <line x1="55" y1="22" x2="55" y2="26"/>
          <line x1="30" y1="26" x2="30" y2="30"/>
          <line x1="37" y1="26" x2="37" y2="30"/>
          <line x1="44" y1="26" x2="44" y2="30"/>
          <line x1="51" y1="26" x2="51" y2="30"/>
          <line x1="58" y1="26" x2="58" y2="30"/>
          {/* Bottom rows */}
          <line x1="28" y1="54" x2="28" y2="58"/>
          <line x1="35" y1="54" x2="35" y2="58"/>
          <line x1="42" y1="54" x2="42" y2="58"/>
          <line x1="49" y1="54" x2="49" y2="58"/>
          <line x1="56" y1="54" x2="56" y2="58"/>
          <line x1="31" y1="58" x2="31" y2="60"/>
          <line x1="38" y1="58" x2="38" y2="60"/>
          <line x1="45" y1="58" x2="45" y2="60"/>
          <line x1="52" y1="58" x2="52" y2="60"/>
        </g>

        {/* Brick pattern on side wall */}
        <g opacity="0.25" stroke="#5a3018" strokeWidth="0.25" fill="none">
          <line x1="60" y1="22" x2="75" y2="16"/>
          <line x1="60" y1="26" x2="75" y2="20"/>
          <line x1="60" y1="30" x2="75" y2="24"/>
          <line x1="60" y1="50" x2="75" y2="44"/>
          <line x1="60" y1="54" x2="75" y2="48"/>
          <line x1="63" y1="16" x2="63" y2="22"/>
          <line x1="67" y1="14" x2="67" y2="20"/>
          <line x1="71" y1="12.5" x2="71" y2="18"/>
        </g>

        {/* ===== WINDOW FRAME ===== */}
        {/* Window opening — recessed */}
        <rect x="33" y="30" width="19" height="18" rx="0.5" fill="#2a2530"/>

        {/* Curtains inside */}
        <path d="M34,30.5 Q36,35 34.5,40 Q36,38 37,40 Q36.5,36 37.5,31" fill="url(#w-curtain)" opacity="0.85" className="w-curtain-left"/>
        <path d="M51,30.5 Q49,35 50.5,40 Q49,38 48,40 Q48.5,36 47.5,31" fill="url(#w-curtain)" opacity="0.85" className="w-curtain-right"/>

        {/* Glass panes */}
        <rect x="34" y="31" width="8" height="7.5" fill="url(#w-glass)" opacity="0.7"/>
        <rect x="43" y="31" width="8" height="7.5" fill="url(#w-glass)" opacity="0.7"/>
        <rect x="34" y="39.5" width="8" height="7.5" fill="url(#w-glass)" opacity="0.6"/>
        <rect x="43" y="39.5" width="8" height="7.5" fill="url(#w-glass)" opacity="0.6"/>

        {/* Glass reflection highlights */}
        <path d="M35,32 L37,32 L35,36 Z" fill="rgba(255,255,255,0.25)"/>
        <path d="M44,32 L46,32 L44,36 Z" fill="rgba(255,255,255,0.25)"/>

        {/* Cross frame (mullions) */}
        <rect x="33" y="38.5" width="19" height="1.2" rx="0.3" fill="url(#w-frame)"/>
        <rect x="41.8" y="30" width="1.4" height="18" rx="0.3" fill="url(#w-frame)"/>

        {/* Outer frame */}
        <rect x="32" y="29" width="21" height="1.2" rx="0.4" fill="url(#w-frame)"/>
        <rect x="32" y="47.8" width="21" height="1.2" rx="0.4" fill="url(#w-frame)"/>
        <rect x="32" y="29" width="1.2" height="20" rx="0.4" fill="url(#w-frame)"/>
        <rect x="51.8" y="29" width="1.2" height="20" rx="0.4" fill="url(#w-frame)"/>

        {/* ===== WINDOWSILL ===== */}
        <rect x="31" y="48.5" width="23" height="2" rx="0.4" fill="url(#w-sill)" filter="url(#w-shadow)"/>

        {/* ===== SHUTTERS ===== */}
        {/* Left shutter */}
        <rect x="28" y="29" width="4" height="20" rx="0.5" fill="url(#w-shutter)" filter="url(#w-shadow)"/>
        <line x1="29" y1="32" x2="31" y2="32" stroke="#1c4a30" strokeWidth="0.3" opacity="0.5"/>
        <line x1="29" y1="34" x2="31" y2="34" stroke="#1c4a30" strokeWidth="0.3" opacity="0.5"/>
        <line x1="29" y1="36" x2="31" y2="36" stroke="#1c4a30" strokeWidth="0.3" opacity="0.5"/>
        <line x1="29" y1="38" x2="31" y2="38" stroke="#1c4a30" strokeWidth="0.3" opacity="0.5"/>
        <line x1="29" y1="40" x2="31" y2="40" stroke="#1c4a30" strokeWidth="0.3" opacity="0.5"/>
        <line x1="29" y1="42" x2="31" y2="42" stroke="#1c4a30" strokeWidth="0.3" opacity="0.5"/>
        <line x1="29" y1="44" x2="31" y2="44" stroke="#1c4a30" strokeWidth="0.3" opacity="0.5"/>
        <line x1="29" y1="46" x2="31" y2="46" stroke="#1c4a30" strokeWidth="0.3" opacity="0.5"/>
        {/* Right shutter */}
        <rect x="53" y="29" width="4" height="20" rx="0.5" fill="url(#w-shutter)" filter="url(#w-shadow)"/>
        <line x1="54" y1="32" x2="56" y2="32" stroke="#1c4a30" strokeWidth="0.3" opacity="0.5"/>
        <line x1="54" y1="34" x2="56" y2="34" stroke="#1c4a30" strokeWidth="0.3" opacity="0.5"/>
        <line x1="54" y1="36" x2="56" y2="36" stroke="#1c4a30" strokeWidth="0.3" opacity="0.5"/>
        <line x1="54" y1="38" x2="56" y2="38" stroke="#1c4a30" strokeWidth="0.3" opacity="0.5"/>
        <line x1="54" y1="40" x2="56" y2="40" stroke="#1c4a30" strokeWidth="0.3" opacity="0.5"/>
        <line x1="54" y1="42" x2="56" y2="42" stroke="#1c4a30" strokeWidth="0.3" opacity="0.5"/>
        <line x1="54" y1="44" x2="56" y2="44" stroke="#1c4a30" strokeWidth="0.3" opacity="0.5"/>
        <line x1="54" y1="46" x2="56" y2="46" stroke="#1c4a30" strokeWidth="0.3" opacity="0.5"/>

        {/* ===== CAT ON WINDOWSILL ===== */}
        <g className="w-cat" filter="url(#w-shadow)">
          {/* Cat body */}
          <ellipse cx="47" cy="47.5" rx="2.8" ry="1.8" fill="url(#w-cat)"/>
          {/* Cat head */}
          <circle cx="49.2" cy="45.8" r="1.8" fill="url(#w-cat)"/>
          {/* Cat ears */}
          <polygon points="48.2,44.2 48.6,42.8 49.2,44" fill="#2a2a2a"/>
          <polygon points="49.8,44 50.4,42.8 50.8,44.2" fill="#2a2a2a"/>
          {/* Ear inners */}
          <polygon points="48.5,44 48.7,43.2 49,43.9" fill="#6a4a4a"/>
          <polygon points="50,43.9 50.3,43.2 50.5,44" fill="#6a4a4a"/>
          {/* Cat eyes */}
          <ellipse cx="48.6" cy="45.8" rx="0.5" ry="0.6" fill="#55cc55"/>
          <ellipse cx="49.8" cy="45.8" rx="0.5" ry="0.6" fill="#55cc55"/>
          <ellipse cx="48.6" cy="45.8" rx="0.15" ry="0.5" fill="#111"/>
          <ellipse cx="49.8" cy="45.8" rx="0.15" ry="0.5" fill="#111"/>
          {/* Cat nose */}
          <polygon points="49,46.5 49.2,46.3 49.4,46.5" fill="#ff8888"/>
          {/* Cat tail */}
          <path d="M44.2,47 Q42.5,45 43,43.5 Q43.5,42 44.5,43" stroke="#2a2a2a" strokeWidth="1.2" strokeLinecap="round" fill="none" className="w-cat-tail"/>
          {/* Cat paws visible on sill edge */}
          <ellipse cx="46" cy="48.8" rx="0.7" ry="0.4" fill="#2a2a2a"/>
          <ellipse cx="48.5" cy="48.8" rx="0.7" ry="0.4" fill="#2a2a2a"/>
        </g>

        {/* ===== FLOWER BOX ===== */}
        <g filter="url(#w-shadow)">
          {/* Box top face */}
          <rect x="33" y="50.5" width="19" height="2" rx="0.3" fill="url(#w-flowerbox)"/>
          {/* Box front face */}
          <rect x="33" y="52.5" width="19" height="4" rx="0.3" fill="url(#w-flowerbox-front)"/>
          {/* Box decorative trim */}
          <rect x="33" y="52.5" width="19" height="0.6" fill="#7a5030" opacity="0.5"/>
          {/* Soil visible at top */}
          <rect x="33.5" y="50.5" width="18" height="1.5" rx="0.2" fill="#4a3020"/>
        </g>

        {/* ===== FLOWERS ===== */}
        {/* Stems */}
        <g stroke="#3a8030" strokeWidth="0.5" fill="none">
          <path d="M36,50.5 L36,46"/>
          <path d="M39,50.5 L38.5,45.5"/>
          <path d="M42.5,50.5 L42.5,44.5"/>
          <path d="M46,50.5 L46.5,46"/>
          <path d="M49,50.5 L49.5,45"/>
        </g>
        {/* Leaves */}
        <g fill="#4a9a30" opacity="0.8">
          <ellipse cx="35.5" cy="48.5" rx="1" ry="0.4" transform="rotate(-20 35.5 48.5)"/>
          <ellipse cx="39.2" cy="48" rx="1" ry="0.4" transform="rotate(15 39.2 48)"/>
          <ellipse cx="42" cy="47" rx="1" ry="0.4" transform="rotate(-10 42 47)"/>
          <ellipse cx="47" cy="48" rx="1" ry="0.4" transform="rotate(20 47 48)"/>
          <ellipse cx="49.8" cy="47.5" rx="1" ry="0.4" transform="rotate(-15 49.8 47.5)"/>
        </g>
        {/* Red flower */}
        <g className="w-flower1">
          <circle cx="36" cy="45.5" r="1.5" fill="url(#w-flower-red)"/>
          <circle cx="36" cy="45.5" r="0.5" fill="#ffee44"/>
        </g>
        {/* Yellow flower */}
        <g className="w-flower2">
          <circle cx="39" cy="45" r="1.3" fill="url(#w-flower-yellow)"/>
          <circle cx="39" cy="45" r="0.4" fill="#8b5a00"/>
        </g>
        {/* Purple flower */}
        <g className="w-flower3">
          <circle cx="42.5" cy="44" r="1.4" fill="url(#w-flower-purple)"/>
          <circle cx="42.5" cy="44" r="0.45" fill="#fff8aa"/>
        </g>
        {/* Pink flower */}
        <g className="w-flower1">
          <circle cx="46.5" cy="45.5" r="1.2" fill="url(#w-flower-pink)"/>
          <circle cx="46.5" cy="45.5" r="0.4" fill="#ff4488"/>
        </g>
        {/* Another red flower */}
        <g className="w-flower2">
          <circle cx="49.5" cy="44.5" r="1.3" fill="url(#w-flower-red)"/>
          <circle cx="49.5" cy="44.5" r="0.45" fill="#ffdd33"/>
        </g>

        {/* ===== BUTTERFLY ===== */}
        <g className="w-butterfly" filter="url(#w-glow)">
          <ellipse cx="55" cy="42" rx="0.3" ry="0.8" fill="#333"/>
          <ellipse cx="54.2" cy="41.5" rx="1" ry="0.7" fill="#ff88cc" opacity="0.8" transform="rotate(-20 54.2 41.5)"/>
          <ellipse cx="55.8" cy="41.5" rx="1" ry="0.7" fill="#ff88cc" opacity="0.8" transform="rotate(20 55.8 41.5)"/>
          <ellipse cx="54.4" cy="42.5" rx="0.7" ry="0.5" fill="#ffaadd" opacity="0.7" transform="rotate(-15 54.4 42.5)"/>
          <ellipse cx="55.6" cy="42.5" rx="0.7" ry="0.5" fill="#ffaadd" opacity="0.7" transform="rotate(15 55.6 42.5)"/>
        </g>

        {/* ===== PERSON LOOKING AT WINDOW ===== */}
        <g className="w-person" filter="url(#w-shadow)">
          {/* Shadow on ground */}
          <ellipse cx="18" cy="62" rx="3.5" ry="1.2" fill="rgba(0,0,0,0.15)"/>
          {/* Legs */}
          <rect x="16.5" y="61" width="1.5" height="4" rx="0.5" fill="#4a4a60"/>
          <rect x="19" y="61" width="1.5" height="4" rx="0.5" fill="#4a4a60"/>
          {/* Shoes */}
          <ellipse cx="17.2" cy="65.2" rx="1.1" ry="0.6" fill="#3a3030"/>
          <ellipse cx="19.8" cy="65.2" rx="1.1" ry="0.6" fill="#3a3030"/>
          {/* Body */}
          <rect x="15.5" y="55" width="6" height="7" rx="2.5" fill="url(#w-shirt)"/>
          {/* Arms */}
          <path d="M15.5,56 Q13,58 13.5,60" stroke="#4a90d0" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          <path d="M21.5,56 Q23.5,58 23,60" stroke="#4a90d0" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          {/* Hands */}
          <circle cx="13.5" cy="60.2" r="0.8" fill="#f0c8a0"/>
          <circle cx="23" cy="60.2" r="0.8" fill="#f0c8a0"/>
          {/* Neck */}
          <rect x="17.5" y="53.5" width="2" height="2" rx="0.5" fill="#f0c8a0"/>
          {/* Head */}
          <circle cx="18.5" cy="52" r="3" fill="#f0c8a0"/>
          {/* Hair */}
          <path d="M15.8,51 Q16,49 18.5,48.5 Q21,49 21.2,51" fill="#5a3020"/>
          <path d="M15.5,51.5 Q15.8,50 16.5,49.5" stroke="#5a3020" strokeWidth="0.8" fill="none"/>
          {/* Eyes (looking up at window) */}
          <circle cx="17.8" cy="51.8" r="0.5" fill="#fff"/>
          <circle cx="19.2" cy="51.8" r="0.5" fill="#fff"/>
          <circle cx="17.9" cy="51.6" r="0.25" fill="#2a4060"/>
          <circle cx="19.3" cy="51.6" r="0.25" fill="#2a4060"/>
          {/* Smile */}
          <path d="M17.8,53 Q18.5,53.5 19.2,53" stroke="#8a6050" strokeWidth="0.3" fill="none"/>
        </g>

        {/* ===== SMALL POTTED PLANT ON GROUND ===== */}
        <g filter="url(#w-shadow)">
          <rect x="68" y="54" width="3" height="3.5" rx="0.4" fill="#c06830"/>
          <rect x="67.8" y="53.5" width="3.4" height="1" rx="0.3" fill="#d07838"/>
          <ellipse cx="69.5" cy="53.5" rx="1.5" ry="0.6" fill="#3a8030"/>
          <path d="M69.5,53.5 L69.5,51" stroke="#4a9030" strokeWidth="0.5"/>
          <circle cx="69.5" cy="50.5" r="1" fill="url(#w-flower-yellow)"/>
          <circle cx="69.5" cy="50.5" r="0.35" fill="#6a4a00"/>
        </g>

        {/* ===== WATERING CAN ===== */}
        <g filter="url(#w-shadow)">
          <ellipse cx="72" cy="57.5" rx="2" ry="1.5" fill="#7a9aaa"/>
          <rect x="70.2" y="55.8" width="3.6" height="2.2" rx="0.8" fill="#6a8a9a"/>
          <path d="M73.5,56 Q75,55.5 76,54.5" stroke="#6a8a9a" strokeWidth="0.8" strokeLinecap="round" fill="none"/>
          <circle cx="76.2" cy="54.3" r="0.5" fill="#7a9aaa"/>
          <path d="M71,55.8 Q71.5,54.5 72.5,54.5 Q73,54.5 73,55.5" stroke="#6a8a9a" strokeWidth="0.6" fill="none"/>
        </g>
      </svg>
    </div>
  )
}
