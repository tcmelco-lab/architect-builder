/**
 * CottonCandyScene - Isometric 3D claymation-style cotton candy cart
 *
 * Animated CSS classes:
 *   .cc-drum-spin      - spinning drum rotation
 *   .cc-candy-wobble   - cotton candy sticks gentle sway
 *   .cc-awning-flutter - awning subtle movement
 *   .cc-customer-bounce - customers slight bounce
 *   .cc-steam          - warm sugar steam rising
 */
export default function CottonCandyScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="cc-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="cc-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="cc-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="cc-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="cc-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="cc-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="cc-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Cart body gradients */}
          <linearGradient id="cc-cart-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5f5f5"/>
            <stop offset="50%" stopColor="#e8e8e8"/>
            <stop offset="100%" stopColor="#d0d0d0"/>
          </linearGradient>
          <linearGradient id="cc-cart-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d8d8d8"/>
            <stop offset="100%" stopColor="#b8b8b8"/>
          </linearGradient>
          <linearGradient id="cc-cart-top" x1="0" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#eeeeee"/>
          </linearGradient>

          {/* Drum gradients */}
          <linearGradient id="cc-drum-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#c0c0c0"/>
            <stop offset="30%" stopColor="#e8e8e8"/>
            <stop offset="70%" stopColor="#d0d0d0"/>
            <stop offset="100%" stopColor="#a8a8a8"/>
          </linearGradient>
          <radialGradient id="cc-drum-top" cx="0.4" cy="0.4">
            <stop offset="0%" stopColor="#f0f0f0"/>
            <stop offset="60%" stopColor="#dcdcdc"/>
            <stop offset="100%" stopColor="#b8b8b8"/>
          </radialGradient>

          {/* Cotton candy gradients */}
          <radialGradient id="cc-candy-pink" cx="0.35" cy="0.3">
            <stop offset="0%" stopColor="#ffb8e0"/>
            <stop offset="40%" stopColor="#ff8dc8"/>
            <stop offset="100%" stopColor="#e860a8"/>
          </radialGradient>
          <radialGradient id="cc-candy-blue" cx="0.35" cy="0.3">
            <stop offset="0%" stopColor="#b8e0ff"/>
            <stop offset="40%" stopColor="#80c8ff"/>
            <stop offset="100%" stopColor="#4898e0"/>
          </radialGradient>
          <radialGradient id="cc-candy-purple" cx="0.35" cy="0.3">
            <stop offset="0%" stopColor="#e0b8ff"/>
            <stop offset="40%" stopColor="#c080e8"/>
            <stop offset="100%" stopColor="#9050c0"/>
          </radialGradient>

          {/* Awning stripes */}
          <linearGradient id="cc-awning-stripe" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff4060"/>
            <stop offset="48%" stopColor="#ff4060"/>
            <stop offset="50%" stopColor="#ffffff"/>
            <stop offset="98%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#ff4060"/>
          </linearGradient>
          <linearGradient id="cc-awning-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cc3050"/>
            <stop offset="48%" stopColor="#cc3050"/>
            <stop offset="50%" stopColor="#cccccc"/>
            <stop offset="98%" stopColor="#cccccc"/>
            <stop offset="100%" stopColor="#cc3050"/>
          </linearGradient>

          {/* Vendor/character gradients */}
          <linearGradient id="cc-apron" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#e0e0e0"/>
          </linearGradient>
          <linearGradient id="cc-shirt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff6080"/>
            <stop offset="100%" stopColor="#d84060"/>
          </linearGradient>
          <radialGradient id="cc-skin" cx="0.4" cy="0.35">
            <stop offset="0%" stopColor="#ffd8b0"/>
            <stop offset="100%" stopColor="#e8b888"/>
          </radialGradient>
          <radialGradient id="cc-skin2" cx="0.4" cy="0.35">
            <stop offset="0%" stopColor="#c89870"/>
            <stop offset="100%" stopColor="#a87850"/>
          </radialGradient>

          {/* Sign gradient */}
          <linearGradient id="cc-sign-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffe0f0"/>
            <stop offset="100%" stopColor="#ffb0d0"/>
          </linearGradient>

          {/* Wheel gradient */}
          <radialGradient id="cc-wheel" cx="0.4" cy="0.4">
            <stop offset="0%" stopColor="#888"/>
            <stop offset="50%" stopColor="#666"/>
            <stop offset="80%" stopColor="#444"/>
            <stop offset="100%" stopColor="#333"/>
          </radialGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#cc-grass-top)" filter="url(#cc-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#cc-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#cc-grass-right)"/>

        {/* === CART === */}
        {/* Cart wheels */}
        <g filter="url(#cc-shadow)">
          <ellipse cx="32" cy="63" rx="3" ry="1.8" fill="url(#cc-wheel)"/>
          <ellipse cx="32" cy="63" rx="1.5" ry="0.9" fill="#aaa"/>
          <ellipse cx="32" cy="63" rx="0.5" ry="0.3" fill="#555"/>
          <ellipse cx="52" cy="59" rx="3" ry="1.8" fill="url(#cc-wheel)"/>
          <ellipse cx="52" cy="59" rx="1.5" ry="0.9" fill="#aaa"/>
          <ellipse cx="52" cy="59" rx="0.5" ry="0.3" fill="#555"/>
        </g>

        {/* Cart body - isometric box */}
        {/* Top face */}
        <polygon points="28,48 48,40 62,47 42,55" fill="url(#cc-cart-top)" filter="url(#cc-shadow)"/>
        {/* Front face */}
        <polygon points="28,48 42,55 42,61 28,54" fill="url(#cc-cart-front)"/>
        {/* Right face */}
        <polygon points="42,55 62,47 62,53 42,61" fill="url(#cc-cart-side)"/>
        {/* Cart trim lines */}
        <line x1="28" y1="48" x2="42" y2="55" stroke="#c0c0c0" strokeWidth="0.3"/>
        <line x1="42" y1="55" x2="62" y2="47" stroke="#b0b0b0" strokeWidth="0.3"/>

        {/* Cart handle */}
        <path d="M28,51 L22,54 L22,48 L28,45" stroke="#888" strokeWidth="1.2" strokeLinecap="round" fill="none" filter="url(#cc-shadow)"/>

        {/* === SPINNING DRUM on cart === */}
        <g className="cc-drum-spin" filter="url(#cc-shadow)">
          {/* Drum body (cylinder) */}
          <ellipse cx="45" cy="46" rx="8" ry="3" fill="url(#cc-drum-top)"/>
          <rect x="37" y="38" width="16" height="8" fill="url(#cc-drum-body)"/>
          <ellipse cx="45" cy="38" rx="8" ry="3" fill="url(#cc-drum-top)"/>
          {/* Drum rim highlights */}
          <ellipse cx="45" cy="38" rx="8" ry="3" fill="none" stroke="#ddd" strokeWidth="0.4"/>
          <ellipse cx="45" cy="46" rx="8" ry="3" fill="none" stroke="#999" strokeWidth="0.4"/>
          {/* Inner drum detail */}
          <ellipse cx="45" cy="38" rx="6" ry="2.2" fill="none" stroke="#ccc" strokeWidth="0.3"/>
          {/* Sugar wisps inside */}
          <path d="M41,39 Q43,37 45,39 Q47,37 49,39" stroke="#ffb0d0" strokeWidth="0.5" fill="none" opacity="0.6"/>
          <path d="M40,40 Q43,38 46,40 Q48,38 50,40" stroke="#ffb0d0" strokeWidth="0.4" fill="none" opacity="0.4"/>
        </g>

        {/* Steam rising from drum */}
        <g className="cc-steam" filter="url(#cc-soft)">
          <circle cx="43" cy="33" r="0.8" fill="rgba(255,200,220,0.3)"/>
          <circle cx="46" cy="31" r="0.6" fill="rgba(255,200,220,0.2)"/>
          <circle cx="44" cy="29" r="0.5" fill="rgba(255,200,220,0.15)"/>
        </g>

        {/* === AWNING (striped canopy) === */}
        <g className="cc-awning-flutter">
          {/* Awning poles */}
          <line x1="30" y1="28" x2="30" y2="48" stroke="#aaa" strokeWidth="0.8"/>
          <line x1="60" y1="28" x2="60" y2="42" stroke="#aaa" strokeWidth="0.8"/>
          <line x1="48" y1="24" x2="48" y2="38" stroke="#aaa" strokeWidth="0.8"/>
          {/* Awning top face */}
          <polygon points="26,24 48,16 64,24 42,32" fill="url(#cc-awning-stripe)" opacity="0.95"/>
          {/* Awning front drape */}
          <polygon points="26,24 42,32 42,34 26,26" fill="url(#cc-awning-side)"/>
          {/* Awning right drape */}
          <polygon points="42,32 64,24 64,26 42,34" fill="url(#cc-awning-side)" opacity="0.8"/>
          {/* Scalloped edge on front */}
          <path d="M26,26 Q28,27.5 30,26 Q32,27.5 34,26 Q36,27.5 38,26 Q40,27.5 42,26" fill="#ff4060" opacity="0.7"/>
        </g>

        {/* === COTTON CANDY SIGN === */}
        <g filter="url(#cc-shadow)">
          <rect x="30" y="17" width="20" height="6" rx="1.5" fill="url(#cc-sign-bg)" stroke="#e060a0" strokeWidth="0.4"/>
          <text x="40" y="21.5" textAnchor="middle" fontSize="2.8" fontWeight="bold" fill="#cc2060" fontFamily="Arial, sans-serif">Cotton Candy</text>
        </g>

        {/* === COTTON CANDY STICKS displayed on cart === */}
        {/* Pink cotton candy stick 1 */}
        <g className="cc-candy-wobble" filter="url(#cc-shadow)">
          <line x1="34" y1="48" x2="34" y2="34" stroke="#ddd" strokeWidth="0.6" strokeLinecap="round"/>
          <ellipse cx="34" cy="32" rx="3.2" ry="4" fill="url(#cc-candy-pink)"/>
          <ellipse cx="33.5" cy="31" rx="1.5" ry="1.8" fill="rgba(255,255,255,0.2)"/>
        </g>
        {/* Blue cotton candy stick 2 */}
        <g className="cc-candy-wobble" filter="url(#cc-shadow)">
          <line x1="56" y1="43" x2="56" y2="29" stroke="#ddd" strokeWidth="0.6" strokeLinecap="round"/>
          <ellipse cx="56" cy="27" rx="3" ry="3.8" fill="url(#cc-candy-blue)"/>
          <ellipse cx="55.5" cy="26" rx="1.3" ry="1.6" fill="rgba(255,255,255,0.2)"/>
        </g>
        {/* Purple cotton candy stick 3 */}
        <g className="cc-candy-wobble" filter="url(#cc-shadow)">
          <line x1="44" y1="47" x2="44" y2="33" stroke="#ddd" strokeWidth="0.6" strokeLinecap="round"/>
          <ellipse cx="44" cy="31" rx="2.8" ry="3.5" fill="url(#cc-candy-purple)"/>
          <ellipse cx="43.5" cy="30" rx="1.2" ry="1.5" fill="rgba(255,255,255,0.2)"/>
        </g>

        {/* === VENDOR (behind cart, left side) === */}
        <g filter="url(#cc-shadow)">
          {/* Vendor body */}
          <rect x="18" y="46" width="6" height="8" rx="2" fill="url(#cc-shirt)"/>
          {/* Apron */}
          <rect x="19" y="48" width="4" height="6" rx="1" fill="url(#cc-apron)"/>
          {/* Head */}
          <circle cx="21" cy="43.5" r="3" fill="url(#cc-skin)"/>
          {/* Hair */}
          <path d="M18.5,42.5 Q21,39.5 23.5,42.5" fill="#5a3020"/>
          {/* Hat (paper hat/visor) */}
          <path d="M18,42 Q21,40 24,42" fill="#ff4060" stroke="#cc3050" strokeWidth="0.3"/>
          <rect x="18" y="42" width="6" height="0.8" rx="0.3" fill="#ff6080"/>
          {/* Eyes */}
          <circle cx="20" cy="43.5" r="0.5" fill="#333"/>
          <circle cx="22" cy="43.5" r="0.5" fill="#333"/>
          {/* Smile */}
          <path d="M20,45 Q21,46 22,45" stroke="#a06040" strokeWidth="0.4" fill="none"/>
          {/* Arms */}
          <path d="M18,47 L15,50" stroke="url(#cc-shirt)" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M24,47 L27,44" stroke="url(#cc-shirt)" strokeWidth="1.5" strokeLinecap="round"/>
          {/* Hands */}
          <circle cx="15" cy="50.2" r="1" fill="url(#cc-skin)"/>
          <circle cx="27" cy="44" r="1" fill="url(#cc-skin)"/>
          {/* Legs */}
          <rect x="19" y="54" width="2" height="5" rx="0.8" fill="#3a5080"/>
          <rect x="21.5" y="54" width="2" height="5" rx="0.8" fill="#3a5080"/>
          {/* Shoes */}
          <ellipse cx="20" cy="59.5" rx="1.3" ry="0.7" fill="#333"/>
          <ellipse cx="22.5" cy="59.5" rx="1.3" ry="0.7" fill="#333"/>
        </g>

        {/* Vendor is holding a cotton candy being made (on a stick near drum) */}
        <g filter="url(#cc-glow)">
          <line x1="27" y1="44" x2="27" y2="36" stroke="#eee" strokeWidth="0.5"/>
          <ellipse cx="27" cy="35" rx="2" ry="2.5" fill="url(#cc-candy-pink)" opacity="0.7"/>
        </g>

        {/* === CUSTOMER 1 (child, right side) === */}
        <g className="cc-customer-bounce" filter="url(#cc-shadow)">
          {/* Body */}
          <rect x="66" y="50" width="5" height="6" rx="2" fill="#4090e0"/>
          {/* Head */}
          <circle cx="68.5" cy="47.5" r="2.5" fill="url(#cc-skin2)"/>
          {/* Hair */}
          <path d="M66.5,46.5 Q68.5,44.5 70.5,46.5" fill="#2a1a10"/>
          {/* Eyes */}
          <circle cx="67.8" cy="47.5" r="0.4" fill="#222"/>
          <circle cx="69.2" cy="47.5" r="0.4" fill="#222"/>
          {/* Open mouth (excited) */}
          <ellipse cx="68.5" cy="49" rx="0.7" ry="0.5" fill="#882020"/>
          {/* Arm reaching up holding cotton candy */}
          <path d="M71,51 L73,46" stroke="#4090e0" strokeWidth="1.3" strokeLinecap="round"/>
          <circle cx="73" cy="45.8" r="0.8" fill="url(#cc-skin2)"/>
          {/* Cotton candy in hand */}
          <line x1="73" y1="45.8" x2="73" y2="38" stroke="#eee" strokeWidth="0.5"/>
          <ellipse cx="73" cy="36" rx="2.8" ry="3.5" fill="url(#cc-candy-blue)"/>
          <ellipse cx="72.5" cy="35" rx="1.2" ry="1.4" fill="rgba(255,255,255,0.25)"/>
          {/* Other arm */}
          <path d="M66,51 L64.5,53" stroke="#4090e0" strokeWidth="1.3" strokeLinecap="round"/>
          {/* Legs */}
          <rect x="67" y="56" width="1.5" height="4" rx="0.6" fill="#555"/>
          <rect x="69" y="56" width="1.5" height="4" rx="0.6" fill="#555"/>
          {/* Shoes */}
          <ellipse cx="67.8" cy="60.3" rx="1" ry="0.5" fill="#e04040"/>
          <ellipse cx="69.8" cy="60.3" rx="1" ry="0.5" fill="#e04040"/>
        </g>

        {/* === CUSTOMER 2 (adult, behind/left of cart) === */}
        <g className="cc-customer-bounce" filter="url(#cc-shadow)">
          {/* Body */}
          <rect x="10" y="55" width="5" height="7" rx="2" fill="#f0a030"/>
          {/* Head */}
          <circle cx="12.5" cy="52.5" r="2.5" fill="url(#cc-skin)"/>
          {/* Hair (long) */}
          <path d="M10.5,51.5 Q12.5,49 14.5,51.5 L14.5,54 Q12.5,53 10.5,54 Z" fill="#6a3020"/>
          {/* Eyes */}
          <circle cx="11.8" cy="52.5" r="0.4" fill="#333"/>
          <circle cx="13.2" cy="52.5" r="0.4" fill="#333"/>
          {/* Smile */}
          <path d="M11.8,53.8 Q12.5,54.5 13.2,53.8" stroke="#a06040" strokeWidth="0.3" fill="none"/>
          {/* Arms */}
          <path d="M10,56 L8,54" stroke="#f0a030" strokeWidth="1.3" strokeLinecap="round"/>
          <path d="M15,56 L16.5,54" stroke="#f0a030" strokeWidth="1.3" strokeLinecap="round"/>
          {/* Hands */}
          <circle cx="8" cy="53.8" r="0.8" fill="url(#cc-skin)"/>
          <circle cx="16.5" cy="53.8" r="0.8" fill="url(#cc-skin)"/>
          {/* Legs */}
          <rect x="11" y="62" width="1.5" height="4" rx="0.6" fill="#3050a0"/>
          <rect x="13" y="62" width="1.5" height="4" rx="0.6" fill="#3050a0"/>
          {/* Shoes */}
          <ellipse cx="11.8" cy="66.3" rx="1" ry="0.5" fill="#444"/>
          <ellipse cx="13.8" cy="66.3" rx="1" ry="0.5" fill="#444"/>
        </g>

        {/* === SMALL DETAILS === */}
        {/* Scattered sugar sparkles near drum */}
        <circle cx="40" cy="36" r="0.4" fill="#fff" opacity="0.7" className="cc-steam"/>
        <circle cx="48" cy="35" r="0.3" fill="#ffddee" opacity="0.6" className="cc-steam"/>
        <circle cx="43" cy="34" r="0.35" fill="#fff" opacity="0.5" className="cc-steam"/>

        {/* Money jar on cart */}
        <g>
          <rect x="57" y="44" width="3" height="4" rx="0.5" fill="#c0e8c0" stroke="#60a060" strokeWidth="0.3"/>
          <rect x="57.5" y="43.5" width="2" height="0.8" rx="0.3" fill="#80b080"/>
          <text x="58.5" y="47" textAnchor="middle" fontSize="1.8" fill="#307030" fontFamily="Arial">$</text>
        </g>

        {/* Small decorative bunting between poles */}
        <g>
          <path d="M30,28 L32,30 L34,28 L36,30 L38,28 L40,30 L42,28 L44,30 L46,28 L48,30" stroke="#ff80a0" strokeWidth="0.4" fill="none"/>
          <polygon points="32,30 33,32 34,30" fill="#ff6080" opacity="0.7"/>
          <polygon points="36,30 37,32 38,30" fill="#80c0ff" opacity="0.7"/>
          <polygon points="40,30 41,32 42,30" fill="#ff6080" opacity="0.7"/>
          <polygon points="44,30 45,32 46,30" fill="#80c0ff" opacity="0.7"/>
        </g>
      </svg>
    </div>
  );
}
