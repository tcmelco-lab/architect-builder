/**
 * BalloonScene - A balloon seller with a cluster of colorful balloons,
 * a child reaching up for one, and some balloons drifting away.
 *
 * Animatable CSS classes:
 *   .bln-balloon-float1 through .bln-balloon-float3 — drifting balloons (translate/rotate)
 *   .bln-seller-sway — subtle seller body sway
 *   .bln-child-reach — child's reaching arm animation
 *   .bln-cluster-bob — the main balloon cluster bobbing
 *   .bln-string-wave — string wave animation
 */
export default function BalloonScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="hh-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="bln-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="bln-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="bln-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="bln-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="bln-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="bln-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Balloon gradients */}
          <radialGradient id="bln-red" cx="0.35" cy="0.3" r="0.65">
            <stop offset="0%" stopColor="#ff6b6b"/>
            <stop offset="60%" stopColor="#ee4444"/>
            <stop offset="100%" stopColor="#cc2222"/>
          </radialGradient>
          <radialGradient id="bln-blue" cx="0.35" cy="0.3" r="0.65">
            <stop offset="0%" stopColor="#74b9ff"/>
            <stop offset="60%" stopColor="#4488ee"/>
            <stop offset="100%" stopColor="#2266cc"/>
          </radialGradient>
          <radialGradient id="bln-yellow" cx="0.35" cy="0.3" r="0.65">
            <stop offset="0%" stopColor="#ffeaa7"/>
            <stop offset="60%" stopColor="#fdcb6e"/>
            <stop offset="100%" stopColor="#e0a820"/>
          </radialGradient>
          <radialGradient id="bln-green" cx="0.35" cy="0.3" r="0.65">
            <stop offset="0%" stopColor="#55efc4"/>
            <stop offset="60%" stopColor="#00b894"/>
            <stop offset="100%" stopColor="#008866"/>
          </radialGradient>
          <radialGradient id="bln-purple" cx="0.35" cy="0.3" r="0.65">
            <stop offset="0%" stopColor="#d6a0ff"/>
            <stop offset="60%" stopColor="#a855f7"/>
            <stop offset="100%" stopColor="#7c3aed"/>
          </radialGradient>
          <radialGradient id="bln-orange" cx="0.35" cy="0.3" r="0.65">
            <stop offset="0%" stopColor="#ffbe76"/>
            <stop offset="60%" stopColor="#f0932b"/>
            <stop offset="100%" stopColor="#cc7000"/>
          </radialGradient>
          <radialGradient id="bln-pink" cx="0.35" cy="0.3" r="0.65">
            <stop offset="0%" stopColor="#ffccee"/>
            <stop offset="60%" stopColor="#fd79a8"/>
            <stop offset="100%" stopColor="#e04888"/>
          </radialGradient>
          <radialGradient id="bln-teal" cx="0.35" cy="0.3" r="0.65">
            <stop offset="0%" stopColor="#81ecec"/>
            <stop offset="60%" stopColor="#00cec9"/>
            <stop offset="100%" stopColor="#009999"/>
          </radialGradient>

          {/* Seller body gradient */}
          <linearGradient id="bln-seller-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#636e72"/>
            <stop offset="100%" stopColor="#2d3436"/>
          </linearGradient>
          <linearGradient id="bln-seller-hat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d63031"/>
            <stop offset="100%" stopColor="#a02020"/>
          </linearGradient>
          <radialGradient id="bln-skin" cx="0.4" cy="0.35" r="0.6">
            <stop offset="0%" stopColor="#ffeaa7"/>
            <stop offset="100%" stopColor="#e8c880"/>
          </radialGradient>

          {/* Child gradient */}
          <linearGradient id="bln-child-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0984e3"/>
            <stop offset="100%" stopColor="#0652a0"/>
          </linearGradient>
          <radialGradient id="bln-child-skin" cx="0.4" cy="0.35" r="0.6">
            <stop offset="0%" stopColor="#fcd9b0"/>
            <stop offset="100%" stopColor="#e8b880"/>
          </radialGradient>

          {/* Cart/stand gradient */}
          <linearGradient id="bln-cart-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dfe6e9"/>
            <stop offset="100%" stopColor="#b2bec3"/>
          </linearGradient>
          <linearGradient id="bln-cart-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b2bec3"/>
            <stop offset="100%" stopColor="#8a9aa0"/>
          </linearGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#bln-grass-top)" filter="url(#bln-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#bln-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#bln-grass-right)"/>

        {/* Small cart/stand for seller */}
        <g filter="url(#bln-shadow)">
          {/* Cart top face */}
          <polygon points="30,60 40,56 50,60 40,64" fill="url(#bln-cart-top)"/>
          {/* Cart front face */}
          <polygon points="30,60 40,64 40,67 30,63" fill="url(#bln-cart-front)"/>
          {/* Cart right face */}
          <polygon points="50,60 40,64 40,67 50,63" fill="#8a9498"/>
          {/* Wheel left */}
          <ellipse cx="33" cy="63.5" rx="1.8" ry="1.8" fill="#555" stroke="#333" strokeWidth="0.4"/>
          <ellipse cx="33" cy="63.5" rx="0.5" ry="0.5" fill="#888"/>
          {/* Wheel right */}
          <ellipse cx="47" cy="63.5" rx="1.8" ry="1.8" fill="#555" stroke="#333" strokeWidth="0.4"/>
          <ellipse cx="47" cy="63.5" rx="0.5" ry="0.5" fill="#888"/>
        </g>

        {/* Balloon Seller Character */}
        <g className="bln-seller-sway" filter="url(#bln-shadow)">
          {/* Shadow on ground */}
          <ellipse cx="40" cy="62" rx="4" ry="1.5" fill="rgba(0,0,0,0.15)"/>
          {/* Legs */}
          <rect x="38" y="57" width="1.5" height="5" rx="0.7" fill="#2d3436"/>
          <rect x="41" y="57" width="1.5" height="5" rx="0.7" fill="#2d3436"/>
          {/* Shoes */}
          <ellipse cx="38.8" cy="62" rx="1.2" ry="0.6" fill="#1a1a1a"/>
          <ellipse cx="41.8" cy="62" rx="1.2" ry="0.6" fill="#1a1a1a"/>
          {/* Body */}
          <rect x="37" y="49" width="7" height="9" rx="3" fill="url(#bln-seller-body)"/>
          {/* Arm left (holding strings) */}
          <path d="M37.5,51 Q35,49 34,46" stroke="#636e72" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          {/* Hand left */}
          <circle cx="34" cy="46" r="1" fill="url(#bln-skin)"/>
          {/* Arm right (waving) */}
          <path d="M43.5,51 Q46,53 47,55" stroke="#636e72" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          {/* Hand right */}
          <circle cx="47" cy="55" r="1" fill="url(#bln-skin)"/>
          {/* Head */}
          <circle cx="40.5" cy="46" r="3.5" fill="url(#bln-skin)"/>
          {/* Eyes */}
          <circle cx="39.3" cy="45.5" r="0.5" fill="#2d3436"/>
          <circle cx="41.7" cy="45.5" r="0.5" fill="#2d3436"/>
          {/* Smile */}
          <path d="M39.2,47.2 Q40.5,48.2 41.8,47.2" stroke="#6d4c41" strokeWidth="0.4" fill="none" strokeLinecap="round"/>
          {/* Hat */}
          <ellipse cx="40.5" cy="43.5" rx="3.8" ry="1" fill="url(#bln-seller-hat)"/>
          <path d="M38,43.5 Q38,40 40.5,39.5 Q43,40 43,43.5" fill="url(#bln-seller-hat)"/>
          {/* Hat band */}
          <rect x="38" y="42.5" width="5" height="0.8" rx="0.3" fill="#ffd700"/>
        </g>

        {/* Main balloon cluster (held by seller) */}
        <g className="bln-cluster-bob">
          {/* Strings from hand to balloons */}
          <g className="bln-string-wave" opacity="0.7">
            <path d="M34,46 Q33,38 30,30" stroke="#666" strokeWidth="0.25" fill="none"/>
            <path d="M34,46 Q34,36 32,28" stroke="#666" strokeWidth="0.25" fill="none"/>
            <path d="M34,46 Q35,35 34,26" stroke="#666" strokeWidth="0.25" fill="none"/>
            <path d="M34,46 Q36,37 36,27" stroke="#666" strokeWidth="0.25" fill="none"/>
            <path d="M34,46 Q33,36 28,32" stroke="#666" strokeWidth="0.25" fill="none"/>
            <path d="M34,46 Q35,34 38,25" stroke="#666" strokeWidth="0.25" fill="none"/>
            <path d="M34,46 Q32,37 30,26" stroke="#666" strokeWidth="0.25" fill="none"/>
            <path d="M34,46 Q36,36 40,28" stroke="#666" strokeWidth="0.25" fill="none"/>
            <path d="M34,46 Q33,34 26,28" stroke="#666" strokeWidth="0.25" fill="none"/>
            <path d="M34,46 Q34,32 33,22" stroke="#666" strokeWidth="0.25" fill="none"/>
          </g>

          {/* Balloon cluster - 10 balloons at varying heights */}
          {/* Back row (partially hidden) */}
          <ellipse cx="28" cy="29" rx="2.8" ry="3.3" fill="url(#bln-teal)" opacity="0.85"/>
          <ellipse cx="33" cy="27" rx="2.8" ry="3.3" fill="url(#bln-green)" opacity="0.85"/>
          <ellipse cx="38" cy="28" rx="2.6" ry="3.1" fill="url(#bln-orange)" opacity="0.85"/>

          {/* Middle row */}
          <ellipse cx="26" cy="26" rx="2.8" ry="3.4" fill="url(#bln-purple)" filter="url(#bln-glow)"/>
          <ellipse cx="30" cy="24" rx="3" ry="3.5" fill="url(#bln-red)"/>
          <ellipse cx="35" cy="23" rx="2.9" ry="3.4" fill="url(#bln-blue)"/>
          <ellipse cx="40" cy="25" rx="2.7" ry="3.2" fill="url(#bln-pink)"/>

          {/* Front row */}
          <ellipse cx="28" cy="21" rx="2.8" ry="3.3" fill="url(#bln-yellow)" filter="url(#bln-glow)"/>
          <ellipse cx="33" cy="19" rx="3" ry="3.5" fill="url(#bln-red)"/>
          <ellipse cx="37" cy="20" rx="2.7" ry="3.2" fill="url(#bln-blue)"/>

          {/* Balloon highlights (shine spots) */}
          <ellipse cx="27" cy="19.5" rx="0.8" ry="1.2" fill="rgba(255,255,255,0.4)"/>
          <ellipse cx="32" cy="17.5" rx="0.9" ry="1.3" fill="rgba(255,255,255,0.4)"/>
          <ellipse cx="36" cy="18.5" rx="0.7" ry="1.1" fill="rgba(255,255,255,0.4)"/>
          <ellipse cx="29" cy="22.5" rx="0.8" ry="1.1" fill="rgba(255,255,255,0.35)"/>
          <ellipse cx="34.5" cy="21.5" rx="0.7" ry="1" fill="rgba(255,255,255,0.35)"/>
          <ellipse cx="25" cy="24.5" rx="0.7" ry="1" fill="rgba(255,255,255,0.3)"/>
          <ellipse cx="39.5" cy="23.5" rx="0.6" ry="0.9" fill="rgba(255,255,255,0.3)"/>

          {/* Balloon tie knots */}
          <circle cx="30" cy="27.5" r="0.4" fill="#aa2222"/>
          <circle cx="35" cy="26.5" r="0.4" fill="#1155aa"/>
          <circle cx="28" cy="24.5" r="0.4" fill="#cc9900"/>
          <circle cx="33" cy="22.5" r="0.4" fill="#cc2222"/>
          <circle cx="37" cy="23.5" r="0.4" fill="#2255bb"/>
        </g>

        {/* Child character reaching up */}
        <g filter="url(#bln-shadow)">
          {/* Shadow on ground */}
          <ellipse cx="56" cy="60" rx="3" ry="1.2" fill="rgba(0,0,0,0.12)"/>
          {/* Legs */}
          <rect x="54.5" y="57" width="1.3" height="4" rx="0.6" fill="#e17055"/>
          <rect x="57" y="57" width="1.3" height="4" rx="0.6" fill="#e17055"/>
          {/* Shoes */}
          <ellipse cx="55.2" cy="61" rx="1" ry="0.5" fill="#d63031"/>
          <ellipse cx="57.7" cy="61" rx="1" ry="0.5" fill="#d63031"/>
          {/* Body */}
          <rect x="53.5" y="51" width="6" height="7" rx="2.5" fill="url(#bln-child-body)"/>
          {/* Arm left (reaching up!) */}
          <path d="M54,52 Q52,48 53,44" stroke="#0984e3" strokeWidth="1.5" strokeLinecap="round" fill="none" className="bln-child-reach"/>
          {/* Hand reaching */}
          <circle cx="53" cy="44" r="0.8" fill="url(#bln-child-skin)"/>
          {/* Arm right (at side) */}
          <path d="M59,53 Q60.5,55 60,57" stroke="#0984e3" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          {/* Hand right */}
          <circle cx="60" cy="57" r="0.8" fill="url(#bln-child-skin)"/>
          {/* Head */}
          <circle cx="56.5" cy="48.5" r="3" fill="url(#bln-child-skin)"/>
          {/* Hair */}
          <path d="M53.8,47.5 Q54,45 56.5,44.5 Q59,45 59.2,47.5" fill="#5a3825" stroke="none"/>
          {/* Eyes (looking up) */}
          <circle cx="55.5" cy="48" r="0.5" fill="#2d3436"/>
          <circle cx="57.5" cy="48" r="0.5" fill="#2d3436"/>
          {/* Open mouth (excited) */}
          <ellipse cx="56.5" cy="50" rx="0.8" ry="0.6" fill="#c0392b"/>
        </g>

        {/* Drifting balloon 1 - escaped, floating away top-right */}
        <g className="bln-balloon-float1">
          <path d="M70,18 Q70.5,22 70.2,24" stroke="#888" strokeWidth="0.2" fill="none"/>
          <ellipse cx="70" cy="15" rx="2.5" ry="3" fill="url(#bln-orange)"/>
          <ellipse cx="69.2" cy="13.8" rx="0.6" ry="0.9" fill="rgba(255,255,255,0.4)"/>
          <circle cx="70" cy="18" r="0.3" fill="#aa6600"/>
        </g>

        {/* Drifting balloon 2 - floating away top-left */}
        <g className="bln-balloon-float2">
          <path d="M15,12 Q15.3,16 15.1,18" stroke="#888" strokeWidth="0.2" fill="none"/>
          <ellipse cx="15" cy="9" rx="2.3" ry="2.8" fill="url(#bln-green)"/>
          <ellipse cx="14.3" cy="7.8" rx="0.5" ry="0.8" fill="rgba(255,255,255,0.4)"/>
          <circle cx="15" cy="12" r="0.3" fill="#006644"/>
        </g>

        {/* Drifting balloon 3 - just above child (the one they want) */}
        <g className="bln-balloon-float3">
          <path d="M55,38 Q55.2,40 55,42" stroke="#888" strokeWidth="0.2" fill="none"/>
          <ellipse cx="55" cy="35" rx="2.6" ry="3.2" fill="url(#bln-yellow)" filter="url(#bln-glow)"/>
          <ellipse cx="54.2" cy="33.5" rx="0.7" ry="1" fill="rgba(255,255,255,0.45)"/>
          <circle cx="55" cy="38" r="0.35" fill="#b08800"/>
        </g>

        {/* Small decorative details on the ground */}
        {/* Flower near left */}
        <g>
          <circle cx="18" cy="59" r="0.6" fill="#fdcb6e"/>
          <circle cx="17.3" cy="59" r="0.4" fill="#fd79a8"/>
          <circle cx="18.7" cy="59" r="0.4" fill="#fd79a8"/>
          <circle cx="18" cy="58.4" r="0.4" fill="#fd79a8"/>
          <circle cx="18" cy="59.6" r="0.4" fill="#fd79a8"/>
        </g>
        {/* Flower near right */}
        <g>
          <circle cx="68" cy="56" r="0.5" fill="#ffeaa7"/>
          <circle cx="67.4" cy="56" r="0.35" fill="#e17055"/>
          <circle cx="68.6" cy="56" r="0.35" fill="#e17055"/>
          <circle cx="68" cy="55.5" r="0.35" fill="#e17055"/>
          <circle cx="68" cy="56.5" r="0.35" fill="#e17055"/>
        </g>

        {/* Another bystander far back - small figure watching */}
        <g opacity="0.7" filter="url(#bln-soft)">
          <ellipse cx="72" cy="50" rx="1.5" ry="0.6" fill="rgba(0,0,0,0.1)"/>
          <rect x="71" y="46" width="2" height="4" rx="1" fill="#6c5ce7"/>
          <circle cx="72" cy="44.5" r="1.5" fill="#fcd9b0"/>
          <circle cx="71.6" cy="44.2" r="0.25" fill="#333"/>
          <circle cx="72.4" cy="44.2" r="0.25" fill="#333"/>
        </g>
      </svg>
    </div>
  );
}
