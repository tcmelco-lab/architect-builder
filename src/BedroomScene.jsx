// Animated CSS classes:
// .br-zzz1, .br-zzz2, .br-zzz3 — floating Z letters (sleep animation)
// .br-lamp-glow — lamp light pulsing
// .br-stars — twinkling stars in window
// .br-curtain-left, .br-curtain-right — gentle curtain sway
// .br-blanket — subtle breathing movement on blanket

export default function BedroomScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="hh-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="br-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="br-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="br-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>
          {/* Platform gradients */}
          <linearGradient id="br-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="br-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="br-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>
          {/* Room wall gradients */}
          <linearGradient id="br-wall-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5c6a8a"/>
            <stop offset="100%" stopColor="#4a5570"/>
          </linearGradient>
          <linearGradient id="br-wall-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3d4a65"/>
            <stop offset="100%" stopColor="#2e3a50"/>
          </linearGradient>
          <linearGradient id="br-floor" x1="0" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#8b7355"/>
            <stop offset="100%" stopColor="#6b5540"/>
          </linearGradient>
          {/* Bed gradients */}
          <linearGradient id="br-bed-frame" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6b4a2a"/>
            <stop offset="100%" stopColor="#4a3018"/>
          </linearGradient>
          <linearGradient id="br-bed-frame-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5a3d20"/>
            <stop offset="100%" stopColor="#3d2810"/>
          </linearGradient>
          <linearGradient id="br-blanket-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6a8fc0"/>
            <stop offset="40%" stopColor="#5580b5"/>
            <stop offset="100%" stopColor="#4570a0"/>
          </linearGradient>
          <linearGradient id="br-blanket-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a6090"/>
            <stop offset="100%" stopColor="#2a4a70"/>
          </linearGradient>
          <linearGradient id="br-pillow-g" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#f5f0e8"/>
            <stop offset="100%" stopColor="#ddd5c8"/>
          </linearGradient>
          {/* Nightstand */}
          <linearGradient id="br-stand-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7a5535"/>
            <stop offset="100%" stopColor="#5a4025"/>
          </linearGradient>
          <linearGradient id="br-stand-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6a4a2a"/>
            <stop offset="100%" stopColor="#4a3018"/>
          </linearGradient>
          <linearGradient id="br-stand-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5a3d20"/>
            <stop offset="100%" stopColor="#3d2810"/>
          </linearGradient>
          {/* Lamp */}
          <linearGradient id="br-lamp-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffdd88"/>
            <stop offset="100%" stopColor="#eebb55"/>
          </linearGradient>
          <radialGradient id="br-lamp-light" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#fff8e0" stopOpacity="0.8"/>
            <stop offset="100%" stopColor="#ffdd88" stopOpacity="0"/>
          </radialGradient>
          {/* Window */}
          <linearGradient id="br-night-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0a0a2a"/>
            <stop offset="50%" stopColor="#151540"/>
            <stop offset="100%" stopColor="#1a1a50"/>
          </linearGradient>
          <linearGradient id="br-curtain-lg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8b3a5a"/>
            <stop offset="100%" stopColor="#6a2848"/>
          </linearGradient>
          <linearGradient id="br-curtain-rg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6a2848"/>
            <stop offset="100%" stopColor="#8b3a5a"/>
          </linearGradient>
          {/* Rug */}
          <radialGradient id="br-rug-g" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#b8445a"/>
            <stop offset="60%" stopColor="#983050"/>
            <stop offset="100%" stopColor="#702040"/>
          </radialGradient>
          {/* Person skin */}
          <linearGradient id="br-skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0c8a0"/>
            <stop offset="100%" stopColor="#d4a880"/>
          </linearGradient>
          {/* Hair */}
          <linearGradient id="br-hair" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a3020"/>
            <stop offset="100%" stopColor="#2a1810"/>
          </linearGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#br-grass-top)" filter="url(#br-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#br-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#br-grass-right)"/>

        {/* Room floor — isometric diamond inside the platform */}
        <polygon points="45,64 72,53 45,42 18,53" fill="url(#br-floor)" opacity="0.9"/>

        {/* Back wall (left-facing in isometric) */}
        <polygon points="18,53 45,42 45,16 18,27" fill="url(#br-wall-back)" filter="url(#br-shadow)"/>

        {/* Side wall (right-facing in isometric) */}
        <polygon points="45,42 72,53 72,27 45,16" fill="url(#br-wall-side)"/>

        {/* Baseboard trim on back wall */}
        <polygon points="18,53 45,42 45,40.5 18,51.5" fill="#3a4560" opacity="0.6"/>
        {/* Baseboard trim on side wall */}
        <polygon points="45,42 72,53 72,51.5 45,40.5" fill="#2a3550" opacity="0.6"/>

        {/* === WINDOW on back wall === */}
        <g>
          {/* Window frame */}
          <polygon points="27,38 38,33 38,22 27,27" fill="#5a4530" stroke="#4a3520" strokeWidth="0.4"/>
          {/* Night sky through window */}
          <polygon points="28,37 37,32.5 37,23 28,27.5" fill="url(#br-night-sky)"/>
          {/* Stars */}
          <g className="br-stars">
            <circle cx="30" cy="28" r="0.3" fill="#ffffff" opacity="0.9"/>
            <circle cx="33" cy="25" r="0.25" fill="#ffffff" opacity="0.7"/>
            <circle cx="35" cy="27.5" r="0.2" fill="#ffffff" opacity="0.8"/>
            <circle cx="31.5" cy="30" r="0.2" fill="#ffffff" opacity="0.6"/>
            <circle cx="34.5" cy="31" r="0.3" fill="#ffffff" opacity="0.7"/>
            <circle cx="29" cy="32" r="0.15" fill="#ffffff" opacity="0.5"/>
          </g>
          {/* Moon crescent */}
          <circle cx="35" cy="24.5" r="1.2" fill="#f0e8c0"/>
          <circle cx="35.5" cy="24.2" r="1" fill="url(#br-night-sky)"/>
          {/* Window cross bars */}
          <line x1="32.5" y1="22.5" x2="32.5" y2="35" stroke="#5a4530" strokeWidth="0.5"/>
          <line x1="27.5" y1="32" x2="37.5" y2="27.5" stroke="#5a4530" strokeWidth="0.5"/>
          {/* Curtain left */}
          <path d="M27,27 L27,38 L29.5,37 Q28.5,33 29,29 L28,27.5 Z" fill="url(#br-curtain-lg)" opacity="0.9" className="br-curtain-left"/>
          {/* Curtain right */}
          <path d="M38,22 L38,33 L35.5,34 Q36.5,28 36,24 L37,22.5 Z" fill="url(#br-curtain-rg)" opacity="0.9" className="br-curtain-right"/>
          {/* Curtain rod */}
          <line x1="26" y1="26.5" x2="39" y2="21.5" stroke="#8a6a40" strokeWidth="0.6" strokeLinecap="round"/>
          <circle cx="26" cy="26.5" r="0.5" fill="#aa8050"/>
          <circle cx="39" cy="21.5" r="0.5" fill="#aa8050"/>
        </g>

        {/* === RUG on the floor === */}
        <ellipse cx="38" cy="58" rx="8" ry="4" fill="url(#br-rug-g)" opacity="0.8" filter="url(#br-soft)"/>
        <ellipse cx="38" cy="58" rx="6" ry="3" fill="none" stroke="#c05570" strokeWidth="0.4" opacity="0.5"/>
        <ellipse cx="38" cy="58" rx="4" ry="2" fill="none" stroke="#d07080" strokeWidth="0.3" opacity="0.4"/>

        {/* === BED === */}
        <g filter="url(#br-shadow)">
          {/* Bed frame - isometric box shape */}
          {/* Top face of bed frame */}
          <polygon points="30,56 50,47 62,52 42,61" fill="url(#br-bed-frame)" opacity="0.5"/>
          {/* Front face of bed frame */}
          <polygon points="30,56 42,61 42,63 30,58" fill="url(#br-bed-frame-side)"/>
          {/* Right face of bed frame */}
          <polygon points="42,61 62,52 62,54 42,63" fill="url(#br-bed-frame)" opacity="0.7"/>

          {/* Headboard — tall isometric panel at the back */}
          <polygon points="50,47 62,52 62,44 50,39" fill="url(#br-bed-frame)"/>
          <polygon points="50,47 50,39 49,39.5 49,47.5" fill="url(#br-bed-frame-side)" opacity="0.8"/>
          {/* Headboard decorative panel */}
          <polygon points="51,46 60,51 60,46 51,41" fill="#5a3d20" opacity="0.3"/>

          {/* Mattress top face */}
          <polygon points="31,55.5 50,46.5 61,51.5 42,60.5" fill="#e8e0d8"/>

          {/* Blanket — draped over mattress */}
          <g className="br-blanket">
            {/* Blanket top face */}
            <polygon points="31,55 47,47.5 58,52 42,59.5" fill="url(#br-blanket-g)"/>
            {/* Blanket front drape */}
            <polygon points="31,55 42,59.5 42,61 31,56.5" fill="url(#br-blanket-side)"/>
            {/* Blanket right drape */}
            <polygon points="42,59.5 58,52 58,53.5 42,61" fill="url(#br-blanket-side)" opacity="0.8"/>
            {/* Blanket fold detail */}
            <path d="M34,55.5 Q38,53 42,54.5 Q46,52 50,50" fill="none" stroke="#3a6090" strokeWidth="0.3" opacity="0.5"/>
            <path d="M35,56.5 Q39,54 43,55.5" fill="none" stroke="#3a6090" strokeWidth="0.25" opacity="0.4"/>
          </g>

          {/* Pillows */}
          <g>
            {/* Pillow 1 (back) */}
            <ellipse cx="52" cy="47.5" rx="3.5" ry="2" fill="url(#br-pillow-g)" transform="rotate(-25 52 47.5)"/>
            <path d="M49.5,47 Q52,46 54.5,47.5" fill="none" stroke="#c8c0b0" strokeWidth="0.2" opacity="0.5"/>
            {/* Pillow 2 (front) */}
            <ellipse cx="49" cy="49.5" rx="3.2" ry="1.8" fill="url(#br-pillow-g)" transform="rotate(-25 49 49.5)"/>
            <path d="M46.8,49 Q49,48.2 51.2,49.5" fill="none" stroke="#c8c0b0" strokeWidth="0.2" opacity="0.5"/>
          </g>

          {/* Sleeping person silhouette */}
          <g>
            {/* Head on pillow */}
            <circle cx="50.5" cy="48" r="2.2" fill="url(#br-skin)"/>
            {/* Hair */}
            <path d="M48.5,47 Q49,45.5 50.5,45.5 Q52,45.5 52.5,47 Q53,46 52.5,45 Q51.5,44 50,44.2 Q48.5,44.5 48,46" fill="url(#br-hair)"/>
            {/* Closed eye */}
            <path d="M49.2,48.2 Q49.8,47.8 50.3,48.2" stroke="#6a4a30" strokeWidth="0.3" fill="none"/>
            {/* Nose hint */}
            <circle cx="49" cy="49" r="0.3" fill="#d4a880" opacity="0.6"/>
            {/* Body shape under blanket — bump */}
            <ellipse cx="42" cy="54" rx="6" ry="2.5" fill="#5580b5" opacity="0.3"/>
          </g>
        </g>

        {/* === NIGHTSTAND === */}
        <g filter="url(#br-shadow)">
          {/* Nightstand body - isometric box */}
          {/* Top face */}
          <polygon points="20,50 27,47 32,49.5 25,52.5" fill="url(#br-stand-top)"/>
          {/* Front face */}
          <polygon points="20,50 25,52.5 25,56 20,53.5" fill="url(#br-stand-front)"/>
          {/* Right face */}
          <polygon points="25,52.5 32,49.5 32,53 25,56" fill="url(#br-stand-side)"/>
          {/* Drawer line */}
          <line x1="20.3" y1="51.5" x2="24.7" y2="54" stroke="#3a2510" strokeWidth="0.3"/>
          {/* Drawer knob */}
          <circle cx="22.5" cy="52" r="0.4" fill="#aa8050"/>

          {/* Lamp on nightstand */}
          <g>
            {/* Lamp base */}
            <ellipse cx="24" cy="49" rx="1.8" ry="0.8" fill="#5a5a5a"/>
            {/* Lamp stem */}
            <rect x="23.5" y="45" width="1" height="4" rx="0.3" fill="#6a6a6a"/>
            {/* Lamp shade */}
            <path d="M21.5,45 L22.5,41 L25.5,41 L26.5,45 Z" fill="url(#br-lamp-shade)" className="br-lamp-glow"/>
            {/* Lamp glow effect */}
            <ellipse cx="24" cy="43" rx="4" ry="4" fill="url(#br-lamp-light)" opacity="0.4" className="br-lamp-glow"/>
            {/* Light top */}
            <line x1="22.5" y1="41" x2="25.5" y2="41" stroke="#ffeebb" strokeWidth="0.4"/>
          </g>
        </g>

        {/* === SLEEPING Z's === */}
        <g filter="url(#br-soft)">
          <text x="54" y="42" fontSize="3" fill="#aabbdd" opacity="0.7" className="br-zzz1" fontFamily="serif" fontWeight="bold">z</text>
          <text x="57" y="38" fontSize="3.5" fill="#aabbdd" opacity="0.5" className="br-zzz2" fontFamily="serif" fontWeight="bold">z</text>
          <text x="60" y="34" fontSize="4" fill="#aabbdd" opacity="0.4" className="br-zzz3" fontFamily="serif" fontWeight="bold">Z</text>
        </g>

        {/* === Small details === */}
        {/* Book on nightstand */}
        <polygon points="26,48.5 28.5,47.2 30,48 27.5,49.2" fill="#cc5544"/>
        <polygon points="26,48.5 27.5,49.2 27.5,49.6 26,48.9" fill="#aa3333"/>

        {/* Slippers on the floor by the bed */}
        <g>
          <ellipse cx="33" cy="62" rx="1.5" ry="0.8" fill="#e8a0b0"/>
          <ellipse cx="33" cy="61.5" rx="1" ry="0.5" fill="#d08090" opacity="0.7"/>
          <ellipse cx="35.5" cy="62.5" rx="1.5" ry="0.8" fill="#e8a0b0"/>
          <ellipse cx="35.5" cy="62" rx="1" ry="0.5" fill="#d08090" opacity="0.7"/>
        </g>

        {/* Picture frame on back wall */}
        <g>
          <polygon points="38,32 44,29.2 44,24 38,26.8" fill="#7a6040" stroke="#5a4030" strokeWidth="0.4"/>
          <polygon points="38.8,31.2 43.2,29 43.2,25 38.8,27.2" fill="#a8c8e0"/>
          {/* Simple landscape in frame */}
          <polygon points="38.8,30 40,29 41.5,30.5 43.2,29.5 43.2,31.2 38.8,31.2" fill="#5a9050" opacity="0.6"/>
        </g>

        {/* Clock on side wall */}
        <circle cx="60" cy="35" r="2.5" fill="#f0ead8" stroke="#8a7050" strokeWidth="0.4"/>
        <circle cx="60" cy="35" r="0.3" fill="#333"/>
        <line x1="60" y1="35" x2="60" y2="33" stroke="#333" strokeWidth="0.3"/>
        <line x1="60" y1="35" x2="61.2" y2="35.5" stroke="#333" strokeWidth="0.2"/>
      </svg>
    </div>
  )
}
