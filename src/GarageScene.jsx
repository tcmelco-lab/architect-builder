// GarageScene.jsx
// Animated CSS classes:
//   .gr-door-move    — garage door sliding up/down
//   .gr-mechanic-arm — mechanic character arm movement
//   .gr-car-shine    — car highlight shimmer
//   .gr-oil-pulse    — oil stain subtle pulse

export default function GarageScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="hh-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="gr-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="gr-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="gr-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="gr-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="gr-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="gr-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Garage wall gradients */}
          <linearGradient id="gr-wall-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d4cfc8"/>
            <stop offset="100%" stopColor="#b8b0a5"/>
          </linearGradient>
          <linearGradient id="gr-wall-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a8a098"/>
            <stop offset="100%" stopColor="#8a8278"/>
          </linearGradient>
          <linearGradient id="gr-roof-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#606870"/>
            <stop offset="50%" stopColor="#505860"/>
            <stop offset="100%" stopColor="#454d55"/>
          </linearGradient>
          <linearGradient id="gr-roof-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#404850"/>
            <stop offset="100%" stopColor="#303840"/>
          </linearGradient>

          {/* Garage door gradient */}
          <linearGradient id="gr-door" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8e2d8"/>
            <stop offset="100%" stopColor="#c8c0b5"/>
          </linearGradient>
          <linearGradient id="gr-door-inside" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a3530"/>
            <stop offset="100%" stopColor="#252220"/>
          </linearGradient>

          {/* Car gradients */}
          <linearGradient id="gr-car-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cc3030"/>
            <stop offset="40%" stopColor="#a82020"/>
            <stop offset="100%" stopColor="#881818"/>
          </linearGradient>
          <linearGradient id="gr-car-window" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8ad4f8"/>
            <stop offset="100%" stopColor="#5ab0e0"/>
          </linearGradient>
          <linearGradient id="gr-car-shine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.5)"/>
            <stop offset="100%" stopColor="rgba(255,255,255,0)"/>
          </linearGradient>

          {/* Floor gradient */}
          <linearGradient id="gr-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7a7570"/>
            <stop offset="100%" stopColor="#5a5550"/>
          </linearGradient>

          {/* Workbench gradient */}
          <linearGradient id="gr-bench" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a08050"/>
            <stop offset="100%" stopColor="#705530"/>
          </linearGradient>
          <linearGradient id="gr-bench-leg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#604020"/>
            <stop offset="100%" stopColor="#402a15"/>
          </linearGradient>

          {/* Tool wall gradient */}
          <linearGradient id="gr-toolwall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#887860"/>
            <stop offset="100%" stopColor="#6a5a45"/>
          </linearGradient>

          {/* Oil stain radial */}
          <radialGradient id="gr-oil" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="rgba(30,20,10,0.6)"/>
            <stop offset="60%" stopColor="rgba(40,30,15,0.4)"/>
            <stop offset="100%" stopColor="rgba(50,40,20,0)"/>
          </radialGradient>

          {/* Mechanic body */}
          <linearGradient id="gr-mech-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3060a0"/>
            <stop offset="100%" stopColor="#204080"/>
          </linearGradient>
          <linearGradient id="gr-mech-head" x1="0.3" y1="0" x2="0.7" y2="1">
            <stop offset="0%" stopColor="#f5d0a8"/>
            <stop offset="100%" stopColor="#d4a878"/>
          </linearGradient>

          {/* Light fixture */}
          <linearGradient id="gr-light" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff8e0"/>
            <stop offset="100%" stopColor="#ffe880"/>
          </linearGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#gr-grass-top)" filter="url(#gr-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#gr-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#gr-grass-right)"/>

        {/* === GARAGE STRUCTURE === */}

        {/* Back wall (partially visible through open door) */}
        <polygon points="22,58 50,58 50,32 22,32" fill="#3a3530" opacity="0.7"/>

        {/* Garage floor (isometric) */}
        <polygon points="22,58 55,58 70,51 37,51" fill="url(#gr-floor)" opacity="0.8"/>

        {/* Oil stain on floor */}
        <ellipse cx="38" cy="56" rx="4" ry="2" fill="url(#gr-oil)" className="gr-oil-pulse"/>
        <ellipse cx="39" cy="55.5" rx="2" ry="1" fill="rgba(20,15,5,0.3)"/>

        {/* Side wall (right) — parallelogram for isometric */}
        <polygon points="50,58 70,51 70,28 50,32" fill="url(#gr-wall-side)"/>
        {/* Side wall detail lines */}
        <line x1="55" y1="55" x2="65" y2="49" stroke="#9a9288" strokeWidth="0.3" opacity="0.5"/>
        <line x1="55" y1="48" x2="65" y2="42" stroke="#9a9288" strokeWidth="0.3" opacity="0.5"/>
        <line x1="55" y1="41" x2="65" y2="35" stroke="#9a9288" strokeWidth="0.3" opacity="0.5"/>

        {/* Front wall */}
        <polygon points="22,58 50,58 50,32 22,32" fill="url(#gr-wall-front)" filter="url(#gr-shadow)"/>

        {/* Roof — flat top isometric */}
        <polygon points="20,32 50,32 70,28 40,28" fill="url(#gr-roof-top)"/>
        {/* Roof front edge thickness */}
        <polygon points="20,32 50,32 50,33.5 20,33.5" fill="url(#gr-roof-front)"/>
        {/* Roof right edge thickness */}
        <polygon points="50,32 70,28 70,29.5 50,33.5" fill="#353d45"/>

        {/* === GARAGE DOOR OPENING (dark interior) === */}
        <rect x="24" y="40" width="24" height="18" rx="0.5" fill="url(#gr-door-inside)"/>

        {/* Interior details visible through opening */}
        {/* Tool wall (back wall, inside) */}
        <rect x="25" y="40.5" width="22" height="8" fill="url(#gr-toolwall)" opacity="0.7"/>
        {/* Pegboard dots */}
        <circle cx="27" cy="42" r="0.3" fill="#554a3a"/>
        <circle cx="29" cy="42" r="0.3" fill="#554a3a"/>
        <circle cx="31" cy="42" r="0.3" fill="#554a3a"/>
        <circle cx="33" cy="42" r="0.3" fill="#554a3a"/>
        <circle cx="35" cy="42" r="0.3" fill="#554a3a"/>
        <circle cx="37" cy="42" r="0.3" fill="#554a3a"/>
        <circle cx="39" cy="42" r="0.3" fill="#554a3a"/>
        <circle cx="41" cy="42" r="0.3" fill="#554a3a"/>
        <circle cx="43" cy="42" r="0.3" fill="#554a3a"/>
        <circle cx="45" cy="42" r="0.3" fill="#554a3a"/>

        {/* Wrench outline on tool wall */}
        <path d="M28,43.5 L28,46.5 M27.2,43.2 Q28,42.5 28.8,43.2 Q28.8,43.8 28,44 Q27.2,43.8 27.2,43.2 Z" stroke="#aaa" strokeWidth="0.4" fill="none"/>
        {/* Hammer outline on tool wall */}
        <path d="M31,43 L31,47 M30,43 L32.5,43 L32.5,44.2 L30,44.2 Z" stroke="#aaa" strokeWidth="0.4" fill="none"/>
        {/* Screwdriver outline */}
        <path d="M34,43 L34,47 M33.5,43 L34.5,43 L34.5,43.8 L33.5,43.8 Z" stroke="#aaa" strokeWidth="0.4" fill="none"/>
        {/* Pliers outline */}
        <path d="M37,43.5 L37.5,45 L38,43.5 M37,45 L37.2,47 M38,45 L37.8,47" stroke="#aaa" strokeWidth="0.4" fill="none"/>

        {/* === CAR INSIDE GARAGE === */}
        <g filter="url(#gr-shadow)">
          {/* Car shadow on floor */}
          <ellipse cx="36" cy="57" rx="8" ry="1.5" fill="rgba(0,0,0,0.2)"/>
          {/* Car body lower (main) */}
          <rect x="28" y="52" width="16" height="5" rx="1.5" fill="url(#gr-car-body)"/>
          {/* Car body upper (cabin) */}
          <path d="M31,52 L31,49.5 Q31,48.5 33,48.5 L39,48.5 Q41,48.5 41,49.5 L41,52 Z" fill="url(#gr-car-body)"/>
          {/* Car windows */}
          <rect x="32" y="49" width="3.5" height="2.5" rx="0.5" fill="url(#gr-car-window)"/>
          <rect x="36.5" y="49" width="3.5" height="2.5" rx="0.5" fill="url(#gr-car-window)"/>
          {/* Car shine highlight */}
          <rect x="29" y="52.5" width="6" height="1.5" rx="0.5" fill="url(#gr-car-shine)" className="gr-car-shine"/>
          {/* Wheels */}
          <ellipse cx="31" cy="57" rx="2" ry="1" fill="#222"/>
          <ellipse cx="31" cy="57" rx="1.2" ry="0.6" fill="#444"/>
          <ellipse cx="31" cy="57" rx="0.4" ry="0.2" fill="#666"/>
          <ellipse cx="41" cy="57" rx="2" ry="1" fill="#222"/>
          <ellipse cx="41" cy="57" rx="1.2" ry="0.6" fill="#444"/>
          <ellipse cx="41" cy="57" rx="0.4" ry="0.2" fill="#666"/>
          {/* Headlights */}
          <ellipse cx="28.5" cy="54" rx="0.8" ry="0.6" fill="#fff8c0" filter="url(#gr-glow)"/>
          {/* Taillights */}
          <ellipse cx="43.5" cy="54" rx="0.6" ry="0.5" fill="#ff3030"/>
          {/* Bumper */}
          <rect x="27.5" y="55.5" width="17" height="1" rx="0.3" fill="#888"/>
        </g>

        {/* === GARAGE DOOR (partially open) === */}
        <g className="gr-door-move">
          {/* Door panel — positioned partially open (top section visible) */}
          <rect x="24" y="37" width="24" height="6" rx="0.3" fill="url(#gr-door)" filter="url(#gr-shadow)"/>
          {/* Door panel lines (horizontal sections) */}
          <line x1="24" y1="38.5" x2="48" y2="38.5" stroke="#b0a898" strokeWidth="0.3"/>
          <line x1="24" y1="40" x2="48" y2="40" stroke="#b0a898" strokeWidth="0.3"/>
          <line x1="24" y1="41.5" x2="48" y2="41.5" stroke="#b0a898" strokeWidth="0.3"/>
          {/* Door handle */}
          <rect x="34" y="41.8" width="4" height="0.8" rx="0.3" fill="#666"/>
        </g>

        {/* === WORKBENCH (right side, outside) === */}
        <g filter="url(#gr-shadow)">
          {/* Bench top (isometric) */}
          <polygon points="55,49 68,44 68,43 55,48" fill="url(#gr-bench)"/>
          {/* Bench front face */}
          <polygon points="55,48 55,49 55,53 55,52" fill="#6a5030"/>
          {/* Bench legs */}
          <rect x="55.5" y="49" width="1.2" height="5" fill="url(#gr-bench-leg)"/>
          <rect x="66" y="44" width="1.2" height="5" fill="url(#gr-bench-leg)"/>
          <rect x="60" y="46.5" width="1" height="5" fill="url(#gr-bench-leg)"/>
          {/* Bench shelf */}
          <line x1="56" y1="51.5" x2="67" y2="47" stroke="#5a4025" strokeWidth="0.6"/>

          {/* Items on workbench */}
          {/* Red toolbox */}
          <rect x="57" y="42" width="3" height="2" rx="0.3" fill="#cc3030"/>
          <rect x="57" y="42" width="3" height="0.5" rx="0.2" fill="#dd4040"/>
          <rect x="58" y="41.5" width="1" height="0.6" rx="0.2" fill="#888"/>
          {/* Spray can */}
          <rect x="62" y="41.5" width="1.5" height="2.5" rx="0.5" fill="#4488cc"/>
          <rect x="62.3" y="40.8" width="0.9" height="0.8" rx="0.2" fill="#666"/>
          {/* Rag/cloth */}
          <ellipse cx="65" cy="43" rx="1.2" ry="0.8" fill="#cc9944" opacity="0.7"/>
        </g>

        {/* === LIGHT FIXTURE (hanging from roof edge) === */}
        <g filter="url(#gr-glow)">
          <line x1="36" y1="32" x2="36" y2="35" stroke="#444" strokeWidth="0.4"/>
          <path d="M34.5,35 Q36,36.5 37.5,35 L37,35.5 Q36,37 35,35.5 Z" fill="url(#gr-light)"/>
          <ellipse cx="36" cy="36.5" rx="1.5" ry="0.5" fill="rgba(255,248,200,0.3)"/>
        </g>

        {/* === MECHANIC CHARACTER (standing near car) === */}
        <g filter="url(#gr-shadow)">
          {/* Shadow on ground */}
          <ellipse cx="18" cy="62" rx="3" ry="1" fill="rgba(0,0,0,0.15)"/>
          {/* Legs */}
          <rect x="16.5" y="59" width="1.8" height="3.5" rx="0.6" fill="#334488"/>
          <rect x="19.2" y="59" width="1.8" height="3.5" rx="0.6" fill="#2a3a78"/>
          {/* Boots */}
          <rect x="16.2" y="61.8" width="2.3" height="1.2" rx="0.4" fill="#3a3530"/>
          <rect x="19" y="61.8" width="2.3" height="1.2" rx="0.4" fill="#302a25"/>
          {/* Body (coveralls) */}
          <rect x="16" y="53" width="6" height="6.5" rx="2" fill="url(#gr-mech-body)"/>
          {/* Belt */}
          <rect x="16" y="57.5" width="6" height="0.8" rx="0.2" fill="#3a3020"/>
          {/* Belt buckle */}
          <rect x="18.2" y="57.3" width="1.2" height="1" rx="0.2" fill="#c0a040"/>
          {/* Arms */}
          <path d="M16,54.5 Q14,56 13.5,58" stroke="url(#gr-mech-body)" strokeWidth="2" strokeLinecap="round" fill="none"/>
          <path d="M22,54.5 Q24,55.5 25,54" stroke="url(#gr-mech-body)" strokeWidth="2" strokeLinecap="round" fill="none" className="gr-mechanic-arm"/>
          {/* Hand holding wrench */}
          <circle cx="25" cy="53.8" r="0.8" fill="#f0c898"/>
          <path d="M25.5,53 L26.5,51 M25.8,50.8 Q26.5,50 27.2,50.8 Q27.2,51.5 26.5,51.5 Q25.8,51.5 25.8,50.8" stroke="#888" strokeWidth="0.5" fill="none"/>
          {/* Left hand */}
          <circle cx="13.5" cy="58.2" r="0.8" fill="#f0c898"/>
          {/* Neck */}
          <rect x="17.8" y="51.5" width="2" height="1.8" rx="0.5" fill="#e8c090"/>
          {/* Head */}
          <circle cx="19" cy="50" r="2.8" fill="url(#gr-mech-head)"/>
          {/* Cap */}
          <path d="M16.5,49.5 Q19,47 21.5,49.5 L21.5,50 Q19,48.5 16.5,50 Z" fill="#cc3030"/>
          <rect x="16" y="49.5" width="6.5" height="1" rx="0.3" fill="#aa2020"/>
          {/* Cap brim */}
          <path d="M16,49.5 L14.5,50 L16,50.5" fill="#882020"/>
          {/* Eyes */}
          <circle cx="18" cy="50.5" r="0.5" fill="#fff"/>
          <circle cx="20" cy="50.5" r="0.5" fill="#fff"/>
          <circle cx="18.1" cy="50.6" r="0.25" fill="#222"/>
          <circle cx="20.1" cy="50.6" r="0.25" fill="#222"/>
          {/* Smile */}
          <path d="M18,52 Q19,52.8 20,52" stroke="#8a6040" strokeWidth="0.35" fill="none"/>
          {/* Name patch on coveralls */}
          <rect x="17" y="54" width="3" height="1.2" rx="0.3" fill="#f0e8d0"/>
          <line x1="17.3" y1="54.6" x2="19.7" y2="54.6" stroke="#666" strokeWidth="0.2"/>
        </g>

        {/* === DRIVEWAY / CONCRETE PAD in front === */}
        <polygon points="22,58 50,58 53,60 19,60" fill="#9a9590" opacity="0.4"/>

        {/* Small cone safety marker */}
        <g filter="url(#gr-shadow)">
          <polygon points="52,58 53.5,58 53,54.5 52.5,54.5" fill="#ff6600"/>
          <rect x="51.5" y="57.8" width="2.5" height="0.6" rx="0.2" fill="#dd5500"/>
          <line x1="52.4" y1="55.5" x2="53.1" y2="55.5" stroke="#fff" strokeWidth="0.4"/>
          <line x1="52.3" y1="56.8" x2="53.2" y2="56.8" stroke="#fff" strokeWidth="0.4"/>
        </g>

        {/* Small toolbox on ground */}
        <g filter="url(#gr-shadow)">
          <rect x="13" y="58.5" width="3.5" height="2" rx="0.3" fill="#446688"/>
          <rect x="13" y="58.5" width="3.5" height="0.5" rx="0.2" fill="#557799"/>
          <rect x="14.2" y="58" width="1.2" height="0.6" rx="0.2" fill="#999"/>
        </g>
      </svg>
    </div>
  );
}
