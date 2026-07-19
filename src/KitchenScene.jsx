/*
  KitchenScene.jsx — Isometric kitchen with counters, stove, fridge, cabinet,
  cutting board with vegetables, kitchen island, and tiled backsplash.

  Animatable CSS classes:
    .k-steam1, .k-steam2, .k-steam3 — steam rising from pan (translate-y + opacity)
    .k-flame1, .k-flame2 — stove burner flames (flicker/scale)
    .k-chef-arm — chef character arm (stirring motion)
    .k-fridge-hum — fridge body (subtle vibration)
*/

export default function KitchenScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="hh-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="k-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="k-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.2" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="k-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="k-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="k-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="k-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Floor gradient */}
          <linearGradient id="k-floor" x1="0" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#f5e6d3"/>
            <stop offset="100%" stopColor="#e8d5b8"/>
          </linearGradient>

          {/* Wall gradients */}
          <linearGradient id="k-wall-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#faf8f0"/>
            <stop offset="50%" stopColor="#f0ece0"/>
            <stop offset="100%" stopColor="#e8e2d5"/>
          </linearGradient>
          <linearGradient id="k-wall-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8e0d0"/>
            <stop offset="100%" stopColor="#d5ccb8"/>
          </linearGradient>

          {/* Counter gradients */}
          <linearGradient id="k-counter-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b7355"/>
            <stop offset="100%" stopColor="#7a6248"/>
          </linearGradient>
          <linearGradient id="k-counter-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8dcc8"/>
            <stop offset="100%" stopColor="#c8b898"/>
          </linearGradient>
          <linearGradient id="k-counter-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c8b898"/>
            <stop offset="100%" stopColor="#a89878"/>
          </linearGradient>

          {/* Stove gradient */}
          <linearGradient id="k-stove-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a3a3a"/>
            <stop offset="50%" stopColor="#2a2a2a"/>
            <stop offset="100%" stopColor="#1a1a1a"/>
          </linearGradient>
          <linearGradient id="k-stove-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a4a4a"/>
            <stop offset="100%" stopColor="#353535"/>
          </linearGradient>
          <linearGradient id="k-stove-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a2a2a"/>
            <stop offset="100%" stopColor="#1a1a1a"/>
          </linearGradient>

          {/* Fridge gradient */}
          <linearGradient id="k-fridge-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8e8e8"/>
            <stop offset="50%" stopColor="#d8d8d8"/>
            <stop offset="100%" stopColor="#c8c8c8"/>
          </linearGradient>
          <linearGradient id="k-fridge-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c0c0c0"/>
            <stop offset="100%" stopColor="#a8a8a8"/>
          </linearGradient>
          <linearGradient id="k-fridge-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d5d5d5"/>
            <stop offset="100%" stopColor="#bbb"/>
          </linearGradient>

          {/* Pan gradient */}
          <linearGradient id="k-pan" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#555"/>
            <stop offset="100%" stopColor="#333"/>
          </linearGradient>

          {/* Cabinet gradient */}
          <linearGradient id="k-cabinet-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d4a050"/>
            <stop offset="50%" stopColor="#c08838"/>
            <stop offset="100%" stopColor="#a87030"/>
          </linearGradient>
          <linearGradient id="k-cabinet-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a07030"/>
            <stop offset="100%" stopColor="#885828"/>
          </linearGradient>

          {/* Island gradient */}
          <linearGradient id="k-island-top" x1="0" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#9e8060"/>
            <stop offset="100%" stopColor="#8a6a48"/>
          </linearGradient>
          <linearGradient id="k-island-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0e8d8"/>
            <stop offset="100%" stopColor="#d8c8a8"/>
          </linearGradient>
          <linearGradient id="k-island-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d0c0a0"/>
            <stop offset="100%" stopColor="#b8a888"/>
          </linearGradient>

          {/* Cutting board */}
          <linearGradient id="k-board" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d4a860"/>
            <stop offset="100%" stopColor="#b88840"/>
          </linearGradient>

          {/* Chef character */}
          <linearGradient id="k-chef-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#e8e8e8"/>
          </linearGradient>
          <radialGradient id="k-chef-head" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#f5d0a0"/>
            <stop offset="100%" stopColor="#d4a870"/>
          </radialGradient>

          {/* Tile backsplash */}
          <linearGradient id="k-tile" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b8d8e8"/>
            <stop offset="100%" stopColor="#98c0d0"/>
          </linearGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#k-grass-top)" filter="url(#k-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#k-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#k-grass-right)"/>

        {/* === KITCHEN ROOM STRUCTURE === */}

        {/* Floor (isometric diamond inside platform) */}
        <polygon points="45,64 72,53 45,48 18,53" fill="url(#k-floor)" opacity="0.7"/>

        {/* Back wall */}
        <polygon points="18,53 72,53 72,20 18,20" fill="url(#k-wall-back)"/>

        {/* Right side wall (isometric angle) */}
        <polygon points="72,53 82,55 82,22 72,20" fill="url(#k-wall-side)"/>

        {/* Tiled backsplash — row of tiles on back wall */}
        <g opacity="0.9">
          <rect x="20" y="30" width="4" height="4" rx="0.3" fill="url(#k-tile)" stroke="#a0c8d8" strokeWidth="0.2"/>
          <rect x="24.5" y="30" width="4" height="4" rx="0.3" fill="url(#k-tile)" stroke="#a0c8d8" strokeWidth="0.2"/>
          <rect x="29" y="30" width="4" height="4" rx="0.3" fill="url(#k-tile)" stroke="#a0c8d8" strokeWidth="0.2"/>
          <rect x="33.5" y="30" width="4" height="4" rx="0.3" fill="url(#k-tile)" stroke="#a0c8d8" strokeWidth="0.2"/>
          <rect x="38" y="30" width="4" height="4" rx="0.3" fill="url(#k-tile)" stroke="#a0c8d8" strokeWidth="0.2"/>
          <rect x="42.5" y="30" width="4" height="4" rx="0.3" fill="url(#k-tile)" stroke="#a0c8d8" strokeWidth="0.2"/>
          <rect x="47" y="30" width="4" height="4" rx="0.3" fill="url(#k-tile)" stroke="#a0c8d8" strokeWidth="0.2"/>
          <rect x="51.5" y="30" width="4" height="4" rx="0.3" fill="url(#k-tile)" stroke="#a0c8d8" strokeWidth="0.2"/>
          {/* Second row offset */}
          <rect x="22.25" y="34.5" width="4" height="4" rx="0.3" fill="url(#k-tile)" stroke="#a0c8d8" strokeWidth="0.2"/>
          <rect x="26.75" y="34.5" width="4" height="4" rx="0.3" fill="url(#k-tile)" stroke="#a0c8d8" strokeWidth="0.2"/>
          <rect x="31.25" y="34.5" width="4" height="4" rx="0.3" fill="url(#k-tile)" stroke="#a0c8d8" strokeWidth="0.2"/>
          <rect x="35.75" y="34.5" width="4" height="4" rx="0.3" fill="url(#k-tile)" stroke="#a0c8d8" strokeWidth="0.2"/>
          <rect x="40.25" y="34.5" width="4" height="4" rx="0.3" fill="url(#k-tile)" stroke="#a0c8d8" strokeWidth="0.2"/>
          <rect x="44.75" y="34.5" width="4" height="4" rx="0.3" fill="url(#k-tile)" stroke="#a0c8d8" strokeWidth="0.2"/>
          <rect x="49.25" y="34.5" width="4" height="4" rx="0.3" fill="url(#k-tile)" stroke="#a0c8d8" strokeWidth="0.2"/>
          <rect x="53.75" y="34.5" width="4" height="4" rx="0.3" fill="url(#k-tile)" stroke="#a0c8d8" strokeWidth="0.2"/>
        </g>

        {/* === UPPER CABINET === */}
        <g filter="url(#k-shadow)">
          {/* Cabinet front */}
          <rect x="20" y="21" width="14" height="8" rx="0.5" fill="url(#k-cabinet-front)"/>
          {/* Cabinet side */}
          <polygon points="34,21 37,19.5 37,27.5 34,29" fill="url(#k-cabinet-side)"/>
          {/* Cabinet top */}
          <polygon points="20,21 34,21 37,19.5 23,19.5" fill="#d8b060"/>
          {/* Door lines */}
          <line x1="27" y1="22" x2="27" y2="28" stroke="#8a5828" strokeWidth="0.3"/>
          {/* Handles */}
          <rect x="25.5" y="24" width="0.8" height="2" rx="0.3" fill="#886030"/>
          <rect x="28" y="24" width="0.8" height="2" rx="0.3" fill="#886030"/>
        </g>

        {/* === FRIDGE (right side) === */}
        <g filter="url(#k-shadow)" className="k-fridge-hum">
          {/* Front face */}
          <rect x="60" y="28" width="10" height="24" rx="0.5" fill="url(#k-fridge-front)"/>
          {/* Side face (isometric) */}
          <polygon points="70,28 74,26 74,50 70,52" fill="url(#k-fridge-side)"/>
          {/* Top face */}
          <polygon points="60,28 70,28 74,26 64,26" fill="url(#k-fridge-top)"/>
          {/* Freezer compartment line */}
          <line x1="60.5" y1="36" x2="69.5" y2="36" stroke="#aaa" strokeWidth="0.4"/>
          {/* Handles */}
          <rect x="68" y="30" width="0.8" height="4" rx="0.3" fill="#999"/>
          <rect x="68" y="39" width="0.8" height="6" rx="0.3" fill="#999"/>
          {/* Ice/water dispenser */}
          <rect x="63" y="30" width="3" height="2" rx="0.3" fill="#bbb" stroke="#999" strokeWidth="0.2"/>
        </g>

        {/* === COUNTER (left side with stove) === */}
        <g filter="url(#k-shadow)">
          {/* Counter front */}
          <rect x="18" y="42" width="30" height="11" rx="0.3" fill="url(#k-counter-front)"/>
          {/* Counter side */}
          <polygon points="48,42 52,40 52,51 48,53" fill="url(#k-counter-side)"/>
          {/* Counter top surface */}
          <polygon points="18,42 48,42 52,40 22,40" fill="url(#k-counter-top)"/>
          {/* Drawer lines */}
          <line x1="18.5" y1="47" x2="30" y2="47" stroke="#b0a080" strokeWidth="0.3"/>
          <line x1="18.5" y1="50" x2="30" y2="50" stroke="#b0a080" strokeWidth="0.3"/>
          {/* Drawer handles */}
          <rect x="22" y="43.5" width="3" height="0.6" rx="0.2" fill="#a09070"/>
          <rect x="22" y="47.8" width="3" height="0.6" rx="0.2" fill="#a09070"/>
          <rect x="22" y="50.8" width="3" height="0.6" rx="0.2" fill="#a09070"/>
          {/* Oven door on right portion of counter */}
          <rect x="33" y="43" width="13" height="9" rx="0.3" fill="url(#k-stove-front)" stroke="#555" strokeWidth="0.3"/>
          <rect x="34.5" y="44" width="10" height="6" rx="0.2" fill="#1a1a1a" stroke="#444" strokeWidth="0.2"/>
          <rect x="34.5" y="44" width="10" height="6" rx="0.2" fill="none" stroke="#666" strokeWidth="0.15"/>
          {/* Oven handle */}
          <rect x="36" y="43.3" width="6" height="0.6" rx="0.2" fill="#888"/>
        </g>

        {/* === STOVE TOP (on counter) === */}
        <g>
          {/* Stove top surface */}
          <polygon points="33,42 48,42 52,40 37,40" fill="url(#k-stove-top)"/>
          {/* Burner rings */}
          <ellipse cx="38" cy="41" rx="2.5" ry="1" fill="#222" stroke="#555" strokeWidth="0.3"/>
          <ellipse cx="44" cy="40.5" rx="2" ry="0.8" fill="#222" stroke="#555" strokeWidth="0.3"/>
          <ellipse cx="49" cy="40" rx="1.8" ry="0.7" fill="#222" stroke="#555" strokeWidth="0.3"/>
          {/* Flames on main burner */}
          <ellipse cx="37.5" cy="41" rx="1.5" ry="0.5" fill="#4488ff" opacity="0.6" className="k-flame1"/>
          <ellipse cx="38.5" cy="41" rx="1" ry="0.4" fill="#66aaff" opacity="0.5" className="k-flame2"/>
        </g>

        {/* === PAN ON STOVE === */}
        <g filter="url(#k-shadow)">
          {/* Pan body */}
          <ellipse cx="38" cy="40" rx="3" ry="1.2" fill="url(#k-pan)"/>
          <ellipse cx="38" cy="39.6" rx="2.6" ry="1" fill="#444"/>
          {/* Food in pan */}
          <ellipse cx="37.5" cy="39.6" rx="1" ry="0.4" fill="#e8a040"/>
          <ellipse cx="38.8" cy="39.7" rx="0.7" ry="0.3" fill="#d08030"/>
          {/* Pan handle */}
          <rect x="40.5" y="39.3" width="4" height="0.8" rx="0.3" fill="#222"/>
        </g>

        {/* === STEAM FROM PAN === */}
        <g filter="url(#k-soft)">
          <ellipse cx="37" cy="37" rx="1" ry="0.6" fill="rgba(220,220,220,0.4)" className="k-steam1"/>
          <ellipse cx="38.5" cy="35" rx="0.8" ry="0.5" fill="rgba(220,220,220,0.3)" className="k-steam2"/>
          <ellipse cx="37.8" cy="33" rx="1.2" ry="0.7" fill="rgba(220,220,220,0.2)" className="k-steam3"/>
        </g>

        {/* === KITCHEN ISLAND (center foreground) === */}
        <g filter="url(#k-shadow)">
          {/* Island top (isometric diamond) */}
          <polygon points="40,58 52,54 40,50 28,54" fill="url(#k-island-top)"/>
          {/* Island front face */}
          <polygon points="28,54 40,58 40,63 28,59" fill="url(#k-island-front)"/>
          {/* Island right face */}
          <polygon points="52,54 40,58 40,63 52,59" fill="url(#k-island-side)"/>
          {/* Shelf inside front */}
          <line x1="29" y1="56.5" x2="39.5" y2="60.5" stroke="#c8b898" strokeWidth="0.3"/>
          {/* Knob on front */}
          <circle cx="34" cy="56" r="0.5" fill="#a09070"/>
          <circle cx="34" cy="57.5" r="0.5" fill="#a09070"/>
        </g>

        {/* === CUTTING BOARD WITH VEGETABLES (on island) === */}
        <g>
          {/* Board */}
          <ellipse cx="38" cy="53.5" rx="4" ry="1.5" fill="url(#k-board)" filter="url(#k-shadow)"/>
          <ellipse cx="38" cy="53.3" rx="3.5" ry="1.2" fill="#c89848"/>
          {/* Carrot */}
          <rect x="36" y="52.8" width="3" height="0.6" rx="0.2" fill="#e87030" transform="rotate(-10 37.5 53)"/>
          <path d="M39,52.7 L39.5,52.3 L39.8,52.8" fill="#4a9030" stroke="none"/>
          {/* Tomato */}
          <circle cx="37" cy="53.8" r="0.8" fill="#d03030"/>
          <circle cx="37" cy="53.5" r="0.2" fill="#408020"/>
          {/* Cucumber slices */}
          <ellipse cx="39.5" cy="53.5" rx="0.5" ry="0.3" fill="#6ab04c"/>
          <ellipse cx="40.2" cy="53.4" rx="0.5" ry="0.3" fill="#5a9840"/>
          {/* Knife */}
          <rect x="35" y="54.2" width="3.5" height="0.3" rx="0.1" fill="#ccc"/>
          <rect x="34" y="54" width="1.2" height="0.7" rx="0.2" fill="#5a3a20"/>
        </g>

        {/* === CHEF CHARACTER === */}
        <g filter="url(#k-shadow)">
          {/* Shadow on floor */}
          <ellipse cx="26" cy="60" rx="3" ry="1" fill="rgba(0,0,0,0.1)"/>
          {/* Body (white chef coat) */}
          <rect x="23.5" y="55" width="5" height="6" rx="2" fill="url(#k-chef-body)"/>
          {/* Head */}
          <circle cx="26" cy="53" r="2.5" fill="url(#k-chef-head)"/>
          {/* Chef hat */}
          <rect x="24" y="49.5" width="4" height="2.5" rx="0.3" fill="#fff"/>
          <ellipse cx="26" cy="49.5" rx="2.5" ry="1.5" fill="#fff"/>
          <rect x="23.8" y="51.5" width="4.4" height="0.6" rx="0.2" fill="#f0f0f0"/>
          {/* Eyes */}
          <circle cx="25.2" cy="52.8" r="0.4" fill="#2a2a2a"/>
          <circle cx="26.8" cy="52.8" r="0.4" fill="#2a2a2a"/>
          {/* Smile */}
          <path d="M25.2,54 Q26,54.6 26.8,54" stroke="#8a5a30" strokeWidth="0.3" fill="none"/>
          {/* Arms */}
          <path d="M23.5,56 Q21,57 20,56" stroke="#f0f0f0" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
          <path d="M28.5,56 Q30,57 31,55.5" stroke="#f0f0f0" strokeWidth="1.2" strokeLinecap="round" fill="none" className="k-chef-arm"/>
          {/* Hands */}
          <circle cx="20" cy="56" r="0.7" fill="url(#k-chef-head)"/>
          <circle cx="31" cy="55.5" r="0.7" fill="url(#k-chef-head)"/>
          {/* Legs */}
          <rect x="24.5" y="61" width="1.3" height="3" rx="0.4" fill="#3a3a5a"/>
          <rect x="26.2" y="61" width="1.3" height="3" rx="0.4" fill="#3a3a5a"/>
          {/* Shoes */}
          <ellipse cx="25.2" cy="64.2" rx="1" ry="0.5" fill="#2a2a2a"/>
          <ellipse cx="26.9" cy="64.2" rx="1" ry="0.5" fill="#2a2a2a"/>
        </g>

        {/* === SECOND CHARACTER (assistant at island) === */}
        <g filter="url(#k-shadow)">
          {/* Shadow */}
          <ellipse cx="48" cy="60" rx="2.5" ry="0.8" fill="rgba(0,0,0,0.1)"/>
          {/* Body (apron) */}
          <rect x="46" y="55.5" width="4" height="5" rx="1.5" fill="#e85050"/>
          {/* Head */}
          <circle cx="48" cy="53.5" r="2" fill="url(#k-chef-head)"/>
          {/* Hair */}
          <ellipse cx="48" cy="52" rx="2.2" ry="1.5" fill="#4a2a10"/>
          {/* Eyes */}
          <circle cx="47.4" cy="53.5" r="0.35" fill="#2a2a2a"/>
          <circle cx="48.6" cy="53.5" r="0.35" fill="#2a2a2a"/>
          {/* Smile */}
          <path d="M47.5,54.5 Q48,55 48.5,54.5" stroke="#8a5a30" strokeWidth="0.25" fill="none"/>
          {/* Arms reaching toward cutting board */}
          <path d="M46,56.5 Q44,55 42,54" stroke="#f5d0a0" strokeWidth="1" strokeLinecap="round" fill="none"/>
          <path d="M50,56.5 Q51,55.5 52,56" stroke="#f5d0a0" strokeWidth="1" strokeLinecap="round" fill="none"/>
          {/* Hands */}
          <circle cx="42" cy="54" r="0.6" fill="#f5d0a0"/>
          {/* Legs */}
          <rect x="46.8" y="60.5" width="1.1" height="2.5" rx="0.4" fill="#4a6090"/>
          <rect x="48.1" y="60.5" width="1.1" height="2.5" rx="0.4" fill="#4a6090"/>
          {/* Shoes */}
          <ellipse cx="47.4" cy="63.2" rx="0.8" ry="0.4" fill="#333"/>
          <ellipse cx="48.7" cy="63.2" rx="0.8" ry="0.4" fill="#333"/>
        </g>

        {/* === HANGING POTS (above counter) === */}
        <g opacity="0.85">
          {/* Rack bar */}
          <rect x="40" y="22" width="18" height="0.5" rx="0.2" fill="#666"/>
          {/* Hanging hooks and pots */}
          <line x1="43" y1="22.5" x2="43" y2="25" stroke="#888" strokeWidth="0.3"/>
          <ellipse cx="43" cy="25.5" rx="1.5" ry="0.6" fill="#555"/>
          <rect x="41.8" y="25.5" width="2.4" height="1.5" rx="0.2" fill="#4a4a4a"/>

          <line x1="48" y1="22.5" x2="48" y2="24" stroke="#888" strokeWidth="0.3"/>
          <ellipse cx="48" cy="24.5" rx="1.2" ry="0.5" fill="#666"/>
          <rect x="47" y="24.5" width="2" height="1.2" rx="0.2" fill="#5a5a5a"/>

          <line x1="53" y1="22.5" x2="53" y2="25.5" stroke="#888" strokeWidth="0.3"/>
          <ellipse cx="53" cy="26" rx="1.8" ry="0.7" fill="#505050"/>
          <rect x="51.5" y="26" width="3" height="1.8" rx="0.2" fill="#484848"/>
          {/* Pan handle */}
          <rect x="54.5" y="26.5" width="2" height="0.4" rx="0.15" fill="#333"/>
        </g>

        {/* === SMALL DETAILS === */}

        {/* Spice jars on counter */}
        <g>
          <rect x="22" y="39" width="1.2" height="2.5" rx="0.3" fill="#e05050"/>
          <rect x="24" y="39.2" width="1" height="2.3" rx="0.3" fill="#50a050"/>
          <rect x="25.5" y="39" width="1.2" height="2.5" rx="0.3" fill="#e0a020"/>
        </g>

        {/* Bowl on counter */}
        <ellipse cx="30" cy="41" rx="1.8" ry="0.7" fill="#f0f0f0"/>
        <ellipse cx="30" cy="40.7" rx="1.5" ry="0.5" fill="#e0e0e0"/>

        {/* Pot holder on wall */}
        <rect x="56" y="33" width="2.5" height="3" rx="0.5" fill="#d04040" opacity="0.8"/>
        <rect x="56.3" y="33.3" width="1.9" height="2.4" rx="0.3" fill="#b03030" opacity="0.6"/>

        {/* Small window on right wall */}
        <rect x="73" y="30" width="6" height="6" rx="0.4" fill="#aad8f0" stroke="#888" strokeWidth="0.3"/>
        <line x1="76" y1="30" x2="76" y2="36" stroke="#888" strokeWidth="0.25"/>
        <line x1="73" y1="33" x2="79" y2="33" stroke="#888" strokeWidth="0.25"/>
      </svg>
    </div>
  )
}
