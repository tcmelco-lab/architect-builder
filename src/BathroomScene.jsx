/*
  BathroomScene - Isometric bathroom with bathtub, sink, mirror, toilet,
  checkered tile floor, steam/water effects, and towel rack.

  Animatable CSS classes:
  - b-steam1, b-steam2, b-steam3: steam clouds rising from bathtub
  - b-water-drip: water drip from faucet
  - b-mirror-shine: mirror glint/shine effect
  - b-towel-sway: towel gentle movement
  - b-person-soak: person relaxing in bathtub
*/
export default function BathroomScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="hh-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="bth-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="bth-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.2" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="bth-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.5"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="bth-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="bth-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="bth-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Wall gradients */}
          <linearGradient id="bth-wall-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8f4f8"/>
            <stop offset="50%" stopColor="#d4ecf2"/>
            <stop offset="100%" stopColor="#c0dfe8"/>
          </linearGradient>
          <linearGradient id="bth-wall-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b8d8e4"/>
            <stop offset="100%" stopColor="#96c4d6"/>
          </linearGradient>

          {/* Tile pattern */}
          <pattern id="bth-tile-pattern" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
            <rect width="3" height="3" fill="#f0f0f0"/>
            <rect x="3" width="3" height="3" fill="#333"/>
            <rect y="3" width="3" height="3" fill="#333"/>
            <rect x="3" y="3" width="3" height="3" fill="#f0f0f0"/>
          </pattern>

          {/* Bathtub gradient */}
          <linearGradient id="bth-tub-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="40%" stopColor="#f4f4f4"/>
            <stop offset="100%" stopColor="#dcdcdc"/>
          </linearGradient>
          <linearGradient id="bth-tub-inner" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a8ddf5"/>
            <stop offset="60%" stopColor="#7cc4e8"/>
            <stop offset="100%" stopColor="#5ab0d8"/>
          </linearGradient>
          <linearGradient id="bth-tub-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e0e0e0"/>
            <stop offset="100%" stopColor="#b8b8b8"/>
          </linearGradient>

          {/* Sink gradient */}
          <linearGradient id="bth-sink-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#e8e8e8"/>
          </linearGradient>
          <radialGradient id="bth-sink-basin" cx="0.5" cy="0.4">
            <stop offset="0%" stopColor="#d0eaf5"/>
            <stop offset="100%" stopColor="#a0c8e0"/>
          </radialGradient>

          {/* Mirror gradient */}
          <linearGradient id="bth-mirror-g" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#e8f6ff"/>
            <stop offset="30%" stopColor="#c8e8f8"/>
            <stop offset="70%" stopColor="#b0d8ee"/>
            <stop offset="100%" stopColor="#a0cce4"/>
          </linearGradient>
          <linearGradient id="bth-mirror-frame" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c0a060"/>
            <stop offset="100%" stopColor="#8a6a30"/>
          </linearGradient>

          {/* Toilet gradient */}
          <linearGradient id="bth-toilet-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#e4e4e4"/>
          </linearGradient>
          <linearGradient id="bth-toilet-tank" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8f8f8"/>
            <stop offset="100%" stopColor="#d8d8d8"/>
          </linearGradient>

          {/* Towel gradient */}
          <linearGradient id="bth-towel-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f06080"/>
            <stop offset="50%" stopColor="#e04868"/>
            <stop offset="100%" stopColor="#c83858"/>
          </linearGradient>

          {/* Chrome/Metal gradient */}
          <linearGradient id="bth-chrome" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8e8e8"/>
            <stop offset="30%" stopColor="#c0c0c0"/>
            <stop offset="70%" stopColor="#a0a0a0"/>
            <stop offset="100%" stopColor="#888888"/>
          </linearGradient>

          {/* Steam gradient */}
          <radialGradient id="bth-steam-g" cx="0.5" cy="0.5">
            <stop offset="0%" stopColor="rgba(255,255,255,0.6)"/>
            <stop offset="100%" stopColor="rgba(255,255,255,0)"/>
          </radialGradient>

          {/* Person skin */}
          <linearGradient id="bth-skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5c8a0"/>
            <stop offset="100%" stopColor="#e8a878"/>
          </linearGradient>

          {/* Hair */}
          <linearGradient id="bth-hair" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5a3520"/>
            <stop offset="100%" stopColor="#3a2010"/>
          </linearGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#bth-grass-top)" filter="url(#bth-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#bth-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#bth-grass-right)"/>

        {/* Room floor - checkered tiles (isometric diamond clipped) */}
        <g>
          <clipPath id="bth-floor-clip">
            <polygon points="45,68 82,55 45,44 8,55"/>
          </clipPath>
          <g clipPath="url(#bth-floor-clip)">
            {/* Tile rows - isometric checkered pattern */}
            <rect x="5" y="42" width="80" height="30" fill="url(#bth-tile-pattern)" transform="skewX(-15) scale(1,0.6)" opacity="0.4"/>
            {/* Overlay individual tiles for better isometric look */}
            <polygon points="20,55 30,50 40,55 30,60" fill="#f8f8f8" opacity="0.5"/>
            <polygon points="30,60 40,55 50,60 40,65" fill="#2a2a2a" opacity="0.3"/>
            <polygon points="40,55 50,50 60,55 50,60" fill="#f8f8f8" opacity="0.5"/>
            <polygon points="50,60 60,55 70,60 60,65" fill="#2a2a2a" opacity="0.3"/>
            <polygon points="30,50 40,45 50,50 40,55" fill="#2a2a2a" opacity="0.3"/>
            <polygon points="50,50 60,45 70,50 60,55" fill="#f8f8f8" opacity="0.5"/>
            <polygon points="40,45 50,40 60,45 50,50" fill="#f8f8f8" opacity="0.5"/>
            <polygon points="60,45 70,40 80,45 70,50" fill="#2a2a2a" opacity="0.3"/>
            <polygon points="20,60 30,55 40,60 30,65" fill="#2a2a2a" opacity="0.3"/>
            <polygon points="10,55 20,50 30,55 20,60" fill="#2a2a2a" opacity="0.3"/>
          </g>
        </g>

        {/* Back wall (left-facing isometric) */}
        <polygon points="8,55 45,44 45,14 8,25" fill="url(#bth-wall-back)" filter="url(#bth-shadow)"/>
        {/* Side wall (right-facing isometric) */}
        <polygon points="45,44 82,55 82,25 45,14" fill="url(#bth-wall-side)"/>

        {/* Wall tile border (wainscoting) on back wall */}
        <polygon points="8,55 45,44 45,36 8,47" fill="#c8e0ec" opacity="0.4"/>
        <line x1="8" y1="47" x2="45" y2="36" stroke="#a0c8d8" strokeWidth="0.4"/>

        {/* === BATHTUB (left side, claw foot) === */}
        <g filter="url(#bth-shadow)">
          {/* Tub body - isometric oval shape */}
          {/* Back rim */}
          <ellipse cx="24" cy="54" rx="11" ry="4" fill="url(#bth-tub-body)"/>
          {/* Front face of tub */}
          <path d="M13,54 L13,58 Q13,62 24,62 Q35,62 35,58 L35,54 Q35,58 24,58 Q13,58 13,54 Z" fill="url(#bth-tub-side)"/>
          {/* Tub rim (top ellipse) */}
          <ellipse cx="24" cy="54" rx="11" ry="4" fill="none" stroke="#ccc" strokeWidth="0.5"/>
          {/* Water inside */}
          <ellipse cx="24" cy="55" rx="9.5" ry="3" fill="url(#bth-tub-inner)" opacity="0.8"/>
          {/* Water surface shimmer */}
          <ellipse cx="22" cy="54.5" rx="3" ry="0.8" fill="rgba(255,255,255,0.3)"/>
          <ellipse cx="27" cy="55.5" rx="2" ry="0.5" fill="rgba(255,255,255,0.2)"/>

          {/* Claw feet */}
          <ellipse cx="16" cy="62.5" rx="1.2" ry="0.8" fill="#c0a040"/>
          <path d="M15.5,62 Q16,60.5 16.5,62" stroke="#b09030" strokeWidth="0.8" fill="none"/>
          <ellipse cx="32" cy="62.5" rx="1.2" ry="0.8" fill="#c0a040"/>
          <path d="M31.5,62 Q32,60.5 32.5,62" stroke="#b09030" strokeWidth="0.8" fill="none"/>
          <ellipse cx="18" cy="63.5" rx="1" ry="0.7" fill="#c0a040"/>
          <path d="M17.5,63 Q18,61.5 18.5,63" stroke="#b09030" strokeWidth="0.7" fill="none"/>
          <ellipse cx="30" cy="63.5" rx="1" ry="0.7" fill="#c0a040"/>
          <path d="M29.5,63 Q30,61.5 30.5,63" stroke="#b09030" strokeWidth="0.7" fill="none"/>

          {/* Faucet */}
          <rect x="13.5" y="50" width="1.5" height="5" rx="0.5" fill="url(#bth-chrome)"/>
          <path d="M14.25,50 Q14.25,48 16,48 L17.5,48" stroke="url(#bth-chrome)" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
          <circle cx="17.5" cy="48" r="0.6" fill="#a0a0a0"/>
          {/* Faucet handles */}
          <circle cx="13" cy="51" r="0.8" fill="#e04040"/>
          <circle cx="16" cy="50.5" r="0.8" fill="#4080e0"/>
        </g>

        {/* Water drip from faucet */}
        <ellipse cx="17.5" cy="49.5" rx="0.3" ry="0.5" fill="#80c8e8" opacity="0.7" className="b-water-drip"/>

        {/* Person in bathtub */}
        <g className="b-person-soak">
          {/* Head */}
          <circle cx="24" cy="50" r="2.8" fill="url(#bth-skin)"/>
          {/* Hair */}
          <path d="M21.5,49 Q22,46.5 24,46.5 Q26,46.5 26.5,49" fill="url(#bth-hair)"/>
          <path d="M21.8,49.5 Q22,47 24,47 Q26,47 26.2,49.5" fill="url(#bth-hair)"/>
          {/* Hair bun on top */}
          <circle cx="24" cy="46.8" r="1.5" fill="url(#bth-hair)"/>
          {/* Eyes closed (relaxing) */}
          <path d="M22.8,50.5 Q23.3,51 23.8,50.5" stroke="#6a4530" strokeWidth="0.4" fill="none"/>
          <path d="M24.5,50.5 Q25,51 25.5,50.5" stroke="#6a4530" strokeWidth="0.4" fill="none"/>
          {/* Relaxed smile */}
          <path d="M23.2,52 Q24,52.5 24.8,52" stroke="#b07050" strokeWidth="0.3" fill="none"/>
          {/* Arm resting on tub rim */}
          <path d="M28,54 Q30,53 32,53.5" stroke="#e8a878" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          <circle cx="32" cy="53.5" r="0.9" fill="url(#bth-skin)"/>
        </g>

        {/* Steam clouds */}
        <g filter="url(#bth-soft)">
          <circle cx="20" cy="46" r="2" fill="url(#bth-steam-g)" className="b-steam1"/>
          <circle cx="25" cy="43" r="2.5" fill="url(#bth-steam-g)" className="b-steam2"/>
          <circle cx="28" cy="45" r="1.8" fill="url(#bth-steam-g)" className="b-steam3"/>
          <circle cx="22" cy="41" r="1.5" fill="url(#bth-steam-g)" className="b-steam1"/>
        </g>

        {/* === SINK WITH MIRROR (back wall, right of center) === */}
        <g filter="url(#bth-shadow)">
          {/* Mirror frame on wall */}
          <rect x="54" y="18" width="12" height="16" rx="1.5" fill="url(#bth-mirror-frame)"/>
          {/* Mirror surface */}
          <rect x="55.5" y="19.5" width="9" height="13" rx="0.8" fill="url(#bth-mirror-g)"/>
          {/* Mirror shine */}
          <path d="M57,21 L58,20 L58,25 L57,26 Z" fill="rgba(255,255,255,0.4)" className="b-mirror-shine"/>
          <path d="M62,22 L62.5,21.5 L62.5,24 L62,24.5 Z" fill="rgba(255,255,255,0.2)"/>

          {/* Sink pedestal */}
          <rect x="57" y="41" width="6" height="10" rx="0.5" fill="url(#bth-sink-body)"/>
          {/* Sink basin (top) */}
          <ellipse cx="60" cy="41" rx="5.5" ry="2.5" fill="url(#bth-sink-body)"/>
          <ellipse cx="60" cy="41.5" rx="4" ry="1.8" fill="url(#bth-sink-basin)"/>
          {/* Sink front face */}
          <path d="M54.5,41 Q54.5,44 60,44 Q65.5,44 65.5,41" fill="url(#bth-sink-body)" stroke="#d0d0d0" strokeWidth="0.3"/>

          {/* Sink faucet */}
          <rect x="59.2" y="37.5" width="1.6" height="3.5" rx="0.5" fill="url(#bth-chrome)"/>
          <path d="M60,37.5 Q60,36 61.5,36 L62.5,36" stroke="url(#bth-chrome)" strokeWidth="0.8" strokeLinecap="round" fill="none"/>
          <ellipse cx="62.5" cy="36" rx="0.4" ry="0.3" fill="#999"/>
          {/* Handles */}
          <circle cx="58.5" cy="38.5" r="0.6" fill="#e04040"/>
          <circle cx="61.5" cy="38.5" r="0.6" fill="#4080e0"/>
        </g>

        {/* === TOILET (right side) === */}
        <g filter="url(#bth-shadow)">
          {/* Toilet base */}
          <ellipse cx="72" cy="56" rx="3.5" ry="2" fill="url(#bth-toilet-body)"/>
          {/* Toilet bowl front */}
          <path d="M68.5,53 L68.5,56 Q68.5,58 72,58 Q75.5,58 75.5,56 L75.5,53 Z" fill="url(#bth-toilet-body)"/>
          {/* Bowl top rim */}
          <ellipse cx="72" cy="53" rx="3.5" ry="2" fill="#f8f8f8" stroke="#e0e0e0" strokeWidth="0.3"/>
          {/* Bowl inner */}
          <ellipse cx="72" cy="53.2" rx="2.5" ry="1.3" fill="#d0e8f4"/>
          {/* Tank */}
          <rect x="69.5" y="47" width="5" height="6" rx="1" fill="url(#bth-toilet-tank)"/>
          {/* Tank top */}
          <rect x="69" y="46.5" width="6" height="1.2" rx="0.5" fill="#f0f0f0" stroke="#ddd" strokeWidth="0.2"/>
          {/* Flush handle */}
          <path d="M74.5,48.5 L76,48 L76.5,48.5" stroke="url(#bth-chrome)" strokeWidth="0.5" strokeLinecap="round" fill="none"/>
          {/* Toilet seat */}
          <ellipse cx="72" cy="53" rx="3.2" ry="1.8" fill="none" stroke="#e8e8e8" strokeWidth="0.8"/>
        </g>

        {/* === TOWEL RACK (on side wall) === */}
        <g filter="url(#bth-shadow)">
          {/* Rack bar mounts */}
          <circle cx="68" cy="33" r="0.8" fill="url(#bth-chrome)"/>
          <circle cx="78" cy="37" r="0.8" fill="url(#bth-chrome)"/>
          {/* Rack bar */}
          <line x1="68" y1="33" x2="78" y2="37" stroke="url(#bth-chrome)" strokeWidth="0.8" strokeLinecap="round"/>

          {/* Towel hanging */}
          <g className="b-towel-sway">
            <path d="M70,34 L70,42 Q71,43 72,42 L72,34.8" fill="url(#bth-towel-g)" opacity="0.9"/>
            <path d="M72.5,35 L72.5,43 Q73.5,44 74.5,43 L74.5,35.8" fill="url(#bth-towel-g)" opacity="0.85"/>
            {/* Towel stripe */}
            <line x1="70" y1="38" x2="72" y2="38" stroke="#ffffff" strokeWidth="0.4" opacity="0.5"/>
            <line x1="72.5" y1="39" x2="74.5" y2="39" stroke="#ffffff" strokeWidth="0.4" opacity="0.5"/>
          </g>

          {/* Second towel (blue) */}
          <g className="b-towel-sway">
            <path d="M75,36 L75,44 Q76,45 77,44 L77,36.8" fill="#4088cc" opacity="0.85"/>
            <line x1="75" y1="40" x2="77" y2="40" stroke="#ffffff" strokeWidth="0.3" opacity="0.4"/>
          </g>
        </g>

        {/* === BATH MAT === */}
        <ellipse cx="38" cy="63" rx="4" ry="1.8" fill="#e8c060" opacity="0.6"/>
        <ellipse cx="38" cy="63" rx="3.5" ry="1.5" fill="#f0d070" opacity="0.5"/>

        {/* === RUBBER DUCK on tub rim === */}
        <g>
          <ellipse cx="30" cy="53.5" rx="1.5" ry="1.2" fill="#ffe030"/>
          <circle cx="31" cy="52.5" r="0.9" fill="#ffe850"/>
          <path d="M31.6,52.5 L32.5,52.3 L32.5,52.7 Z" fill="#ff8020"/>
          <circle cx="31.3" cy="52.2" r="0.25" fill="#111"/>
        </g>

        {/* === SOAP/SHAMPOO BOTTLES near tub === */}
        <g>
          <rect x="35" y="52" width="1.5" height="3.5" rx="0.4" fill="#80c0a0"/>
          <rect x="34.8" y="51.5" width="1.9" height="0.8" rx="0.3" fill="#60a080"/>
          <rect x="37" y="53" width="1.2" height="2.5" rx="0.4" fill="#d080a0"/>
          <rect x="36.8" y="52.5" width="1.6" height="0.7" rx="0.3" fill="#b06080"/>
        </g>

        {/* === SMALL SHELF with items on back wall === */}
        <g>
          <path d="M12,34 L22,30 L22,31 L12,35 Z" fill="#d4b880"/>
          <path d="M22,30 L23,30.5 L23,31.5 L22,31 Z" fill="#b89860"/>
          {/* Items on shelf */}
          <rect x="14" y="30.5" width="1.2" height="2.5" rx="0.3" fill="#a0d0e8" transform="rotate(-5,14,30)"/>
          <rect x="16.5" y="29.5" width="1" height="2" rx="0.3" fill="#e8a0c0" transform="rotate(-5,16,29)"/>
          <circle cx="19" cy="30" r="0.8" fill="#f0e080"/>
        </g>

        {/* === TOILET PAPER HOLDER === */}
        <g>
          <line x1="77" y1="49" x2="79" y2="50" stroke="url(#bth-chrome)" strokeWidth="0.6" strokeLinecap="round"/>
          <ellipse cx="79" cy="50.5" rx="1.2" ry="1" fill="#f8f4f0"/>
          <ellipse cx="79" cy="50.5" rx="0.4" ry="0.4" fill="#d0c8c0"/>
        </g>

        {/* === SMALL PLANT in corner === */}
        <g filter="url(#bth-shadow)">
          <rect x="79" y="43" width="2.5" height="3" rx="0.5" fill="#c8885a"/>
          <ellipse cx="80.25" cy="43" rx="1.5" ry="0.8" fill="#a06830"/>
          <path d="M79.5,43 Q80.25,38 80,40 Q80.5,37 81,40 Q81.5,38 81,43" fill="#4a9050"/>
          <path d="M80,42 Q79,39 79.5,40.5" stroke="#3a7838" strokeWidth="0.5" fill="none"/>
          <path d="M80.5,42 Q82,39 81.5,40.5" stroke="#3a7838" strokeWidth="0.5" fill="none"/>
        </g>

        {/* === BUBBLES in water === */}
        <g>
          <circle cx="19" cy="54" r="0.5" fill="rgba(255,255,255,0.5)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.2"/>
          <circle cx="21" cy="53.5" r="0.4" fill="rgba(255,255,255,0.4)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.2"/>
          <circle cx="26" cy="54.5" r="0.6" fill="rgba(255,255,255,0.45)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.2"/>
          <circle cx="28" cy="53.8" r="0.35" fill="rgba(255,255,255,0.5)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.2"/>
          <circle cx="17" cy="55" r="0.3" fill="rgba(255,255,255,0.4)"/>
          <circle cx="23" cy="55.5" r="0.45" fill="rgba(255,255,255,0.35)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.15"/>
        </g>

        {/* Floor drain (isometric circle) */}
        <ellipse cx="50" cy="58" rx="1.2" ry="0.7" fill="#555" opacity="0.4"/>
        <ellipse cx="50" cy="58" rx="0.6" ry="0.35" fill="#333" opacity="0.5"/>
      </svg>
    </div>
  )
}
