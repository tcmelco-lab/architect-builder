// SnackBarScene.jsx
// Animated CSS classes:
//   .sb-awning-stripe  - awning stripes can flutter
//   .sb-steam1, .sb-steam2 - steam rising from food
//   .sb-server-arm     - server arm waving/serving
//   .sb-customer-bounce - customer waiting animation
//   .sb-icecream-glow  - ice cream display glow pulse
//   .sb-menu-blink     - menu board text highlight blink

export default function SnackBarScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="sb-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="sb-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="sb-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.2" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="sb-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="sb-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="sb-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="sb-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Counter gradients */}
          <linearGradient id="sb-counter-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d4a574"/>
            <stop offset="40%" stopColor="#c49060"/>
            <stop offset="100%" stopColor="#a07048"/>
          </linearGradient>
          <linearGradient id="sb-counter-top" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#f0e0cc"/>
            <stop offset="100%" stopColor="#e0ccb0"/>
          </linearGradient>
          <linearGradient id="sb-counter-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b08050"/>
            <stop offset="100%" stopColor="#8a6038"/>
          </linearGradient>

          {/* Awning gradients */}
          <linearGradient id="sb-awning-red" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e84040"/>
            <stop offset="100%" stopColor="#cc2828"/>
          </linearGradient>
          <linearGradient id="sb-awning-white" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#f0e8e0"/>
          </linearGradient>

          {/* Back wall */}
          <linearGradient id="sb-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5e8d0"/>
            <stop offset="100%" stopColor="#e0d0b0"/>
          </linearGradient>
          <linearGradient id="sb-wall-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d8c8a8"/>
            <stop offset="100%" stopColor="#c0b090"/>
          </linearGradient>

          {/* Menu board */}
          <linearGradient id="sb-menu-board" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a2a2a"/>
            <stop offset="100%" stopColor="#1a1a1a"/>
          </linearGradient>

          {/* Ice cream display */}
          <linearGradient id="sb-glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(200,230,255,0.6)"/>
            <stop offset="100%" stopColor="rgba(160,200,240,0.3)"/>
          </linearGradient>
          <radialGradient id="sb-icecream-pink" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#ffb0cc"/>
            <stop offset="100%" stopColor="#e87098"/>
          </radialGradient>
          <radialGradient id="sb-icecream-choc" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#a06030"/>
            <stop offset="100%" stopColor="#6a3818"/>
          </radialGradient>
          <radialGradient id="sb-icecream-mint" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#a0f0d0"/>
            <stop offset="100%" stopColor="#60c8a0"/>
          </radialGradient>

          {/* Stool gradient */}
          <linearGradient id="sb-stool-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e04040"/>
            <stop offset="100%" stopColor="#c02828"/>
          </linearGradient>
          <linearGradient id="sb-stool-leg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c0c0c0"/>
            <stop offset="100%" stopColor="#888888"/>
          </linearGradient>

          {/* Character gradients */}
          <linearGradient id="sb-server-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#e8e8e8"/>
          </linearGradient>
          <radialGradient id="sb-skin-light" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#ffe0c0"/>
            <stop offset="100%" stopColor="#e8b890"/>
          </radialGradient>
          <radialGradient id="sb-skin-dark" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#c89060"/>
            <stop offset="100%" stopColor="#a06840"/>
          </radialGradient>
          <linearGradient id="sb-apron" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a90d0"/>
            <stop offset="100%" stopColor="#3070b0"/>
          </linearGradient>
          <linearGradient id="sb-customer-shirt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0c040"/>
            <stop offset="100%" stopColor="#d0a020"/>
          </linearGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#sb-grass-top)" filter="url(#sb-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#sb-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#sb-grass-right)"/>

        {/* === SNACK BAR STRUCTURE === */}

        {/* Back wall - front face */}
        <polygon points="20,58 20,32 60,32 60,58" fill="url(#sb-wall)" filter="url(#sb-shadow)"/>
        {/* Back wall - right side face (isometric) */}
        <polygon points="60,32 60,58 72,52 72,26" fill="url(#sb-wall-side)"/>
        {/* Back wall - top face */}
        <polygon points="20,32 60,32 72,26 32,26" fill="#e8d8b8"/>

        {/* Menu board on back wall */}
        <g filter="url(#sb-shadow)">
          <rect x="24" y="34" width="14" height="10" rx="0.5" fill="url(#sb-menu-board)"/>
          <rect x="24.5" y="34.5" width="13" height="9" rx="0.3" fill="none" stroke="#5a4020" strokeWidth="0.4"/>
          {/* Menu text lines */}
          <line x1="26" y1="36.5" x2="36" y2="36.5" stroke="#ffffff" strokeWidth="0.4" className="sb-menu-blink"/>
          <line x1="26" y1="38.2" x2="33" y2="38.2" stroke="#ffcc00" strokeWidth="0.35"/>
          <line x1="26" y1="39.8" x2="35" y2="39.8" stroke="#ffffff" strokeWidth="0.35"/>
          <line x1="26" y1="41.4" x2="32" y2="41.4" stroke="#ffcc00" strokeWidth="0.35"/>
          {/* Price column */}
          <line x1="34" y1="38.2" x2="36.5" y2="38.2" stroke="#88ff88" strokeWidth="0.35"/>
          <line x1="34" y1="39.8" x2="36.5" y2="39.8" stroke="#88ff88" strokeWidth="0.35"/>
          <line x1="34" y1="41.4" x2="36.5" y2="41.4" stroke="#88ff88" strokeWidth="0.35"/>
        </g>

        {/* Ice cream display case - on counter right side */}
        <g filter="url(#sb-shadow)" className="sb-icecream-glow">
          {/* Glass case frame */}
          <rect x="44" y="38" width="14" height="9" rx="0.5" fill="url(#sb-glass)" stroke="#88bbdd" strokeWidth="0.3"/>
          {/* Glass shine */}
          <line x1="45" y1="39" x2="45" y2="46" stroke="rgba(255,255,255,0.5)" strokeWidth="0.4"/>
          {/* Ice cream tubs */}
          <ellipse cx="47.5" cy="44" rx="2.2" ry="1.5" fill="url(#sb-icecream-pink)"/>
          <ellipse cx="51" cy="44" rx="2.2" ry="1.5" fill="url(#sb-icecream-choc)"/>
          <ellipse cx="54.5" cy="44" rx="2.2" ry="1.5" fill="url(#sb-icecream-mint)"/>
          {/* Tub highlights */}
          <ellipse cx="47" cy="43.2" rx="0.8" ry="0.4" fill="rgba(255,255,255,0.4)"/>
          <ellipse cx="50.5" cy="43.2" rx="0.8" ry="0.4" fill="rgba(255,255,255,0.3)"/>
          <ellipse cx="54" cy="43.2" rx="0.8" ry="0.4" fill="rgba(255,255,255,0.4)"/>
          {/* Glass top edge */}
          <rect x="44" y="37.5" width="14" height="1" rx="0.3" fill="#aaddee" opacity="0.7"/>
        </g>

        {/* === COUNTER === */}
        {/* Counter top face (isometric) */}
        <polygon points="16,52 58,52 70,46 28,46" fill="url(#sb-counter-top)" filter="url(#sb-shadow)"/>
        {/* Counter front face */}
        <polygon points="16,52 58,52 58,58 16,58" fill="url(#sb-counter-front)"/>
        {/* Counter right side face */}
        <polygon points="58,52 70,46 70,52 58,58" fill="url(#sb-counter-side)"/>
        {/* Counter trim */}
        <rect x="16" y="51.5" width="42" height="1" fill="#b08855" opacity="0.5"/>
        {/* Counter panel detail */}
        <rect x="20" y="53.5" width="8" height="3.5" rx="0.3" fill="none" stroke="#9a7048" strokeWidth="0.3"/>
        <rect x="30" y="53.5" width="8" height="3.5" rx="0.3" fill="none" stroke="#9a7048" strokeWidth="0.3"/>
        <rect x="40" y="53.5" width="8" height="3.5" rx="0.3" fill="none" stroke="#9a7048" strokeWidth="0.3"/>

        {/* === AWNING === */}
        {/* Awning top support bar */}
        <polygon points="14,32 60,32 72,26 26,26" fill="#888" opacity="0.3"/>
        {/* Striped awning front face */}
        <g className="sb-awning-stripe">
          {/* Red stripes */}
          <polygon points="14,32 14,35 22,35 22,32" fill="url(#sb-awning-red)"/>
          <polygon points="28,32 28,35 36,35 36,32" fill="url(#sb-awning-red)"/>
          <polygon points="42,32 42,35 50,35 50,32" fill="url(#sb-awning-red)"/>
          <polygon points="56,32 56,35 62,35 62,32" fill="url(#sb-awning-red)"/>
          {/* White stripes */}
          <polygon points="22,32 22,35 28,35 28,32" fill="url(#sb-awning-white)"/>
          <polygon points="36,32 36,35 42,35 42,32" fill="url(#sb-awning-white)"/>
          <polygon points="50,32 50,35 56,35 56,32" fill="url(#sb-awning-white)"/>
        </g>
        {/* Awning scalloped bottom edge */}
        <path d="M14,35 Q16,37 18,35 Q20,37 22,35 Q24,37 26,35 Q28,37 30,35 Q32,37 34,35 Q36,37 38,35 Q40,37 42,35 Q44,37 46,35 Q48,37 50,35 Q52,37 54,35 Q56,37 58,35 Q60,37 62,35" fill="url(#sb-awning-red)" stroke="#aa2020" strokeWidth="0.2"/>
        {/* Awning right side panel */}
        <polygon points="60,32 72,26 72,29 62,35" fill="#cc3030" opacity="0.7"/>
        {/* Awning support poles */}
        <rect x="15" y="35" width="1.2" height="17" rx="0.4" fill="#888888"/>
        <rect x="60" y="35" width="1.2" height="17" rx="0.4" fill="#888888"/>

        {/* === SERVER CHARACTER (behind counter) === */}
        <g filter="url(#sb-shadow)">
          {/* Body/torso */}
          <rect x="34" y="42" width="7" height="9" rx="2.5" fill="url(#sb-server-body)"/>
          {/* Apron */}
          <rect x="35" y="44" width="5" height="7" rx="1" fill="url(#sb-apron)"/>
          <path d="M35.5,44 Q37.5,43.5 39.5,44" stroke="#2060a0" strokeWidth="0.3" fill="none"/>
          {/* Head */}
          <circle cx="37.5" cy="39.5" r="3" fill="url(#sb-skin-light)"/>
          {/* Hat (chef/server cap) */}
          <path d="M34.5,38.5 Q35,35 37.5,34.5 Q40,35 40.5,38.5" fill="#ffffff" stroke="#ddd" strokeWidth="0.2"/>
          <rect x="34" y="38" width="7" height="1.2" rx="0.4" fill="#ffffff" stroke="#ddd" strokeWidth="0.2"/>
          {/* Face */}
          <circle cx="36.5" cy="39.2" r="0.5" fill="#3a2a1a"/>
          <circle cx="38.5" cy="39.2" r="0.5" fill="#3a2a1a"/>
          <path d="M36.5,41 Q37.5,41.8 38.5,41" stroke="#c06040" strokeWidth="0.4" fill="none"/>
          {/* Arms */}
          <path d="M34,43 Q31,44 30,46" stroke="url(#sb-server-body)" strokeWidth="2" strokeLinecap="round" fill="none"/>
          <path d="M41,43 Q43,45 44,44" stroke="url(#sb-server-body)" strokeWidth="2" strokeLinecap="round" fill="none" className="sb-server-arm"/>
          {/* Hand holding ice cream cone */}
          <circle cx="44" cy="43.5" r="1" fill="#ffe0c0"/>
          <polygon points="43.5,42.5 44.5,42.5 44,39" fill="#d4a050"/>
          <circle cx="44" cy="38.5" r="1.3" fill="url(#sb-icecream-pink)"/>
          <circle cx="44" cy="37.5" r="1" fill="url(#sb-icecream-mint)"/>
        </g>

        {/* Steam from food */}
        <g filter="url(#sb-soft)">
          <path d="M30,44 Q29,42 30,40" stroke="rgba(200,200,200,0.4)" strokeWidth="0.6" fill="none" className="sb-steam1"/>
          <path d="M31.5,43.5 Q32,41 31,39" stroke="rgba(200,200,200,0.3)" strokeWidth="0.5" fill="none" className="sb-steam2"/>
        </g>

        {/* === STOOLS === */}
        {/* Stool 1 */}
        <g filter="url(#sb-shadow)">
          <rect x="20.5" y="59" width="0.8" height="5" rx="0.3" fill="url(#sb-stool-leg)"/>
          <rect x="23.5" y="59" width="0.8" height="5" rx="0.3" fill="url(#sb-stool-leg)"/>
          <ellipse cx="22.5" cy="58.5" rx="2.5" ry="1.5" fill="url(#sb-stool-top)"/>
          <ellipse cx="22.5" cy="58" rx="1.8" ry="1" fill="rgba(255,255,255,0.15)"/>
        </g>
        {/* Stool 2 */}
        <g filter="url(#sb-shadow)">
          <rect x="32.5" y="59" width="0.8" height="5" rx="0.3" fill="url(#sb-stool-leg)"/>
          <rect x="35.5" y="59" width="0.8" height="5" rx="0.3" fill="url(#sb-stool-leg)"/>
          <ellipse cx="34.5" cy="58.5" rx="2.5" ry="1.5" fill="url(#sb-stool-top)"/>
          <ellipse cx="34.5" cy="58" rx="1.8" ry="1" fill="rgba(255,255,255,0.15)"/>
        </g>
        {/* Stool 3 */}
        <g filter="url(#sb-shadow)">
          <rect x="44.5" y="59" width="0.8" height="5" rx="0.3" fill="url(#sb-stool-leg)"/>
          <rect x="47.5" y="59" width="0.8" height="5" rx="0.3" fill="url(#sb-stool-leg)"/>
          <ellipse cx="46.5" cy="58.5" rx="2.5" ry="1.5" fill="url(#sb-stool-top)"/>
          <ellipse cx="46.5" cy="58" rx="1.8" ry="1" fill="rgba(255,255,255,0.15)"/>
        </g>

        {/* === CUSTOMER CHARACTER (sitting on stool 2) === */}
        <g filter="url(#sb-shadow)" className="sb-customer-bounce">
          {/* Legs on stool */}
          <path d="M33.5,58 L33,62" stroke="#3a5080" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          <path d="M35.5,58 L36,62" stroke="#3a5080" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          {/* Shoes */}
          <ellipse cx="33" cy="62.5" rx="1.3" ry="0.7" fill="#333"/>
          <ellipse cx="36" cy="62.5" rx="1.3" ry="0.7" fill="#333"/>
          {/* Body sitting */}
          <rect x="32" y="52" width="5.5" height="6.5" rx="2" fill="url(#sb-customer-shirt)"/>
          {/* Head */}
          <circle cx="34.8" cy="49.5" r="2.8" fill="url(#sb-skin-dark)"/>
          {/* Hair */}
          <path d="M32.2,48.5 Q33,46.5 34.8,46 Q36.5,46.5 37.4,48.5" fill="#2a1a0a"/>
          {/* Face */}
          <circle cx="34" cy="49.5" r="0.45" fill="#1a0a00"/>
          <circle cx="35.8" cy="49.5" r="0.45" fill="#1a0a00"/>
          <path d="M34,51 Q34.8,51.5 35.6,51" stroke="#804020" strokeWidth="0.35" fill="none"/>
          {/* Arm reaching toward counter */}
          <path d="M37.5,53 Q39,52 40,52.5" stroke="#d0a020" strokeWidth="1.6" strokeLinecap="round" fill="none"/>
          <circle cx="40" cy="52.5" r="0.9" fill="url(#sb-skin-dark)"/>
        </g>

        {/* === SECOND CUSTOMER (standing, waiting) === */}
        <g filter="url(#sb-shadow)">
          {/* Legs */}
          <path d="M12,63 L12.5,67" stroke="#505070" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          <path d="M14.5,63 L14,67" stroke="#505070" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          {/* Shoes */}
          <ellipse cx="12.5" cy="67.5" rx="1.2" ry="0.6" fill="#444"/>
          <ellipse cx="14" cy="67.5" rx="1.2" ry="0.6" fill="#444"/>
          {/* Body */}
          <rect x="10.5" y="56" width="6" height="7" rx="2.2" fill="#e06050"/>
          {/* Head */}
          <circle cx="13.5" cy="53.5" r="2.6" fill="url(#sb-skin-light)"/>
          {/* Hair/cap */}
          <path d="M11,53 Q11.5,50.5 13.5,50 Q15.5,50.5 16,53" fill="#4080c0"/>
          <rect x="10.5" y="52.5" width="6" height="1" rx="0.3" fill="#3070b0"/>
          {/* Face */}
          <circle cx="12.8" cy="53.5" r="0.4" fill="#2a1a0a"/>
          <circle cx="14.3" cy="53.5" r="0.4" fill="#2a1a0a"/>
          <path d="M12.5,55 Q13.5,55.3 14.5,55" stroke="#c06040" strokeWidth="0.3" fill="none"/>
          {/* Arms - one hand in pocket, other holding phone */}
          <path d="M10.5,57 Q9,58 9.5,60" stroke="#e06050" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          <rect x="8.8" y="59" width="1.8" height="3" rx="0.3" fill="#333"/>
          <rect x="9" y="59.2" width="1.4" height="2.2" rx="0.2" fill="#4488cc"/>
          <path d="M16.5,57 Q17,59 16,60" stroke="#e06050" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
        </g>

        {/* Condiment bottles on counter */}
        <g filter="url(#sb-shadow)">
          {/* Ketchup */}
          <rect x="24" y="48.5" width="1.5" height="3.2" rx="0.5" fill="#dd3030"/>
          <rect x="24.3" y="47.8" width="0.9" height="1" rx="0.3" fill="#aa2020"/>
          {/* Mustard */}
          <rect x="26.5" y="48.5" width="1.5" height="3.2" rx="0.5" fill="#e8c020"/>
          <rect x="26.8" y="47.8" width="0.9" height="1" rx="0.3" fill="#c0a010"/>
          {/* Napkin dispenser */}
          <rect x="50" y="48" width="3.5" height="3.5" rx="0.4" fill="#c0c0c0"/>
          <rect x="50.5" y="49" width="2.5" height="0.5" rx="0.2" fill="#ffffff"/>
        </g>

        {/* Small sign on right side */}
        <g filter="url(#sb-shadow)">
          <rect x="63" y="36" width="7" height="5" rx="0.5" fill="#fff8e0" stroke="#c0a060" strokeWidth="0.3"/>
          <text x="66.5" y="39.5" textAnchor="middle" fontSize="2.2" fill="#cc3030" fontWeight="bold">OPEN</text>
        </g>

        {/* Light string above counter */}
        <path d="M16,31 Q25,29.5 37,30 Q50,29.5 60,31" stroke="#555" strokeWidth="0.3" fill="none"/>
        <circle cx="22" cy="30.2" r="0.7" fill="#ffee55" filter="url(#sb-glow)"/>
        <circle cx="30" cy="29.8" r="0.7" fill="#ff8855" filter="url(#sb-glow)"/>
        <circle cx="38" cy="29.7" r="0.7" fill="#55ff88" filter="url(#sb-glow)"/>
        <circle cx="46" cy="29.8" r="0.7" fill="#ffee55" filter="url(#sb-glow)"/>
        <circle cx="54" cy="30.2" r="0.7" fill="#ff8855" filter="url(#sb-glow)"/>
      </svg>
    </div>
  )
}
