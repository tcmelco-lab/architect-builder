/*
  GardenScene - Isometric 3D claymation-style flower garden

  Animatable CSS classes:
  - .g-butterfly1    — first butterfly (float/bob animation)
  - .g-butterfly2    — second butterfly (float/bob animation)
  - .g-watering-can  — watering can (tilt pour animation)
  - .g-sunflower1    — sunflower sway
  - .g-sunflower2    — sunflower sway
  - .g-gardener      — gardener character (subtle idle animation)
  - .g-water-drops   — water drops from can (fade in/out)
*/

export default function GardenScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="g-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="gdn-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="gdn-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="gdn-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="gdn-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="gdn-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="gdn-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Fence gradient */}
          <linearGradient id="gdn-fence" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d4a574"/>
            <stop offset="100%" stopColor="#a07040"/>
          </linearGradient>
          <linearGradient id="gdn-fence-dark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b08050"/>
            <stop offset="100%" stopColor="#7a5530"/>
          </linearGradient>

          {/* Flower gradients */}
          <radialGradient id="gdn-tulip-red" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#ff5555"/>
            <stop offset="70%" stopColor="#e02020"/>
            <stop offset="100%" stopColor="#b01515"/>
          </radialGradient>
          <radialGradient id="gdn-tulip-pink" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#ff88cc"/>
            <stop offset="70%" stopColor="#e05090"/>
            <stop offset="100%" stopColor="#c03070"/>
          </radialGradient>
          <radialGradient id="gdn-tulip-yellow" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#ffe855"/>
            <stop offset="70%" stopColor="#f0c020"/>
            <stop offset="100%" stopColor="#d4a010"/>
          </radialGradient>
          <radialGradient id="gdn-tulip-purple" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#bb77ff"/>
            <stop offset="70%" stopColor="#8840cc"/>
            <stop offset="100%" stopColor="#6620aa"/>
          </radialGradient>
          <radialGradient id="gdn-sunflower-center" cx="0.4" cy="0.4">
            <stop offset="0%" stopColor="#5a3a10"/>
            <stop offset="100%" stopColor="#3a2008"/>
          </radialGradient>
          <linearGradient id="gdn-sunflower-petal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffd700"/>
            <stop offset="100%" stopColor="#f0a800"/>
          </linearGradient>
          <linearGradient id="gdn-stem" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4a8830"/>
            <stop offset="100%" stopColor="#2d6018"/>
          </linearGradient>

          {/* Watering can gradient */}
          <linearGradient id="gdn-can-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7799bb"/>
            <stop offset="50%" stopColor="#5577aa"/>
            <stop offset="100%" stopColor="#446699"/>
          </linearGradient>
          <linearGradient id="gdn-can-spout" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6688aa"/>
            <stop offset="100%" stopColor="#446688"/>
          </linearGradient>

          {/* Tree gradient */}
          <linearGradient id="gdn-trunk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8a6030"/>
            <stop offset="100%" stopColor="#5a3a18"/>
          </linearGradient>
          <radialGradient id="gdn-foliage" cx="0.35" cy="0.3">
            <stop offset="0%" stopColor="#5cb840"/>
            <stop offset="60%" stopColor="#3a9828"/>
            <stop offset="100%" stopColor="#287018"/>
          </radialGradient>
          <radialGradient id="gdn-foliage-dark" cx="0.5" cy="0.5">
            <stop offset="0%" stopColor="#4aaa35"/>
            <stop offset="100%" stopColor="#206810"/>
          </radialGradient>

          {/* Stepping stone gradient */}
          <radialGradient id="gdn-stone" cx="0.4" cy="0.35">
            <stop offset="0%" stopColor="#c8c0b0"/>
            <stop offset="100%" stopColor="#8a8070"/>
          </radialGradient>

          {/* Butterfly gradients */}
          <radialGradient id="gdn-bfly-orange" cx="0.5" cy="0.5">
            <stop offset="0%" stopColor="#ffaa30"/>
            <stop offset="100%" stopColor="#e06600"/>
          </radialGradient>
          <radialGradient id="gdn-bfly-blue" cx="0.5" cy="0.5">
            <stop offset="0%" stopColor="#66ccff"/>
            <stop offset="100%" stopColor="#2288dd"/>
          </radialGradient>

          {/* Character gradients */}
          <linearGradient id="gdn-hat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0d888"/>
            <stop offset="100%" stopColor="#c8a850"/>
          </linearGradient>
          <radialGradient id="gdn-skin" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#ffcc99"/>
            <stop offset="100%" stopColor="#e8a870"/>
          </radialGradient>
          <linearGradient id="gdn-overalls" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5588cc"/>
            <stop offset="100%" stopColor="#336699"/>
          </linearGradient>

          {/* Soil/dirt gradient */}
          <linearGradient id="gdn-soil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6a4020"/>
            <stop offset="100%" stopColor="#4a2a10"/>
          </linearGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#gdn-grass-top)" filter="url(#gdn-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#gdn-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#gdn-grass-right)"/>

        {/* Stepping stones path */}
        <ellipse cx="30" cy="62" rx="3" ry="1.5" fill="url(#gdn-stone)" filter="url(#gdn-shadow)"/>
        <ellipse cx="36" cy="59" rx="2.8" ry="1.4" fill="url(#gdn-stone)" filter="url(#gdn-shadow)"/>
        <ellipse cx="43" cy="57" rx="2.6" ry="1.3" fill="url(#gdn-stone)" filter="url(#gdn-shadow)"/>

        {/* Garden fence — back-left section */}
        <g filter="url(#gdn-shadow)">
          {/* Fence posts */}
          <rect x="12" y="47" width="1.5" height="8" rx="0.3" fill="url(#gdn-fence)"/>
          <rect x="17" y="47" width="1.5" height="8" rx="0.3" fill="url(#gdn-fence)"/>
          <rect x="22" y="47" width="1.5" height="8" rx="0.3" fill="url(#gdn-fence)"/>
          <rect x="27" y="47" width="1.5" height="8" rx="0.3" fill="url(#gdn-fence)"/>
          {/* Horizontal rails */}
          <rect x="11" y="49" width="18" height="1.2" rx="0.4" fill="url(#gdn-fence-dark)"/>
          <rect x="11" y="52" width="18" height="1.2" rx="0.4" fill="url(#gdn-fence-dark)"/>
          {/* Pointed tops */}
          <polygon points="12,47 12.75,45.5 13.5,47" fill="#c8a060"/>
          <polygon points="17,47 17.75,45.5 18.5,47" fill="#c8a060"/>
          <polygon points="22,47 22.75,45.5 23.5,47" fill="#c8a060"/>
          <polygon points="27,47 27.75,45.5 28.5,47" fill="#c8a060"/>
        </g>

        {/* Garden fence — back-right section */}
        <g filter="url(#gdn-shadow)">
          <rect x="55" y="44" width="1.5" height="8" rx="0.3" fill="url(#gdn-fence)"/>
          <rect x="60" y="44" width="1.5" height="8" rx="0.3" fill="url(#gdn-fence)"/>
          <rect x="65" y="44" width="1.5" height="8" rx="0.3" fill="url(#gdn-fence)"/>
          <rect x="70" y="44" width="1.5" height="8" rx="0.3" fill="url(#gdn-fence)"/>
          <rect x="54" y="46" width="18" height="1.2" rx="0.4" fill="url(#gdn-fence-dark)"/>
          <rect x="54" y="49" width="18" height="1.2" rx="0.4" fill="url(#gdn-fence-dark)"/>
          <polygon points="55,44 55.75,42.5 56.5,44" fill="#c8a060"/>
          <polygon points="60,44 60.75,42.5 61.5,44" fill="#c8a060"/>
          <polygon points="65,44 65.75,42.5 66.5,44" fill="#c8a060"/>
          <polygon points="70,44 70.75,42.5 71.5,44" fill="#c8a060"/>
        </g>

        {/* Small tree — top-right area */}
        <g filter="url(#gdn-shadow)">
          <rect x="72" y="38" width="2.5" height="12" rx="0.8" fill="url(#gdn-trunk)"/>
          {/* Foliage clusters */}
          <ellipse cx="73" cy="33" rx="5" ry="4.5" fill="url(#gdn-foliage)"/>
          <ellipse cx="76" cy="35" rx="4" ry="3.5" fill="url(#gdn-foliage-dark)"/>
          <ellipse cx="70.5" cy="35" rx="3.5" ry="3" fill="url(#gdn-foliage-dark)"/>
          <ellipse cx="73" cy="30" rx="3.5" ry="3" fill="url(#gdn-foliage)"/>
          {/* Highlight */}
          <ellipse cx="71.5" cy="31" rx="1.5" ry="1.2" fill="rgba(150,220,100,0.3)"/>
        </g>

        {/* Flower bed soil patches — isometric parallelograms */}
        <polygon points="35,50 50,44 55,47 40,53" fill="url(#gdn-soil)" opacity="0.7"/>
        <polygon points="15,57 30,51 35,54 20,60" fill="url(#gdn-soil)" opacity="0.7"/>

        {/* === TULIP ROW 1 (back row) === */}
        <g filter="url(#gdn-shadow)">
          {/* Tulip 1 - red */}
          <line x1="37" y1="50" x2="37" y2="44" stroke="#3a7a22" strokeWidth="0.8" strokeLinecap="round"/>
          <path d="M35.5,44 Q37,41 38.5,44 Q37,43 35.5,44 Z" fill="url(#gdn-tulip-red)"/>
          <path d="M36.2,47 Q35,46.5 34.5,45.5" stroke="#3a7a22" strokeWidth="0.5" fill="none"/>

          {/* Tulip 2 - pink */}
          <line x1="40" y1="48.5" x2="40" y2="42.5" stroke="#3a7a22" strokeWidth="0.8" strokeLinecap="round"/>
          <path d="M38.5,42.5 Q40,39.5 41.5,42.5 Q40,41.5 38.5,42.5 Z" fill="url(#gdn-tulip-pink)"/>

          {/* Tulip 3 - yellow */}
          <line x1="43" y1="47" x2="43" y2="41" stroke="#3a7a22" strokeWidth="0.8" strokeLinecap="round"/>
          <path d="M41.5,41 Q43,38 44.5,41 Q43,40 41.5,41 Z" fill="url(#gdn-tulip-yellow)"/>
          <path d="M43.5,44 Q44.5,43.5 45,42.5" stroke="#3a7a22" strokeWidth="0.5" fill="none"/>

          {/* Tulip 4 - purple */}
          <line x1="46" y1="46" x2="46" y2="40" stroke="#3a7a22" strokeWidth="0.8" strokeLinecap="round"/>
          <path d="M44.5,40 Q46,37 47.5,40 Q46,39 44.5,40 Z" fill="url(#gdn-tulip-purple)"/>

          {/* Tulip 5 - red */}
          <line x1="49" y1="45" x2="49" y2="39" stroke="#3a7a22" strokeWidth="0.8" strokeLinecap="round"/>
          <path d="M47.5,39 Q49,36 50.5,39 Q49,38 47.5,39 Z" fill="url(#gdn-tulip-red)"/>
        </g>

        {/* === TULIP ROW 2 (front row) === */}
        <g filter="url(#gdn-shadow)">
          {/* Tulip 6 - yellow */}
          <line x1="18" y1="57" x2="18" y2="51" stroke="#3a7a22" strokeWidth="0.8" strokeLinecap="round"/>
          <path d="M16.5,51 Q18,48 19.5,51 Q18,50 16.5,51 Z" fill="url(#gdn-tulip-yellow)"/>

          {/* Tulip 7 - pink */}
          <line x1="21" y1="56" x2="21" y2="50" stroke="#3a7a22" strokeWidth="0.8" strokeLinecap="round"/>
          <path d="M19.5,50 Q21,47 22.5,50 Q21,49 19.5,50 Z" fill="url(#gdn-tulip-pink)"/>

          {/* Tulip 8 - red */}
          <line x1="24" y1="55" x2="24" y2="49" stroke="#3a7a22" strokeWidth="0.8" strokeLinecap="round"/>
          <path d="M22.5,49 Q24,46 25.5,49 Q24,48 22.5,49 Z" fill="url(#gdn-tulip-red)"/>
          <path d="M24.5,52 Q25.5,51.5 26,50.5" stroke="#3a7a22" strokeWidth="0.5" fill="none"/>

          {/* Tulip 9 - purple */}
          <line x1="27" y1="54" x2="27" y2="48" stroke="#3a7a22" strokeWidth="0.8" strokeLinecap="round"/>
          <path d="M25.5,48 Q27,45 28.5,48 Q27,47 25.5,48 Z" fill="url(#gdn-tulip-purple)"/>
        </g>

        {/* === SUNFLOWERS === */}
        <g filter="url(#gdn-shadow)" className="g-sunflower1">
          <line x1="52" y1="48" x2="52" y2="33" stroke="#3a7a22" strokeWidth="1.2" strokeLinecap="round"/>
          {/* Leaf */}
          <path d="M52,40 Q54,39 55,40.5 Q53.5,41 52,40" fill="url(#gdn-stem)"/>
          <path d="M52,43 Q50,42 49,43.5 Q50.5,44 52,43" fill="url(#gdn-stem)"/>
          {/* Petals */}
          <ellipse cx="52" cy="30.5" rx="1" ry="2.5" fill="url(#gdn-sunflower-petal)"/>
          <ellipse cx="52" cy="35.5" rx="1" ry="2.5" fill="url(#gdn-sunflower-petal)"/>
          <ellipse cx="49.5" cy="33" rx="2.5" ry="1" fill="url(#gdn-sunflower-petal)"/>
          <ellipse cx="54.5" cy="33" rx="2.5" ry="1" fill="url(#gdn-sunflower-petal)"/>
          <ellipse cx="50.3" cy="31.3" rx="1" ry="2.2" fill="url(#gdn-sunflower-petal)" transform="rotate(-45 50.3 31.3)"/>
          <ellipse cx="53.7" cy="31.3" rx="1" ry="2.2" fill="url(#gdn-sunflower-petal)" transform="rotate(45 53.7 31.3)"/>
          <ellipse cx="50.3" cy="34.7" rx="1" ry="2.2" fill="url(#gdn-sunflower-petal)" transform="rotate(45 50.3 34.7)"/>
          <ellipse cx="53.7" cy="34.7" rx="1" ry="2.2" fill="url(#gdn-sunflower-petal)" transform="rotate(-45 53.7 34.7)"/>
          {/* Center */}
          <circle cx="52" cy="33" r="2.2" fill="url(#gdn-sunflower-center)"/>
          <circle cx="51.5" cy="32.5" r="0.4" fill="rgba(255,200,50,0.3)"/>
        </g>

        <g filter="url(#gdn-shadow)" className="g-sunflower2">
          <line x1="57" y1="47" x2="57" y2="34" stroke="#3a7a22" strokeWidth="1.1" strokeLinecap="round"/>
          <path d="M57,39 Q59,38 60,39.5 Q58.5,40 57,39" fill="url(#gdn-stem)"/>
          {/* Petals */}
          <ellipse cx="57" cy="31.5" rx="0.9" ry="2.2" fill="url(#gdn-sunflower-petal)"/>
          <ellipse cx="57" cy="36.5" rx="0.9" ry="2.2" fill="url(#gdn-sunflower-petal)"/>
          <ellipse cx="54.8" cy="34" rx="2.2" ry="0.9" fill="url(#gdn-sunflower-petal)"/>
          <ellipse cx="59.2" cy="34" rx="2.2" ry="0.9" fill="url(#gdn-sunflower-petal)"/>
          <ellipse cx="55.2" cy="32.2" rx="0.9" ry="2" fill="url(#gdn-sunflower-petal)" transform="rotate(-45 55.2 32.2)"/>
          <ellipse cx="58.8" cy="32.2" rx="0.9" ry="2" fill="url(#gdn-sunflower-petal)" transform="rotate(45 58.8 32.2)"/>
          <ellipse cx="55.2" cy="35.8" rx="0.9" ry="2" fill="url(#gdn-sunflower-petal)" transform="rotate(45 55.2 35.8)"/>
          <ellipse cx="58.8" cy="35.8" rx="0.9" ry="2" fill="url(#gdn-sunflower-petal)" transform="rotate(-45 58.8 35.8)"/>
          {/* Center */}
          <circle cx="57" cy="34" r="2" fill="url(#gdn-sunflower-center)"/>
          <circle cx="56.6" cy="33.5" r="0.35" fill="rgba(255,200,50,0.3)"/>
        </g>

        {/* === WATERING CAN === */}
        <g filter="url(#gdn-shadow)" className="g-watering-can">
          {/* Body */}
          <ellipse cx="63" cy="60" rx="3.5" ry="1.5" fill="rgba(0,0,0,0.12)"/>
          <rect x="60" y="55" width="6" height="5.5" rx="1.5" fill="url(#gdn-can-body)"/>
          {/* Top rim */}
          <ellipse cx="63" cy="55" rx="3" ry="0.8" fill="#8aadd0"/>
          {/* Spout */}
          <path d="M59.5,55.5 L56,52 L55.5,52.5 L59,56" fill="url(#gdn-can-spout)" strokeWidth="0.3" stroke="#4466aa"/>
          {/* Spout head (rose) */}
          <ellipse cx="55.5" cy="52" rx="1.2" ry="0.8" fill="#5588aa"/>
          <circle cx="55" cy="51.8" r="0.2" fill="#446688"/>
          <circle cx="55.5" cy="51.6" r="0.2" fill="#446688"/>
          <circle cx="56" cy="51.8" r="0.2" fill="#446688"/>
          {/* Handle */}
          <path d="M63,54.5 Q63,52 65,52 Q67,52 67,54.5" fill="none" stroke="#5577aa" strokeWidth="0.8" strokeLinecap="round"/>
          {/* Highlight */}
          <rect x="61" y="56" width="1" height="3" rx="0.5" fill="rgba(255,255,255,0.2)"/>
        </g>

        {/* Water drops from spout */}
        <g className="g-water-drops" opacity="0.7">
          <circle cx="55" cy="53.5" r="0.4" fill="#66bbee"/>
          <circle cx="55.5" cy="54.5" r="0.35" fill="#55aadd"/>
          <circle cx="54.8" cy="55.2" r="0.3" fill="#55aadd"/>
        </g>

        {/* === GARDENER CHARACTER === */}
        <g filter="url(#gdn-shadow)" className="g-gardener">
          {/* Shadow on ground */}
          <ellipse cx="38" cy="65" rx="4" ry="1.5" fill="rgba(0,0,0,0.15)"/>
          {/* Body (overalls) */}
          <rect x="35.5" y="58" width="5" height="6.5" rx="2" fill="url(#gdn-overalls)"/>
          {/* Arms */}
          <path d="M35.5,59.5 Q33,60 32,58.5" stroke="url(#gdn-overalls)" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          <path d="M40.5,59.5 Q43,60 44,58.5" stroke="url(#gdn-overalls)" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          {/* Hands */}
          <circle cx="32" cy="58.5" r="1" fill="url(#gdn-skin)"/>
          <circle cx="44" cy="58.5" r="1" fill="url(#gdn-skin)"/>
          {/* Legs */}
          <rect x="36" y="64" width="1.8" height="3" rx="0.7" fill="#336699"/>
          <rect x="39" y="64" width="1.8" height="3" rx="0.7" fill="#336699"/>
          {/* Boots */}
          <rect x="35.5" y="66.5" width="2.5" height="1.5" rx="0.6" fill="#5a3a1a"/>
          <rect x="38.8" y="66.5" width="2.5" height="1.5" rx="0.6" fill="#5a3a1a"/>
          {/* Head */}
          <circle cx="38" cy="55.5" r="3" fill="url(#gdn-skin)"/>
          {/* Eyes */}
          <circle cx="37" cy="55" r="0.5" fill="#2a2a2a"/>
          <circle cx="39" cy="55" r="0.5" fill="#2a2a2a"/>
          {/* Smile */}
          <path d="M37,56.8 Q38,57.5 39,56.8" stroke="#8a5530" strokeWidth="0.4" fill="none" strokeLinecap="round"/>
          {/* Straw hat */}
          <ellipse cx="38" cy="53.5" rx="4.2" ry="1.5" fill="url(#gdn-hat)"/>
          <path d="M35,53.5 Q35,51 38,50.5 Q41,51 41,53.5" fill="url(#gdn-hat)"/>
          <rect x="35" y="53" width="6" height="0.6" rx="0.2" fill="#a08040"/>
          {/* Hat band */}
          <rect x="35.5" y="52.2" width="5" height="0.8" rx="0.3" fill="#cc4444"/>
        </g>

        {/* === BUTTERFLIES === */}
        <g className="g-butterfly1" filter="url(#gdn-glow)">
          <ellipse cx="25" cy="38" rx="0.4" ry="1" fill="#333"/>
          {/* Wings */}
          <ellipse cx="23.5" cy="37.5" rx="1.8" ry="1.2" fill="url(#gdn-bfly-orange)" opacity="0.85"/>
          <ellipse cx="26.5" cy="37.5" rx="1.8" ry="1.2" fill="url(#gdn-bfly-orange)" opacity="0.85"/>
          <ellipse cx="23.8" cy="39" rx="1.2" ry="0.8" fill="#ff8800" opacity="0.7"/>
          <ellipse cx="26.2" cy="39" rx="1.2" ry="0.8" fill="#ff8800" opacity="0.7"/>
          {/* Wing spots */}
          <circle cx="23.5" cy="37.5" r="0.5" fill="rgba(0,0,0,0.2)"/>
          <circle cx="26.5" cy="37.5" r="0.5" fill="rgba(0,0,0,0.2)"/>
          {/* Antennae */}
          <path d="M25,37 Q24.2,35.5 23.8,35" stroke="#333" strokeWidth="0.2" fill="none"/>
          <path d="M25,37 Q25.8,35.5 26.2,35" stroke="#333" strokeWidth="0.2" fill="none"/>
          <circle cx="23.8" cy="35" r="0.25" fill="#333"/>
          <circle cx="26.2" cy="35" r="0.25" fill="#333"/>
        </g>

        <g className="g-butterfly2" filter="url(#gdn-glow)">
          <ellipse cx="68" cy="30" rx="0.35" ry="0.9" fill="#333"/>
          {/* Wings */}
          <ellipse cx="66.7" cy="29.5" rx="1.5" ry="1" fill="url(#gdn-bfly-blue)" opacity="0.85"/>
          <ellipse cx="69.3" cy="29.5" rx="1.5" ry="1" fill="url(#gdn-bfly-blue)" opacity="0.85"/>
          <ellipse cx="67" cy="30.8" rx="1" ry="0.7" fill="#44aaee" opacity="0.7"/>
          <ellipse cx="69" cy="30.8" rx="1" ry="0.7" fill="#44aaee" opacity="0.7"/>
          {/* Wing spots */}
          <circle cx="66.7" cy="29.5" r="0.4" fill="rgba(255,255,255,0.3)"/>
          <circle cx="69.3" cy="29.5" r="0.4" fill="rgba(255,255,255,0.3)"/>
          {/* Antennae */}
          <path d="M68,29 Q67.3,27.5 67,27.2" stroke="#333" strokeWidth="0.2" fill="none"/>
          <path d="M68,29 Q68.7,27.5 69,27.2" stroke="#333" strokeWidth="0.2" fill="none"/>
          <circle cx="67" cy="27.2" r="0.2" fill="#333"/>
          <circle cx="69" cy="27.2" r="0.2" fill="#333"/>
        </g>

        {/* Small extra flowers/grass details */}
        <g opacity="0.6">
          <line x1="75" y1="52" x2="75" y2="49" stroke="#4a8830" strokeWidth="0.5" strokeLinecap="round"/>
          <circle cx="75" cy="48.5" r="0.8" fill="#ff6699"/>
          <line x1="77" y1="51" x2="77" y2="48.5" stroke="#4a8830" strokeWidth="0.5" strokeLinecap="round"/>
          <circle cx="77" cy="48" r="0.7" fill="#ffcc44"/>
          <line x1="79" y1="52" x2="79" y2="49.5" stroke="#4a8830" strokeWidth="0.5" strokeLinecap="round"/>
          <circle cx="79" cy="49" r="0.7" fill="#cc66ff"/>
        </g>

        {/* Grass tufts */}
        <g opacity="0.5">
          <path d="M10,58 Q10.5,56 11,58" stroke="#5ab038" strokeWidth="0.4" fill="none"/>
          <path d="M11,57.5 Q11.5,55.5 12,57.5" stroke="#4a9828" strokeWidth="0.4" fill="none"/>
          <path d="M80,56 Q80.5,54 81,56" stroke="#5ab038" strokeWidth="0.4" fill="none"/>
          <path d="M46,66 Q46.5,64 47,66" stroke="#5ab038" strokeWidth="0.4" fill="none"/>
          <path d="M50,64 Q50.5,62 51,64" stroke="#4a9828" strokeWidth="0.4" fill="none"/>
        </g>
      </svg>
    </div>
  )
}
