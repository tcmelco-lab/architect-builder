/*
  FountainScene.jsx — Ornamental tiered fountain with water spraying upward

  Animatable CSS class names:
    .f-water-spray     — top water jet spraying upward
    .f-splash1         — splash droplet at base pool (left)
    .f-splash2         — splash droplet at base pool (right)
    .f-splash3         — splash droplet at base pool (center)
    .f-cascade-left    — water cascading on left side
    .f-cascade-right   — water cascading on right side
    .f-ripple1         — ripple ring in base pool
    .f-ripple2         — ripple ring in base pool (delayed)
    .f-person-arm      — person pointing arm
    .f-bird            — bird perched on fountain edge
*/

export default function FountainScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="f-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="f-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="f-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="f-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="f-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="f-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="f-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Stone gradients */}
          <linearGradient id="f-stone-base" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c8c0b8"/>
            <stop offset="40%" stopColor="#a8a098"/>
            <stop offset="100%" stopColor="#888078"/>
          </linearGradient>
          <linearGradient id="f-stone-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#908880"/>
            <stop offset="100%" stopColor="#686058"/>
          </linearGradient>
          <linearGradient id="f-stone-dark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#787068"/>
            <stop offset="100%" stopColor="#585048"/>
          </linearGradient>
          <radialGradient id="f-stone-top" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#d8d0c8"/>
            <stop offset="60%" stopColor="#b8b0a8"/>
            <stop offset="100%" stopColor="#989088"/>
          </radialGradient>

          {/* Water gradients */}
          <linearGradient id="f-water-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a0e8ff"/>
            <stop offset="50%" stopColor="#60c8e8"/>
            <stop offset="100%" stopColor="#3898c0"/>
          </linearGradient>
          <radialGradient id="f-pool-water" cx="0.5" cy="0.4">
            <stop offset="0%" stopColor="#80d8f0"/>
            <stop offset="50%" stopColor="#50b8d8"/>
            <stop offset="100%" stopColor="#3090b0"/>
          </radialGradient>
          <linearGradient id="f-spray" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#90d8f0"/>
            <stop offset="50%" stopColor="#c0f0ff"/>
            <stop offset="100%" stopColor="#ffffff"/>
          </linearGradient>

          {/* Tier pillar gradient */}
          <linearGradient id="f-pillar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#b0a8a0"/>
            <stop offset="40%" stopColor="#d0c8c0"/>
            <stop offset="100%" stopColor="#908880"/>
          </linearGradient>

          {/* Person gradients */}
          <linearGradient id="f-shirt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e85050"/>
            <stop offset="100%" stopColor="#c03030"/>
          </linearGradient>
          <linearGradient id="f-pants" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4060a0"/>
            <stop offset="100%" stopColor="#304880"/>
          </linearGradient>
          <radialGradient id="f-skin" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#fdd8b0"/>
            <stop offset="100%" stopColor="#e8b888"/>
          </radialGradient>

          {/* Child gradients */}
          <linearGradient id="f-child-shirt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0d050"/>
            <stop offset="100%" stopColor="#d0a820"/>
          </linearGradient>

          {/* Bird gradient */}
          <linearGradient id="f-bird-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5588cc"/>
            <stop offset="100%" stopColor="#336699"/>
          </linearGradient>
        </defs>

        {/* === PLATFORM === */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#f-grass-top)" filter="url(#f-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#f-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#f-grass-right)"/>

        {/* === FOUNTAIN BASE POOL — Circular stone base (isometric ellipse) === */}
        {/* Shadow beneath fountain */}
        <ellipse cx="45" cy="58" rx="18" ry="7" fill="rgba(0,0,0,0.15)"/>

        {/* Outer stone rim — front face */}
        <path d="M27,56 Q27,59 45,62 Q63,59 63,56" fill="url(#f-stone-side)" stroke="none"/>
        {/* Outer stone rim — top face */}
        <ellipse cx="45" cy="56" rx="18" ry="6.5" fill="url(#f-stone-top)" filter="url(#f-shadow)"/>
        {/* Inner water pool */}
        <ellipse cx="45" cy="56" rx="15" ry="5.2" fill="url(#f-pool-water)"/>

        {/* Ripples in pool */}
        <ellipse cx="45" cy="56" rx="10" ry="3.5" fill="none" stroke="#a0e8ff" strokeWidth="0.3" opacity="0.6" className="f-ripple1"/>
        <ellipse cx="45" cy="56" rx="7" ry="2.5" fill="none" stroke="#b0f0ff" strokeWidth="0.25" opacity="0.5" className="f-ripple2"/>
        <ellipse cx="45" cy="57" rx="13" ry="4.5" fill="none" stroke="#80d0e8" strokeWidth="0.2" opacity="0.4"/>

        {/* Rim detail — decorative edge on the stone */}
        <ellipse cx="45" cy="56" rx="16.5" ry="5.8" fill="none" stroke="#b8b0a0" strokeWidth="0.5" opacity="0.5"/>

        {/* === CENTRAL PILLAR — First tier === */}
        {/* Pillar base disc */}
        <ellipse cx="45" cy="56" rx="4" ry="1.5" fill="url(#f-stone-base)"/>
        {/* Pillar shaft */}
        <rect x="42.5" y="42" width="5" height="14" rx="0.5" fill="url(#f-pillar)"/>
        {/* Pillar highlight */}
        <rect x="43.5" y="43" width="1.5" height="12" rx="0.5" fill="rgba(255,255,255,0.15)"/>

        {/* === SECOND TIER BOWL === */}
        {/* Bowl front face */}
        <path d="M38,42.5 Q38,44.5 45,46 Q52,44.5 52,42.5" fill="url(#f-stone-side)"/>
        {/* Bowl top (ellipse) */}
        <ellipse cx="45" cy="42.5" rx="7" ry="2.8" fill="url(#f-stone-top)"/>
        {/* Water in second tier */}
        <ellipse cx="45" cy="42.5" rx="5.5" ry="2" fill="url(#f-pool-water)" opacity="0.9"/>
        {/* Bowl rim detail */}
        <ellipse cx="45" cy="42.5" rx="6.2" ry="2.4" fill="none" stroke="#c8c0b8" strokeWidth="0.4"/>

        {/* === SECOND PILLAR (smaller) === */}
        <rect x="43.5" y="34" width="3" height="8.5" rx="0.4" fill="url(#f-pillar)"/>
        <rect x="44" y="35" width="1" height="7" rx="0.3" fill="rgba(255,255,255,0.12)"/>

        {/* === TOP TIER BOWL (smallest) === */}
        {/* Top bowl front */}
        <path d="M40.5,34.5 Q40.5,36 45,37 Q49.5,36 49.5,34.5" fill="url(#f-stone-side)"/>
        {/* Top bowl */}
        <ellipse cx="45" cy="34.5" rx="4.5" ry="1.8" fill="url(#f-stone-top)"/>
        {/* Water in top tier */}
        <ellipse cx="45" cy="34.5" rx="3.5" ry="1.3" fill="url(#f-pool-water)" opacity="0.85"/>

        {/* === ORNAMENTAL FINIAL at top === */}
        <ellipse cx="45" cy="31" rx="1.5" ry="0.8" fill="url(#f-stone-base)"/>
        <path d="M44.2,31 L44.2,28.5 Q44.2,27.5 45,27.5 Q45.8,27.5 45.8,28.5 L45.8,31" fill="url(#f-pillar)"/>
        <circle cx="45" cy="27" r="1.2" fill="url(#f-stone-top)"/>
        <circle cx="45" cy="27" r="0.6" fill="#d0c8c0"/>

        {/* === WATER SPRAY from top === */}
        <g filter="url(#f-glow)" className="f-water-spray">
          {/* Main upward jet */}
          <path d="M45,27 Q45,22 44.5,18 Q45,15 45,13" stroke="url(#f-spray)" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.8"/>
          <path d="M45,27 Q45.2,21 45.5,17 Q45,14 45.2,12" stroke="url(#f-spray)" strokeWidth="0.6" fill="none" strokeLinecap="round" opacity="0.6"/>
          {/* Spray droplets at top */}
          <circle cx="44.2" cy="12" r="0.5" fill="#c0f0ff" opacity="0.7"/>
          <circle cx="45.8" cy="11.5" r="0.4" fill="#d0f8ff" opacity="0.6"/>
          <circle cx="45" cy="10.5" r="0.3" fill="#ffffff" opacity="0.5"/>
          {/* Side spray arcing out */}
          <path d="M45,14 Q43,13 41.5,15 Q40.5,17 40,20" stroke="#a0e8ff" strokeWidth="0.5" fill="none" opacity="0.5" strokeLinecap="round"/>
          <path d="M45,14 Q47,13 48.5,15 Q49.5,17 50,20" stroke="#a0e8ff" strokeWidth="0.5" fill="none" opacity="0.5" strokeLinecap="round"/>
          {/* Smaller arcs */}
          <path d="M45,16 Q43.5,15.5 42.5,17" stroke="#b0f0ff" strokeWidth="0.35" fill="none" opacity="0.4" strokeLinecap="round"/>
          <path d="M45,16 Q46.5,15.5 47.5,17" stroke="#b0f0ff" strokeWidth="0.35" fill="none" opacity="0.4" strokeLinecap="round"/>
        </g>

        {/* === CASCADING WATER — top tier to second tier === */}
        <g className="f-cascade-left" opacity="0.7">
          <path d="M41.5,35 Q40,36 39.5,38 Q39,40 38.5,42" stroke="#80d8f0" strokeWidth="0.8" fill="none" strokeLinecap="round"/>
          <path d="M42,35.5 Q41,37 40.5,39 Q40,41 39.5,42.5" stroke="#a0e8ff" strokeWidth="0.5" fill="none" strokeLinecap="round"/>
          <circle cx="38.8" cy="41.5" r="0.4" fill="#a0e8ff" opacity="0.6"/>
        </g>
        <g className="f-cascade-right" opacity="0.7">
          <path d="M48.5,35 Q50,36 50.5,38 Q51,40 51.5,42" stroke="#80d8f0" strokeWidth="0.8" fill="none" strokeLinecap="round"/>
          <path d="M48,35.5 Q49,37 49.5,39 Q50,41 50.5,42.5" stroke="#a0e8ff" strokeWidth="0.5" fill="none" strokeLinecap="round"/>
          <circle cx="51.2" cy="41.5" r="0.4" fill="#a0e8ff" opacity="0.6"/>
        </g>

        {/* === CASCADING WATER — second tier to base pool === */}
        <g opacity="0.65">
          <path d="M38.5,43.5 Q36,46 35,50 Q34,53 33,55.5" stroke="#70c8e0" strokeWidth="0.9" fill="none" strokeLinecap="round"/>
          <path d="M39,44 Q37,47 36,50.5 Q35.5,53 34.5,55" stroke="#90d8f0" strokeWidth="0.5" fill="none" strokeLinecap="round"/>
          <path d="M51.5,43.5 Q54,46 55,50 Q56,53 57,55.5" stroke="#70c8e0" strokeWidth="0.9" fill="none" strokeLinecap="round"/>
          <path d="M51,44 Q53,47 54,50.5 Q54.5,53 55.5,55" stroke="#90d8f0" strokeWidth="0.5" fill="none" strokeLinecap="round"/>
        </g>

        {/* === SPLASHES at base pool === */}
        <g filter="url(#f-glow)">
          <path d="M33,55 Q32,53.5 31.5,54.5" stroke="#c0f0ff" strokeWidth="0.4" fill="none" opacity="0.7" className="f-splash1"/>
          <circle cx="32.5" cy="53.5" r="0.3" fill="#d0f8ff" opacity="0.6" className="f-splash1"/>
          <path d="M57,55 Q58,53.5 58.5,54.5" stroke="#c0f0ff" strokeWidth="0.4" fill="none" opacity="0.7" className="f-splash2"/>
          <circle cx="57.5" cy="53.5" r="0.3" fill="#d0f8ff" opacity="0.6" className="f-splash2"/>
          <path d="M45,52 Q44.5,51 44,51.5" stroke="#b0e8ff" strokeWidth="0.3" fill="none" opacity="0.5" className="f-splash3"/>
          <path d="M45,52 Q45.5,51 46,51.5" stroke="#b0e8ff" strokeWidth="0.3" fill="none" opacity="0.5" className="f-splash3"/>
        </g>

        {/* === DECORATIVE DETAILS on base rim === */}
        {/* Carved scallop shapes on the outer rim */}
        <path d="M30,56 Q31,54.8 32,56" stroke="#a09888" strokeWidth="0.35" fill="none" opacity="0.5"/>
        <path d="M34,55.2 Q35,54 36,55.2" stroke="#a09888" strokeWidth="0.35" fill="none" opacity="0.5"/>
        <path d="M54,55.2 Q55,54 56,55.2" stroke="#a09888" strokeWidth="0.35" fill="none" opacity="0.5"/>
        <path d="M58,56 Q59,54.8 60,56" stroke="#a09888" strokeWidth="0.35" fill="none" opacity="0.5"/>

        {/* === PERSON — adult standing to the left watching fountain === */}
        <g filter="url(#f-shadow)">
          {/* Shadow on ground */}
          <ellipse cx="20" cy="62" rx="3" ry="1" fill="rgba(0,0,0,0.12)"/>
          {/* Legs */}
          <path d="M19,59 L18.5,62" stroke="url(#f-pants)" strokeWidth="2" strokeLinecap="round"/>
          <path d="M21,59 L21.5,62" stroke="url(#f-pants)" strokeWidth="2" strokeLinecap="round"/>
          {/* Shoes */}
          <ellipse cx="18.5" cy="62.3" rx="1.2" ry="0.5" fill="#3a3030"/>
          <ellipse cx="21.5" cy="62.3" rx="1.2" ry="0.5" fill="#3a3030"/>
          {/* Body */}
          <rect x="17.5" y="53" width="5" height="6.5" rx="2.2" fill="url(#f-shirt)"/>
          {/* Arms */}
          <path d="M17.5,54.5 Q15,55 14,54" stroke="url(#f-shirt)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          <path d="M22.5,54.5 Q25,53 27,51.5" stroke="url(#f-shirt)" strokeWidth="1.5" strokeLinecap="round" fill="none" className="f-person-arm"/>
          {/* Hands */}
          <circle cx="14" cy="54" r="0.8" fill="url(#f-skin)"/>
          <circle cx="27" cy="51.5" r="0.8" fill="url(#f-skin)"/>
          {/* Head */}
          <circle cx="20" cy="51" r="3" fill="url(#f-skin)"/>
          {/* Hair */}
          <path d="M17.5,50 Q18,48 20,47.8 Q22,48 22.5,50" fill="#5a3a20"/>
          {/* Eyes */}
          <circle cx="19.2" cy="51" r="0.4" fill="#2a2a2a"/>
          <circle cx="20.8" cy="51" r="0.4" fill="#2a2a2a"/>
          {/* Smile */}
          <path d="M19.2,52.2 Q20,52.8 20.8,52.2" stroke="#c08060" strokeWidth="0.3" fill="none"/>
        </g>

        {/* === CHILD — small figure to the right, reaching toward water === */}
        <g filter="url(#f-shadow)">
          {/* Shadow */}
          <ellipse cx="68" cy="60" rx="2.2" ry="0.8" fill="rgba(0,0,0,0.1)"/>
          {/* Legs */}
          <path d="M67,58.5 L66.8,60" stroke="url(#f-pants)" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M69,58.5 L69.2,60" stroke="url(#f-pants)" strokeWidth="1.5" strokeLinecap="round"/>
          {/* Shoes */}
          <ellipse cx="66.8" cy="60.2" rx="1" ry="0.4" fill="#4a3030"/>
          <ellipse cx="69.2" cy="60.2" rx="1" ry="0.4" fill="#4a3030"/>
          {/* Body */}
          <rect x="66" y="54.5" width="4" height="4.5" rx="1.8" fill="url(#f-child-shirt)"/>
          {/* Arms reaching toward fountain */}
          <path d="M66,55.5 Q64,55 62.5,54.5" stroke="url(#f-child-shirt)" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
          <path d="M70,55.5 Q71,56 72,55.8" stroke="url(#f-child-shirt)" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
          {/* Hands */}
          <circle cx="62.5" cy="54.5" r="0.6" fill="url(#f-skin)"/>
          <circle cx="72" cy="55.8" r="0.6" fill="url(#f-skin)"/>
          {/* Head */}
          <circle cx="68" cy="52.5" r="2.5" fill="url(#f-skin)"/>
          {/* Hair */}
          <path d="M66,51.5 Q66.5,50 68,49.8 Q69.5,50 70,51.5" fill="#8a5020"/>
          {/* Eyes looking at fountain */}
          <circle cx="67.2" cy="52.5" r="0.35" fill="#2a2a2a"/>
          <circle cx="68.5" cy="52.5" r="0.35" fill="#2a2a2a"/>
          {/* Open mouth (excited) */}
          <ellipse cx="68" cy="53.8" rx="0.6" ry="0.4" fill="#a06050"/>
        </g>

        {/* === BIRD perched on fountain rim === */}
        <g className="f-bird" filter="url(#f-shadow)">
          <ellipse cx="55" cy="53.5" rx="1.5" ry="1" fill="url(#f-bird-body)"/>
          <circle cx="54" cy="52.8" r="0.8" fill="#6699cc"/>
          {/* Eye */}
          <circle cx="53.7" cy="52.6" r="0.2" fill="#111"/>
          {/* Beak */}
          <path d="M53.2,52.8 L52.3,53 L53.2,53.2" fill="#e8a020"/>
          {/* Tail */}
          <path d="M56.5,53.5 L58,53 L57.5,54" fill="#4477aa"/>
          {/* Legs */}
          <line x1="54.5" y1="54.5" x2="54.3" y2="55.5" stroke="#e8a020" strokeWidth="0.3"/>
          <line x1="55.5" y1="54.5" x2="55.7" y2="55.5" stroke="#e8a020" strokeWidth="0.3"/>
        </g>

        {/* === SMALL DECORATIVE PLANTS near base === */}
        <g opacity="0.8">
          {/* Left bush */}
          <ellipse cx="25" cy="61" rx="2.5" ry="1.5" fill="#4a9838"/>
          <ellipse cx="24" cy="60.5" rx="1.5" ry="1.2" fill="#5aac40"/>
          {/* Right bush */}
          <ellipse cx="72" cy="57" rx="2" ry="1.2" fill="#4a9838"/>
          <ellipse cx="73" cy="56.5" rx="1.3" ry="1" fill="#5aac40"/>
        </g>

        {/* === ADDITIONAL WATER HIGHLIGHTS === */}
        {/* Shimmering light on pool water */}
        <ellipse cx="42" cy="55" rx="1" ry="0.4" fill="rgba(255,255,255,0.3)"/>
        <ellipse cx="48" cy="55.5" rx="0.8" ry="0.3" fill="rgba(255,255,255,0.25)"/>
        <ellipse cx="45" cy="54.5" rx="0.6" ry="0.2" fill="rgba(255,255,255,0.35)"/>

        {/* Light reflections on second tier water */}
        <ellipse cx="44" cy="42" rx="0.8" ry="0.3" fill="rgba(255,255,255,0.3)"/>
        <ellipse cx="46.5" cy="42.2" rx="0.5" ry="0.2" fill="rgba(255,255,255,0.25)"/>
      </svg>
    </div>
  )
}
