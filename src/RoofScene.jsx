// RoofScene.jsx
// Animatable CSS classes:
//   .r-smoke1, .r-smoke2 — chimney smoke puffs (float up, fade)
//   .r-weathervane — weather vane on chimney (rotate)
//   .r-bird — bird perched on ridge (bob/flutter)
//   .r-leaf1, .r-leaf2, .r-leaf3 — leaves in gutter (drift)
//   .r-person-wave — person waving arm

export default function RoofScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="r-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="r-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="r-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="r-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="r-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="r-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Roof shingle gradients */}
          <linearGradient id="r-shingle-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5e3c"/>
            <stop offset="40%" stopColor="#7a4e30"/>
            <stop offset="100%" stopColor="#6a4028"/>
          </linearGradient>
          <linearGradient id="r-shingle-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5c3520"/>
            <stop offset="100%" stopColor="#3d2215"/>
          </linearGradient>
          <linearGradient id="r-shingle-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6b3e25"/>
            <stop offset="100%" stopColor="#4a2a18"/>
          </linearGradient>

          {/* Chimney gradients */}
          <linearGradient id="r-chimney-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a04030"/>
            <stop offset="50%" stopColor="#8b3528"/>
            <stop offset="100%" stopColor="#752a20"/>
          </linearGradient>
          <linearGradient id="r-chimney-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7a2a1e"/>
            <stop offset="100%" stopColor="#5a1a12"/>
          </linearGradient>
          <linearGradient id="r-chimney-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#444"/>
            <stop offset="100%" stopColor="#333"/>
          </linearGradient>

          {/* Dormer window */}
          <linearGradient id="r-dormer-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8ddd0"/>
            <stop offset="100%" stopColor="#c8baa8"/>
          </linearGradient>
          <linearGradient id="r-dormer-roof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5a5a6a"/>
            <stop offset="100%" stopColor="#3a3a48"/>
          </linearGradient>
          <linearGradient id="r-win-glass" x1="0" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#a0d8f8"/>
            <stop offset="60%" stopColor="#70b8e0"/>
            <stop offset="100%" stopColor="#5098c8"/>
          </linearGradient>

          {/* Gutter gradient */}
          <linearGradient id="r-gutter" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b0b0b0"/>
            <stop offset="50%" stopColor="#909090"/>
            <stop offset="100%" stopColor="#707070"/>
          </linearGradient>

          {/* Weather vane */}
          <linearGradient id="r-vane-metal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#c8a848"/>
            <stop offset="50%" stopColor="#e8c858"/>
            <stop offset="100%" stopColor="#a88830"/>
          </linearGradient>

          {/* Bird */}
          <radialGradient id="r-bird-body" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#4a4a5a"/>
            <stop offset="100%" stopColor="#2a2a35"/>
          </radialGradient>

          {/* Snow/frost on ridge */}
          <linearGradient id="r-snow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#e0e8f0"/>
          </linearGradient>

          {/* Person */}
          <linearGradient id="r-person-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4488cc"/>
            <stop offset="100%" stopColor="#2a6699"/>
          </linearGradient>
          <radialGradient id="r-person-head" cx="0.4" cy="0.35">
            <stop offset="0%" stopColor="#f5d0a8"/>
            <stop offset="100%" stopColor="#d4a878"/>
          </radialGradient>
        </defs>

        {/* === Platform === */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#r-grass-top)" filter="url(#r-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#r-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#r-grass-right)"/>

        {/* === Main Roof Structure (isometric box shape) === */}
        {/* Roof sits on platform — a large shingled roof section */}

        {/* Roof left slope (top face - main visible surface) */}
        <polygon points="15,48 45,30 75,48 45,55" fill="url(#r-shingle-top)" filter="url(#r-shadow)"/>

        {/* Roof front face (eave thickness) */}
        <polygon points="15,48 45,55 45,58 15,51" fill="url(#r-shingle-front)"/>

        {/* Roof right face (eave thickness) */}
        <polygon points="75,48 45,55 45,58 75,51" fill="url(#r-shingle-side)"/>

        {/* Ridge line (snow-capped) */}
        <line x1="30" y1="39" x2="60" y2="39" stroke="url(#r-snow)" strokeWidth="1.5" strokeLinecap="round" opacity="0.8"/>

        {/* Shingle detail lines — left slope */}
        <line x1="20" y1="44" x2="45" y2="35" stroke="#5a3520" strokeWidth="0.3" opacity="0.4"/>
        <line x1="22" y1="47" x2="45" y2="38" stroke="#5a3520" strokeWidth="0.3" opacity="0.35"/>
        <line x1="25" y1="49.5" x2="45" y2="41" stroke="#5a3520" strokeWidth="0.3" opacity="0.3"/>
        <line x1="28" y1="51.5" x2="45" y2="44" stroke="#5a3520" strokeWidth="0.3" opacity="0.25"/>
        <line x1="32" y1="53" x2="45" y2="47" stroke="#5a3520" strokeWidth="0.3" opacity="0.2"/>

        {/* Shingle detail lines — right slope */}
        <line x1="70" y1="44" x2="45" y2="35" stroke="#4a2a18" strokeWidth="0.3" opacity="0.35"/>
        <line x1="68" y1="47" x2="45" y2="38" stroke="#4a2a18" strokeWidth="0.3" opacity="0.3"/>
        <line x1="65" y1="49.5" x2="45" y2="41" stroke="#4a2a18" strokeWidth="0.3" opacity="0.25"/>
        <line x1="62" y1="51.5" x2="45" y2="44" stroke="#4a2a18" strokeWidth="0.3" opacity="0.2"/>

        {/* Individual shingle scallop marks — left slope */}
        <path d="M22,44 Q23,43.5 24,44" stroke="#5a3020" strokeWidth="0.25" fill="none" opacity="0.3"/>
        <path d="M26,43 Q27,42.5 28,43" stroke="#5a3020" strokeWidth="0.25" fill="none" opacity="0.3"/>
        <path d="M30,42 Q31,41.5 32,42" stroke="#5a3020" strokeWidth="0.25" fill="none" opacity="0.3"/>
        <path d="M34,41 Q35,40.5 36,41" stroke="#5a3020" strokeWidth="0.25" fill="none" opacity="0.3"/>
        <path d="M24,47 Q25,46.5 26,47" stroke="#5a3020" strokeWidth="0.25" fill="none" opacity="0.25"/>
        <path d="M28,46 Q29,45.5 30,46" stroke="#5a3020" strokeWidth="0.25" fill="none" opacity="0.25"/>
        <path d="M32,45 Q33,44.5 34,45" stroke="#5a3020" strokeWidth="0.25" fill="none" opacity="0.25"/>

        {/* === Gutter along front eave === */}
        <g filter="url(#r-shadow)">
          {/* Gutter trough */}
          <path d="M16,50.5 L44,57.5" stroke="url(#r-gutter)" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          <path d="M16,50.5 L44,57.5" stroke="#a0a0a0" strokeWidth="0.5" strokeLinecap="round" fill="none" opacity="0.5"/>
          {/* Gutter brackets */}
          <rect x="20" y="49.8" width="0.8" height="2" rx="0.2" fill="#888"/>
          <rect x="30" y="52.3" width="0.8" height="2" rx="0.2" fill="#888"/>
          <rect x="40" y="54.8" width="0.8" height="2" rx="0.2" fill="#888"/>
          {/* Leaves in gutter */}
          <ellipse cx="22" cy="50.5" rx="1.2" ry="0.5" fill="#c87830" opacity="0.7" className="r-leaf1"/>
          <ellipse cx="25" cy="51.2" rx="0.9" ry="0.4" fill="#a86028" opacity="0.6" className="r-leaf2"/>
          <ellipse cx="34" cy="53.5" rx="1" ry="0.4" fill="#b87030" opacity="0.65" className="r-leaf3"/>
          <ellipse cx="37" cy="54.2" rx="0.7" ry="0.35" fill="#aa5520" opacity="0.5"/>
          <ellipse cx="28" cy="52" rx="0.8" ry="0.35" fill="#d88838" opacity="0.6"/>
        </g>

        {/* === Gutter along right eave === */}
        <path d="M46,57.5 L74,50.5" stroke="url(#r-gutter)" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.7"/>

        {/* === Dormer Window === */}
        <g filter="url(#r-shadow)">
          {/* Dormer front wall */}
          <polygon points="28,44 35,44 35,39 31.5,36 28,39" fill="url(#r-dormer-wall)"/>
          {/* Dormer roof — small gable */}
          <polygon points="26.5,39.5 31.5,35 36.5,39.5" fill="url(#r-dormer-roof)"/>
          {/* Dormer roof thickness */}
          <polygon points="26.5,39.5 26.5,40 36.5,40 36.5,39.5" fill="#2a2a38" opacity="0.5"/>
          {/* Window glass */}
          <rect x="29.5" y="39.5" width="4" height="4" rx="0.4" fill="url(#r-win-glass)"/>
          {/* Window frame */}
          <rect x="29.5" y="39.5" width="4" height="4" rx="0.4" fill="none" stroke="#f0e8d8" strokeWidth="0.4"/>
          {/* Window mullions */}
          <line x1="31.5" y1="39.5" x2="31.5" y2="43.5" stroke="#f0e8d8" strokeWidth="0.3"/>
          <line x1="29.5" y1="41.5" x2="33.5" y2="41.5" stroke="#f0e8d8" strokeWidth="0.3"/>
          {/* Window sill */}
          <rect x="29" y="43.5" width="5" height="0.7" rx="0.2" fill="#c0b098"/>
        </g>

        {/* === Chimney === */}
        <g filter="url(#r-shadow)">
          {/* Chimney front face */}
          <rect x="55" y="28" width="6" height="14" fill="url(#r-chimney-front)"/>
          {/* Chimney side face (isometric right) */}
          <polygon points="61,28 65,26 65,40 61,42" fill="url(#r-chimney-side)"/>
          {/* Chimney top cap */}
          <polygon points="54.5,28 61.5,28 65.5,26 58.5,26" fill="url(#r-chimney-top)"/>
          {/* Chimney cap lip */}
          <polygon points="54,27.5 62,27.5 66,25.5 58,25.5" fill="#555" opacity="0.8"/>
          {/* Brick lines */}
          <line x1="55" y1="31" x2="61" y2="31" stroke="#6a2518" strokeWidth="0.3" opacity="0.4"/>
          <line x1="55" y1="34" x2="61" y2="34" stroke="#6a2518" strokeWidth="0.3" opacity="0.4"/>
          <line x1="55" y1="37" x2="61" y2="37" stroke="#6a2518" strokeWidth="0.3" opacity="0.4"/>
          <line x1="55" y1="40" x2="61" y2="40" stroke="#6a2518" strokeWidth="0.3" opacity="0.4"/>
          <line x1="58" y1="28" x2="58" y2="31" stroke="#6a2518" strokeWidth="0.25" opacity="0.3"/>
          <line x1="56.5" y1="31" x2="56.5" y2="34" stroke="#6a2518" strokeWidth="0.25" opacity="0.3"/>
          <line x1="59.5" y1="31" x2="59.5" y2="34" stroke="#6a2518" strokeWidth="0.25" opacity="0.3"/>
          <line x1="58" y1="34" x2="58" y2="37" stroke="#6a2518" strokeWidth="0.25" opacity="0.3"/>
          {/* Chimney side brick lines */}
          <line x1="61" y1="31" x2="65" y2="29" stroke="#5a1a10" strokeWidth="0.25" opacity="0.3"/>
          <line x1="61" y1="34" x2="65" y2="32" stroke="#5a1a10" strokeWidth="0.25" opacity="0.3"/>
          <line x1="61" y1="37" x2="65" y2="35" stroke="#5a1a10" strokeWidth="0.25" opacity="0.3"/>
        </g>

        {/* === Smoke from chimney === */}
        <circle cx="59" cy="22" r="1.5" fill="rgba(180,180,190,0.3)" className="r-smoke1"/>
        <circle cx="60" cy="18" r="1.2" fill="rgba(180,180,190,0.2)" className="r-smoke2"/>
        <circle cx="58.5" cy="14" r="1" fill="rgba(180,180,190,0.12)"/>

        {/* === Weather Vane on chimney top === */}
        <g className="r-weathervane">
          {/* Pole */}
          <line x1="60" y1="25.5" x2="60" y2="19" stroke="#a08030" strokeWidth="0.6" strokeLinecap="round"/>
          {/* Ball ornament at base */}
          <circle cx="60" cy="25" r="0.6" fill="#c8a040"/>
          {/* Arrow/pointer */}
          <line x1="57" y1="20" x2="63" y2="20" stroke="url(#r-vane-metal)" strokeWidth="0.5" strokeLinecap="round"/>
          {/* Arrow head */}
          <polygon points="63,20 62,19.3 62,20.7" fill="#e8c858"/>
          {/* Tail fins */}
          <polygon points="57,20 57.8,19 57.8,21" fill="#c8a040"/>
          {/* N-S-E-W indicators */}
          <text x="63.5" y="20.4" fontSize="1.5" fill="#888" fontFamily="sans-serif">E</text>
          <text x="55" y="20.4" fontSize="1.5" fill="#888" fontFamily="sans-serif">W</text>
          {/* Rooster silhouette */}
          <path d="M59.5,18.5 Q60,17 60.5,17.5 Q61,17 61.2,18 Q60.8,18.2 60.5,18.5 Q60,18.3 59.5,18.5 Z" fill="#c8a040"/>
          <circle cx="60.8" cy="17.3" r="0.3" fill="#a08030"/>
        </g>

        {/* === Snow patches on ridge and chimney cap === */}
        <ellipse cx="40" cy="34" rx="4" ry="0.8" fill="url(#r-snow)" opacity="0.6"/>
        <ellipse cx="50" cy="35.5" rx="3" ry="0.6" fill="url(#r-snow)" opacity="0.5"/>
        <ellipse cx="59" cy="25.3" rx="2.5" ry="0.5" fill="url(#r-snow)" opacity="0.5"/>

        {/* === Bird perched on ridge === */}
        <g className="r-bird" filter="url(#r-shadow)">
          {/* Body */}
          <ellipse cx="42" cy="32.5" rx="2.2" ry="1.5" fill="url(#r-bird-body)"/>
          {/* Head */}
          <circle cx="40.2" cy="31.2" r="1.2" fill="#3a3a4a"/>
          {/* Eye */}
          <circle cx="39.7" cy="31" r="0.3" fill="#fff"/>
          <circle cx="39.7" cy="31" r="0.15" fill="#111"/>
          {/* Beak */}
          <polygon points="38.8,31.4 38,31.2 38.8,31" fill="#e8a020"/>
          {/* Tail feathers */}
          <path d="M44,32.5 L45.5,31.5 L45.8,33 Z" fill="#2a2a35"/>
          <path d="M44,33 L45.2,33.5 L45.5,32.5" fill="#3a3a4a" opacity="0.7"/>
          {/* Legs */}
          <line x1="41.5" y1="33.8" x2="41.5" y2="35" stroke="#aa6020" strokeWidth="0.3"/>
          <line x1="42.5" y1="33.8" x2="42.5" y2="35" stroke="#aa6020" strokeWidth="0.3"/>
          {/* Feet */}
          <path d="M41,35 L41.5,35 L42,35" stroke="#aa6020" strokeWidth="0.25" fill="none"/>
          <path d="M42,35 L42.5,35 L43,35" stroke="#aa6020" strokeWidth="0.25" fill="none"/>
          {/* Wing detail */}
          <path d="M41.5,32 Q42.5,31.5 43.5,32.5" stroke="#4a4a5a" strokeWidth="0.3" fill="none"/>
        </g>

        {/* === Person standing on platform looking up at roof === */}
        <g filter="url(#r-shadow)">
          {/* Shadow on ground */}
          <ellipse cx="22" cy="62" rx="3" ry="1" fill="rgba(0,0,0,0.15)"/>
          {/* Body */}
          <rect x="20.5" y="56" width="3.5" height="5.5" rx="1.5" fill="url(#r-person-body)"/>
          {/* Head */}
          <circle cx="22.2" cy="54.5" r="2" fill="url(#r-person-head)"/>
          {/* Hair */}
          <path d="M20.5,54 Q22,52 24,53.5" stroke="#5a3a20" strokeWidth="1" fill="none" strokeLinecap="round"/>
          {/* Eyes (looking up) */}
          <circle cx="21.5" cy="54" r="0.35" fill="#333"/>
          <circle cx="23" cy="54" r="0.35" fill="#333"/>
          {/* Mouth (slightly open, amazed) */}
          <ellipse cx="22.2" cy="55.5" rx="0.5" ry="0.3" fill="#c07050"/>
          {/* Arm pointing up at roof */}
          <path d="M21,57 L19,54 L18.5,52" stroke="url(#r-person-body)" strokeWidth="1.2" strokeLinecap="round" fill="none" className="r-person-wave"/>
          {/* Other arm relaxed */}
          <path d="M23.5,57 L25,59 L25.5,60" stroke="url(#r-person-body)" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
          {/* Hand pointing */}
          <circle cx="18.5" cy="51.8" r="0.6" fill="#f0c898"/>
          {/* Legs */}
          <path d="M21.5,61.5 L21,63.5" stroke="#3a3a50" strokeWidth="1.3" strokeLinecap="round"/>
          <path d="M23,61.5 L23.5,63.5" stroke="#3a3a50" strokeWidth="1.3" strokeLinecap="round"/>
          {/* Shoes */}
          <ellipse cx="21" cy="63.8" rx="1" ry="0.5" fill="#2a2a30"/>
          <ellipse cx="23.5" cy="63.8" rx="1" ry="0.5" fill="#2a2a30"/>
          {/* Hard hat */}
          <ellipse cx="22.2" cy="53" rx="2.3" ry="0.8" fill="#f0c020"/>
          <rect x="20.5" y="52" width="3.4" height="1.2" rx="0.5" fill="#e8b818"/>
        </g>

        {/* === Second person (worker on ladder) === */}
        <g filter="url(#r-shadow)">
          {/* Ladder */}
          <line x1="68" y1="48" x2="72" y2="62" stroke="#aa8840" strokeWidth="0.8"/>
          <line x1="70" y1="48" x2="74" y2="62" stroke="#aa8840" strokeWidth="0.8"/>
          {/* Ladder rungs */}
          <line x1="68.3" y1="50" x2="70.3" y2="50" stroke="#c8a050" strokeWidth="0.6"/>
          <line x1="68.7" y1="52" x2="70.7" y2="52" stroke="#c8a050" strokeWidth="0.6"/>
          <line x1="69.1" y1="54" x2="71.1" y2="54" stroke="#c8a050" strokeWidth="0.6"/>
          <line x1="69.5" y1="56" x2="71.5" y2="56" stroke="#c8a050" strokeWidth="0.6"/>
          <line x1="69.9" y1="58" x2="71.9" y2="58" stroke="#c8a050" strokeWidth="0.6"/>
          <line x1="70.3" y1="60" x2="72.3" y2="60" stroke="#c8a050" strokeWidth="0.6"/>

          {/* Worker on ladder */}
          {/* Body */}
          <rect x="67.5" y="49" width="3" height="4.5" rx="1.2" fill="#cc5533"/>
          {/* Head */}
          <circle cx="69" cy="47.5" r="1.6" fill="url(#r-person-head)"/>
          {/* Hard hat */}
          <ellipse cx="69" cy="46.3" rx="2" ry="0.7" fill="#f8f8f8"/>
          <rect x="67.5" y="45.5" width="3" height="1" rx="0.4" fill="#f0f0f0"/>
          {/* Eyes */}
          <circle cx="68.3" cy="47.3" r="0.25" fill="#333"/>
          <circle cx="69.7" cy="47.3" r="0.25" fill="#333"/>
          {/* Arms reaching toward gutter */}
          <path d="M67.5,50 L66,49 L65,48.5" stroke="#cc5533" strokeWidth="1" strokeLinecap="round" fill="none"/>
          <circle cx="65" cy="48.5" r="0.5" fill="#f0c898"/>
          {/* Legs on ladder */}
          <path d="M68.5,53.5 L68.8,56" stroke="#3a4a60" strokeWidth="1.2" strokeLinecap="round"/>
          <path d="M69.8,53.5 L70.2,56" stroke="#3a4a60" strokeWidth="1.2" strokeLinecap="round"/>
          {/* Boots */}
          <ellipse cx="68.8" cy="56.3" rx="0.8" ry="0.4" fill="#4a3020"/>
          <ellipse cx="70.2" cy="56.3" rx="0.8" ry="0.4" fill="#4a3020"/>
        </g>

        {/* === Additional detail: downspout from gutter === */}
        <path d="M44,57.5 L44,62 L44.5,64" stroke="#909090" strokeWidth="0.8" strokeLinecap="round" fill="none"/>
        <rect x="43.5" y="57" width="1.2" height="1.5" rx="0.3" fill="#a0a0a0"/>

        {/* === Small icicle detail on gutter edge === */}
        <path d="M18,51 L18,52.5" stroke="#d8e8f8" strokeWidth="0.4" strokeLinecap="round" opacity="0.6"/>
        <path d="M26,52.5 L26,54" stroke="#d8e8f8" strokeWidth="0.4" strokeLinecap="round" opacity="0.5"/>
        <path d="M38,55.5 L38,57" stroke="#d8e8f8" strokeWidth="0.4" strokeLinecap="round" opacity="0.5"/>
      </svg>
    </div>
  );
}
