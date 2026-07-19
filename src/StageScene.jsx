/*
  StageScene — A performance stage with striped tent/canopy top, curtains,
  stage lights, a performer/musician on stage, audience silhouettes, and speakers.

  Animatable CSS classes:
    .s-light-glow1, .s-light-glow2, .s-light-glow3 — stage light beams (opacity pulse)
    .s-performer — the musician (subtle bounce)
    .s-curtain-left, .s-curtain-right — curtains (gentle sway)
    .s-audience1, .s-audience2, .s-audience3 — audience members (subtle bob)
    .s-speaker-pulse — speaker cone vibration
*/

export default function StageScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="hh-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="stg-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="stg-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="stg-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.5"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="stg-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="stg-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="stg-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Stage floor */}
          <linearGradient id="stg-stage-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b6c42"/>
            <stop offset="100%" stopColor="#6e5530"/>
          </linearGradient>
          <linearGradient id="stg-stage-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5c4425"/>
            <stop offset="100%" stopColor="#3e2e18"/>
          </linearGradient>
          <linearGradient id="stg-stage-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a3820"/>
            <stop offset="100%" stopColor="#332610"/>
          </linearGradient>

          {/* Canopy/tent */}
          <linearGradient id="stg-canopy-red" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e83030"/>
            <stop offset="50%" stopColor="#cc2020"/>
            <stop offset="100%" stopColor="#a81818"/>
          </linearGradient>
          <linearGradient id="stg-canopy-white" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#e8e0d8"/>
          </linearGradient>
          <linearGradient id="stg-canopy-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#992020"/>
            <stop offset="100%" stopColor="#701515"/>
          </linearGradient>

          {/* Curtain */}
          <linearGradient id="stg-curtain-g" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8b1a1a"/>
            <stop offset="30%" stopColor="#cc2828"/>
            <stop offset="60%" stopColor="#991a1a"/>
            <stop offset="100%" stopColor="#661212"/>
          </linearGradient>
          <linearGradient id="stg-curtain-r" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#8b1a1a"/>
            <stop offset="30%" stopColor="#cc2828"/>
            <stop offset="60%" stopColor="#991a1a"/>
            <stop offset="100%" stopColor="#661212"/>
          </linearGradient>

          {/* Speaker */}
          <radialGradient id="stg-speaker-cone" cx="0.4" cy="0.35">
            <stop offset="0%" stopColor="#555"/>
            <stop offset="60%" stopColor="#333"/>
            <stop offset="100%" stopColor="#1a1a1a"/>
          </radialGradient>
          <linearGradient id="stg-speaker-box" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a2a2a"/>
            <stop offset="100%" stopColor="#111"/>
          </linearGradient>

          {/* Lights */}
          <radialGradient id="stg-light-beam1" cx="0.5" cy="0">
            <stop offset="0%" stopColor="#ffee55" stopOpacity="0.7"/>
            <stop offset="100%" stopColor="#ffee55" stopOpacity="0"/>
          </radialGradient>
          <radialGradient id="stg-light-beam2" cx="0.5" cy="0">
            <stop offset="0%" stopColor="#55aaff" stopOpacity="0.6"/>
            <stop offset="100%" stopColor="#55aaff" stopOpacity="0"/>
          </radialGradient>
          <radialGradient id="stg-light-beam3" cx="0.5" cy="0">
            <stop offset="0%" stopColor="#ff55aa" stopOpacity="0.6"/>
            <stop offset="100%" stopColor="#ff55aa" stopOpacity="0"/>
          </radialGradient>

          {/* Performer body */}
          <linearGradient id="stg-performer-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a2a5a"/>
            <stop offset="100%" stopColor="#1a1a3a"/>
          </linearGradient>
          <linearGradient id="stg-performer-skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0c8a0"/>
            <stop offset="100%" stopColor="#d4a878"/>
          </linearGradient>

          {/* Pole */}
          <linearGradient id="stg-pole-g" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#888"/>
            <stop offset="50%" stopColor="#ccc"/>
            <stop offset="100%" stopColor="#777"/>
          </linearGradient>
        </defs>

        {/* ===== ISOMETRIC GREEN PLATFORM ===== */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#stg-grass-top)" filter="url(#stg-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#stg-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#stg-grass-right)"/>

        {/* ===== STAGE PLATFORM (raised wooden stage on the green) ===== */}
        {/* Stage top face (isometric parallelogram) */}
        <polygon points="45,58 72,47 45,37 18,47" fill="url(#stg-stage-top)" filter="url(#stg-shadow)"/>
        {/* Stage front face */}
        <polygon points="18,47 45,58 45,62 18,51" fill="url(#stg-stage-front)"/>
        {/* Stage right face */}
        <polygon points="72,47 45,58 45,62 72,51" fill="url(#stg-stage-side)"/>
        {/* Plank lines on stage top */}
        <line x1="25" y1="49" x2="52" y2="39" stroke="#5c4425" strokeWidth="0.3" opacity="0.4"/>
        <line x1="32" y1="52" x2="59" y2="42" stroke="#5c4425" strokeWidth="0.3" opacity="0.4"/>
        <line x1="38" y1="55" x2="65" y2="45" stroke="#5c4425" strokeWidth="0.3" opacity="0.4"/>

        {/* ===== SUPPORT POLES ===== */}
        <rect x="20" y="17" width="1.8" height="30" rx="0.4" fill="url(#stg-pole-g)" filter="url(#stg-shadow)"/>
        <rect x="66" y="17" width="1.8" height="30" rx="0.4" fill="url(#stg-pole-g)" filter="url(#stg-shadow)"/>

        {/* ===== CANOPY / STRIPED TENT TOP ===== */}
        {/* Front face of canopy — striped red and white */}
        <polygon points="17,17 45,8 71,17 71,20 45,11 17,20" fill="url(#stg-canopy-red)"/>
        {/* Stripes on front */}
        <polygon points="22,16 28,13.5 28,16.5 22,19" fill="url(#stg-canopy-white)" opacity="0.9"/>
        <polygon points="34,13 40,10.5 40,13.5 34,16" fill="url(#stg-canopy-white)" opacity="0.9"/>
        <polygon points="46,10.5 52,13 52,16 46,13.5" fill="url(#stg-canopy-white)" opacity="0.9"/>
        <polygon points="58,13.5 64,16 64,19 58,16.5" fill="url(#stg-canopy-white)" opacity="0.9"/>
        {/* Canopy underside */}
        <polygon points="17,20 45,11 71,20 71,22 45,13 17,22" fill="url(#stg-canopy-side)" opacity="0.7"/>
        {/* Scalloped fringe along bottom of canopy */}
        <path d="M17,22 Q20,24 23,22 Q26,24 29,22 Q32,24 35,22 Q38,24 41,22 Q44,24 47,22 Q50,24 53,22 Q56,24 59,22 Q62,24 65,22 Q68,24 71,22" fill="none" stroke="#cc2020" strokeWidth="0.8"/>
        <path d="M17,22 Q20,24.5 23,22 Q26,24.5 29,22 Q32,24.5 35,22 Q38,24.5 41,22 Q44,24.5 47,22 Q50,24.5 53,22 Q56,24.5 59,22 Q62,24.5 65,22 Q68,24.5 71,22" fill="#cc2020" opacity="0.3"/>

        {/* ===== STAGE LIGHTS on crossbar ===== */}
        {/* Crossbar */}
        <rect x="19" y="23" width="50" height="1.2" rx="0.3" fill="#666"/>

        {/* Light 1 — left (yellow) */}
        <g>
          <rect x="26" y="23" width="3" height="2.5" rx="0.5" fill="#444"/>
          <ellipse cx="27.5" cy="26.5" rx="1.8" ry="1" fill="#ffee55" className="s-light-glow1" filter="url(#stg-glow)"/>
          <polygon points="25,27 30,27 33,42 22,42" fill="url(#stg-light-beam1)" opacity="0.25" className="s-light-glow1"/>
        </g>

        {/* Light 2 — center (blue) */}
        <g>
          <rect x="42" y="23" width="3" height="2.5" rx="0.5" fill="#444"/>
          <ellipse cx="43.5" cy="26.5" rx="1.8" ry="1" fill="#55aaff" className="s-light-glow2" filter="url(#stg-glow)"/>
          <polygon points="41,27 46,27 50,42 37,42" fill="url(#stg-light-beam2)" opacity="0.2" className="s-light-glow2"/>
        </g>

        {/* Light 3 — right (pink) */}
        <g>
          <rect x="57" y="23" width="3" height="2.5" rx="0.5" fill="#444"/>
          <ellipse cx="58.5" cy="26.5" rx="1.8" ry="1" fill="#ff55aa" className="s-light-glow3" filter="url(#stg-glow)"/>
          <polygon points="56,27 61,27 64,42 53,42" fill="url(#stg-light-beam3)" opacity="0.2" className="s-light-glow3"/>
        </g>

        {/* ===== CURTAINS ===== */}
        {/* Left curtain */}
        <g className="s-curtain-left">
          <path d="M19,22 L19,47 Q20,45 21,47 Q22,44 23,47 L23,22 Z" fill="url(#stg-curtain-g)" filter="url(#stg-shadow)"/>
          <path d="M23,22 L23,44 Q24,42 25,44 Q25.5,42 26,43 L26,24 Z" fill="url(#stg-curtain-g)" opacity="0.8"/>
        </g>
        {/* Right curtain */}
        <g className="s-curtain-right">
          <path d="M65,22 L65,47 Q66,45 67,47 Q68,44 69,47 L69,22 Z" fill="url(#stg-curtain-r)" filter="url(#stg-shadow)"/>
          <path d="M62,24 L62,43 Q63,41 63.5,43 Q64,41 65,44 L65,22 Z" fill="url(#stg-curtain-r)" opacity="0.8"/>
        </g>

        {/* ===== SPEAKERS ===== */}
        {/* Left speaker */}
        <g filter="url(#stg-shadow)">
          <rect x="22" y="41" width="6" height="8" rx="0.8" fill="url(#stg-speaker-box)"/>
          <circle cx="25" cy="44" r="2" fill="url(#stg-speaker-cone)" className="s-speaker-pulse"/>
          <circle cx="25" cy="44" r="0.7" fill="#222"/>
          <circle cx="25" cy="47" r="1" fill="#333"/>
          <circle cx="25" cy="47" r="0.4" fill="#1a1a1a"/>
          {/* Speaker detail lines */}
          <rect x="22.5" y="41.5" width="5" height="0.4" rx="0.2" fill="#3a3a3a"/>
        </g>
        {/* Right speaker */}
        <g filter="url(#stg-shadow)">
          <rect x="60" y="41" width="6" height="8" rx="0.8" fill="url(#stg-speaker-box)"/>
          <circle cx="63" cy="44" r="2" fill="url(#stg-speaker-cone)" className="s-speaker-pulse"/>
          <circle cx="63" cy="44" r="0.7" fill="#222"/>
          <circle cx="63" cy="47" r="1" fill="#333"/>
          <circle cx="63" cy="47" r="0.4" fill="#1a1a1a"/>
          <rect x="60.5" y="41.5" width="5" height="0.4" rx="0.2" fill="#3a3a3a"/>
        </g>

        {/* ===== PERFORMER / MUSICIAN ===== */}
        <g className="s-performer" filter="url(#stg-shadow)">
          {/* Shadow on stage */}
          <ellipse cx="44" cy="50" rx="4" ry="1.5" fill="rgba(0,0,0,0.2)"/>
          {/* Legs */}
          <rect x="42" y="47" width="1.5" height="5" rx="0.5" fill="#1a1a2a"/>
          <rect x="45" y="47" width="1.5" height="5" rx="0.5" fill="#1a1a2a"/>
          {/* Shoes */}
          <ellipse cx="42.8" cy="52.2" rx="1.2" ry="0.6" fill="#111"/>
          <ellipse cx="45.8" cy="52.2" rx="1.2" ry="0.6" fill="#111"/>
          {/* Body */}
          <rect x="41" y="38" width="6.5" height="9.5" rx="2.5" fill="url(#stg-performer-body)"/>
          {/* Arms */}
          <path d="M41.5,40 Q38,42 37,44" stroke="url(#stg-performer-body)" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          <path d="M47,40 Q50,38 51.5,36" stroke="url(#stg-performer-body)" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          {/* Hands */}
          <circle cx="37" cy="44.2" r="1" fill="url(#stg-performer-skin)"/>
          <circle cx="51.5" cy="35.8" r="1" fill="url(#stg-performer-skin)"/>
          {/* Guitar/instrument */}
          <ellipse cx="38" cy="44" rx="2.5" ry="1.8" fill="#8b4513" stroke="#5c2d0e" strokeWidth="0.3"/>
          <ellipse cx="38" cy="44" rx="0.8" ry="0.6" fill="#2a1a08"/>
          <line x1="38" y1="42" x2="51" y2="35" stroke="#8b4513" strokeWidth="0.7"/>
          <line x1="38" y1="42.2" x2="51" y2="35.2" stroke="#aa6633" strokeWidth="0.3"/>
          {/* Headstock */}
          <rect x="50.5" y="34" width="2" height="3" rx="0.5" fill="#5c2d0e"/>
          <line x1="51" y1="34.5" x2="51" y2="36.5" stroke="#ccc" strokeWidth="0.2"/>
          <line x1="51.5" y1="34.5" x2="51.5" y2="36.5" stroke="#ccc" strokeWidth="0.2"/>
          <line x1="52" y1="34.5" x2="52" y2="36.5" stroke="#ccc" strokeWidth="0.2"/>
          {/* Head */}
          <circle cx="44.2" cy="34" r="3.2" fill="url(#stg-performer-skin)"/>
          {/* Hair */}
          <path d="M41.2,33 Q42,30.5 44.2,30 Q46.5,30.5 47.2,33" fill="#2a1a0a"/>
          <path d="M41.5,33.5 Q42,31 44.2,30.5 Q46.5,31 46.8,33.5" fill="#3a2a1a"/>
          {/* Eyes */}
          <circle cx="43" cy="34.2" r="0.5" fill="#1a1a1a"/>
          <circle cx="45.4" cy="34.2" r="0.5" fill="#1a1a1a"/>
          {/* Mouth (singing) */}
          <ellipse cx="44.2" cy="36" rx="0.8" ry="0.6" fill="#aa4444"/>
          {/* Hat */}
          <rect x="41.5" y="30.5" width="5.5" height="1.2" rx="0.4" fill="#222"/>
          <rect x="42.5" y="28" width="3.5" height="3" rx="1" fill="#222"/>
        </g>

        {/* ===== AUDIENCE SILHOUETTES ===== */}
        {/* Row of audience in front of the stage */}
        <g className="s-audience1">
          <circle cx="28" cy="62" r="2" fill="#2a2a3a" opacity="0.8"/>
          <rect x="26.5" y="63.5" width="3" height="4" rx="1" fill="#2a2a3a" opacity="0.7"/>
        </g>
        <g className="s-audience2">
          <circle cx="38" cy="64" r="2.2" fill="#3a2a2a" opacity="0.8"/>
          <rect x="36.3" y="65.8" width="3.4" height="4.5" rx="1.2" fill="#3a2a2a" opacity="0.7"/>
          {/* Raised hand */}
          <path d="M39.5,64 Q40.5,61 40,59" stroke="#3a2a2a" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.8"/>
        </g>
        <g className="s-audience3">
          <circle cx="52" cy="63" r="2" fill="#2a3a2a" opacity="0.8"/>
          <rect x="50.5" y="64.5" width="3" height="4" rx="1" fill="#2a3a2a" opacity="0.7"/>
          {/* Raised hand */}
          <path d="M53,62 Q54,60 53.5,58" stroke="#2a3a2a" strokeWidth="1.1" strokeLinecap="round" fill="none" opacity="0.8"/>
        </g>
        <g>
          <circle cx="62" cy="63.5" r="1.8" fill="#3a3a2a" opacity="0.75"/>
          <rect x="60.7" y="65" width="2.6" height="3.5" rx="1" fill="#3a3a2a" opacity="0.65"/>
        </g>
        <g>
          <circle cx="20" cy="63.5" r="1.8" fill="#2a2a4a" opacity="0.7"/>
          <rect x="18.7" y="65" width="2.6" height="3.5" rx="1" fill="#2a2a4a" opacity="0.6"/>
        </g>

        {/* ===== MUSICAL NOTES floating ===== */}
        <text x="32" y="30" fontSize="3.5" fill="#ffcc00" opacity="0.6" fontFamily="serif">&#9835;</text>
        <text x="55" y="32" fontSize="3" fill="#ff88cc" opacity="0.5" fontFamily="serif">&#9834;</text>
        <text x="37" y="27" fontSize="2.8" fill="#88ddff" opacity="0.5" fontFamily="serif">&#9833;</text>

        {/* ===== MICROPHONE STAND ===== */}
        <g>
          <line x1="44" y1="37" x2="44" y2="48" stroke="#666" strokeWidth="0.6"/>
          <ellipse cx="44" cy="48.5" rx="2" ry="0.5" fill="#555"/>
          <rect x="43.2" y="36" width="1.6" height="2.2" rx="0.8" fill="#333"/>
          <ellipse cx="44" cy="35.8" rx="1" ry="1.2" fill="#444" stroke="#666" strokeWidth="0.2"/>
        </g>
      </svg>
    </div>
  );
}
