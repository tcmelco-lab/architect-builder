// TicketBoothScene.jsx
// Animated CSS classes:
//   .tb-sign-lights — bulb glow animation on the TICKETS sign
//   .tb-attendant-wave — attendant arm wave animation
//   .tb-rope-sway — rope queue barrier gentle sway
//   .tb-ticket-dispense — ticket dispensing animation

export default function TicketBoothScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="tb-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="tb-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="tb-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="tb-bulb-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="0.8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="tb-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="tb-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="tb-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="tb-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Booth body gradients */}
          <linearGradient id="tb-booth-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffeedd"/>
            <stop offset="30%" stopColor="#f5d6b8"/>
            <stop offset="100%" stopColor="#d4a872"/>
          </linearGradient>
          <linearGradient id="tb-booth-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c49060"/>
            <stop offset="100%" stopColor="#9a6838"/>
          </linearGradient>
          <linearGradient id="tb-booth-roof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cc3333"/>
            <stop offset="50%" stopColor="#aa2222"/>
            <stop offset="100%" stopColor="#881818"/>
          </linearGradient>
          <linearGradient id="tb-booth-roof-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#991515"/>
            <stop offset="100%" stopColor="#661010"/>
          </linearGradient>

          {/* Window/arch gradient */}
          <linearGradient id="tb-window-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a2a4a"/>
            <stop offset="100%" stopColor="#0a1525"/>
          </linearGradient>
          <linearGradient id="tb-window-frame" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffd700"/>
            <stop offset="100%" stopColor="#b8960f"/>
          </linearGradient>

          {/* Sign gradient */}
          <linearGradient id="tb-sign-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a1040"/>
            <stop offset="100%" stopColor="#180825"/>
          </linearGradient>

          {/* Rope gradient */}
          <linearGradient id="tb-rope-g" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#cc2244"/>
            <stop offset="50%" stopColor="#ee3355"/>
            <stop offset="100%" stopColor="#aa1133"/>
          </linearGradient>

          {/* Pole gradient */}
          <linearGradient id="tb-pole-g" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d4af37"/>
            <stop offset="50%" stopColor="#f0d050"/>
            <stop offset="100%" stopColor="#b8960f"/>
          </linearGradient>

          {/* Attendant gradients */}
          <radialGradient id="tb-skin-g" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#ffdcb5"/>
            <stop offset="100%" stopColor="#e8b88a"/>
          </radialGradient>
          <linearGradient id="tb-uniform-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cc2222"/>
            <stop offset="100%" stopColor="#881515"/>
          </linearGradient>
          <linearGradient id="tb-hat-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cc2222"/>
            <stop offset="50%" stopColor="#aa1818"/>
            <stop offset="100%" stopColor="#881212"/>
          </linearGradient>

          {/* Ticket gradient */}
          <linearGradient id="tb-ticket-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffbe8"/>
            <stop offset="100%" stopColor="#f0e8c0"/>
          </linearGradient>

          {/* Customer body gradient */}
          <linearGradient id="tb-cust-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4488cc"/>
            <stop offset="100%" stopColor="#2a5588"/>
          </linearGradient>
          <radialGradient id="tb-cust-skin" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#c49070"/>
            <stop offset="100%" stopColor="#a06840"/>
          </radialGradient>

          {/* Price list gradient */}
          <linearGradient id="tb-pricelist-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff8e0"/>
            <stop offset="100%" stopColor="#f0e8c8"/>
          </linearGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#tb-grass-top)" filter="url(#tb-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#tb-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#tb-grass-right)"/>

        {/* === ROPE QUEUE BARRIERS === */}
        {/* Pole 1 (far left) */}
        <g filter="url(#tb-shadow)">
          <rect x="14" y="55" width="1.5" height="10" rx="0.5" fill="url(#tb-pole-g)"/>
          <circle cx="14.75" cy="55" r="1.2" fill="#f0d050"/>
          <ellipse cx="14.75" cy="65.2" rx="2" ry="0.7" fill="rgba(0,0,0,0.15)"/>
        </g>
        {/* Pole 2 */}
        <g filter="url(#tb-shadow)">
          <rect x="22" y="57" width="1.5" height="9" rx="0.5" fill="url(#tb-pole-g)"/>
          <circle cx="22.75" cy="57" r="1.2" fill="#f0d050"/>
          <ellipse cx="22.75" cy="66.2" rx="2" ry="0.7" fill="rgba(0,0,0,0.15)"/>
        </g>
        {/* Pole 3 */}
        <g filter="url(#tb-shadow)">
          <rect x="30" y="59" width="1.5" height="8" rx="0.5" fill="url(#tb-pole-g)"/>
          <circle cx="30.75" cy="59" r="1.2" fill="#f0d050"/>
          <ellipse cx="30.75" cy="67.2" rx="2" ry="0.6" fill="rgba(0,0,0,0.15)"/>
        </g>

        {/* Ropes between poles */}
        <path d="M14.75,56.5 Q18.5,58.5 22.75,58.5" stroke="url(#tb-rope-g)" strokeWidth="0.9" fill="none" strokeLinecap="round" className="tb-rope-sway"/>
        <path d="M22.75,58.5 Q26.5,61 30.75,60.5" stroke="url(#tb-rope-g)" strokeWidth="0.9" fill="none" strokeLinecap="round" className="tb-rope-sway"/>

        {/* === TICKET BOOTH — MAIN STRUCTURE === */}

        {/* Booth shadow on ground */}
        <ellipse cx="52" cy="62" rx="12" ry="4" fill="rgba(0,0,0,0.12)"/>

        {/* Booth side face (right perspective) */}
        <polygon points="58,30 70,25 70,58 58,63" fill="url(#tb-booth-side)"/>
        {/* Side face ornate trim */}
        <line x1="58.5" y1="32" x2="69.5" y2="27" stroke="#8a5830" strokeWidth="0.4" opacity="0.5"/>
        <line x1="58.5" y1="61" x2="69.5" y2="56" stroke="#8a5830" strokeWidth="0.4" opacity="0.5"/>

        {/* Booth front face */}
        <rect x="38" y="30" width="20" height="33" rx="1" fill="url(#tb-booth-front)" filter="url(#tb-shadow)"/>

        {/* Ornate trim on front */}
        <rect x="38" y="30" width="20" height="1.5" rx="0.3" fill="#b8960f"/>
        <rect x="38" y="61.5" width="20" height="1.5" rx="0.3" fill="#b8960f"/>
        {/* Vertical corner trim */}
        <rect x="38" y="30" width="1" height="33" fill="#c4a040" opacity="0.5"/>
        <rect x="57" y="30" width="1" height="33" fill="#c4a040" opacity="0.5"/>

        {/* Arched window opening */}
        <path d="M42,52 L42,40 Q42,35 48,35 Q54,35 54,40 L54,52 Z" fill="url(#tb-window-g)"/>
        {/* Window frame (gold ornate) */}
        <path d="M42,52 L42,40 Q42,35 48,35 Q54,35 54,40 L54,52 Z" fill="none" stroke="url(#tb-window-frame)" strokeWidth="1.2"/>
        {/* Arch keystone detail */}
        <path d="M47,35.2 L48,34 L49,35.2" fill="#ffd700" stroke="#b8960f" strokeWidth="0.3"/>
        {/* Window counter/ledge */}
        <rect x="41" y="51.5" width="14" height="2" rx="0.5" fill="#c4a040" filter="url(#tb-shadow)"/>

        {/* Ticket dispenser slot (on ledge) */}
        <rect x="51" y="50" width="3" height="4" rx="0.5" fill="#666"/>
        <rect x="51.3" y="50.5" width="2.4" height="1.5" rx="0.3" fill="#333"/>
        {/* Ticket sticking out */}
        <g className="tb-ticket-dispense">
          <rect x="51.5" y="48.5" width="2.2" height="3" rx="0.3" fill="url(#tb-ticket-g)" filter="url(#tb-shadow)"/>
          <line x1="52" y1="49.5" x2="53.2" y2="49.5" stroke="#cc6600" strokeWidth="0.2"/>
          <line x1="52" y1="50.2" x2="53.2" y2="50.2" stroke="#cc6600" strokeWidth="0.2"/>
          {/* Perforated edge */}
          <line x1="51.5" y1="50.8" x2="53.7" y2="50.8" stroke="#aaa" strokeWidth="0.15" strokeDasharray="0.3 0.3"/>
        </g>

        {/* Price list board (left side of window) */}
        <g filter="url(#tb-shadow)">
          <rect x="39.5" y="55" width="7" height="7" rx="0.5" fill="url(#tb-pricelist-g)"/>
          <rect x="39.5" y="55" width="7" height="1.2" rx="0.3" fill="#cc2222"/>
          <text x="43" y="56" fontSize="0.9" fill="#fff" textAnchor="middle" fontWeight="bold">PRICES</text>
          <text x="40.3" y="58.2" fontSize="0.7" fill="#333">Adult</text>
          <text x="45.5" y="58.2" fontSize="0.7" fill="#333">$12</text>
          <text x="40.3" y="59.5" fontSize="0.7" fill="#333">Child</text>
          <text x="45.5" y="59.5" fontSize="0.7" fill="#333">$8</text>
          <text x="40.3" y="60.8" fontSize="0.7" fill="#333">Senior</text>
          <text x="45.5" y="60.8" fontSize="0.7" fill="#333">$10</text>
        </g>

        {/* === ROOF === */}
        {/* Roof front face — peaked */}
        <polygon points="36,30 48,22 60,30" fill="url(#tb-booth-roof)" filter="url(#tb-shadow)"/>
        {/* Roof right slope */}
        <polygon points="60,30 72,25 60,17 48,22" fill="url(#tb-booth-roof-side)"/>
        {/* Roof thickness */}
        <polygon points="36,30 36,31.5 60,31.5 60,30" fill="#661010" opacity="0.6"/>
        <polygon points="60,30 60,31.5 72,26.5 72,25" fill="#550c0c" opacity="0.5"/>
        {/* Roof ridge detail */}
        <line x1="48" y1="22" x2="60" y2="17" stroke="#ffd700" strokeWidth="0.5"/>

        {/* === "TICKETS" SIGN === */}
        <g filter="url(#tb-shadow)">
          {/* Sign board */}
          <rect x="39" y="24" width="18" height="5.5" rx="1" fill="url(#tb-sign-g)"/>
          <rect x="39" y="24" width="18" height="5.5" rx="1" fill="none" stroke="#ffd700" strokeWidth="0.5"/>
          {/* TICKETS text */}
          <text x="48" y="28.5" fontSize="3.2" fill="#ffd700" textAnchor="middle" fontWeight="bold" letterSpacing="0.5">TICKETS</text>
        </g>

        {/* Sign light bulbs */}
        <g className="tb-sign-lights">
          <circle cx="40.5" cy="23.5" r="0.7" fill="#ffee44" filter="url(#tb-bulb-glow)"/>
          <circle cx="43" cy="23.5" r="0.7" fill="#ff8844" filter="url(#tb-bulb-glow)"/>
          <circle cx="45.5" cy="23.5" r="0.7" fill="#ffee44" filter="url(#tb-bulb-glow)"/>
          <circle cx="48" cy="23.5" r="0.7" fill="#ff8844" filter="url(#tb-bulb-glow)"/>
          <circle cx="50.5" cy="23.5" r="0.7" fill="#ffee44" filter="url(#tb-bulb-glow)"/>
          <circle cx="53" cy="23.5" r="0.7" fill="#ff8844" filter="url(#tb-bulb-glow)"/>
          <circle cx="55.5" cy="23.5" r="0.7" fill="#ffee44" filter="url(#tb-bulb-glow)"/>
          {/* Bottom row */}
          <circle cx="40.5" cy="30" r="0.6" fill="#ffee44" filter="url(#tb-bulb-glow)"/>
          <circle cx="43" cy="30" r="0.6" fill="#ff8844" filter="url(#tb-bulb-glow)"/>
          <circle cx="45.5" cy="30" r="0.6" fill="#ffee44" filter="url(#tb-bulb-glow)"/>
          <circle cx="48" cy="30" r="0.6" fill="#ff8844" filter="url(#tb-bulb-glow)"/>
          <circle cx="50.5" cy="30" r="0.6" fill="#ffee44" filter="url(#tb-bulb-glow)"/>
          <circle cx="53" cy="30" r="0.6" fill="#ff8844" filter="url(#tb-bulb-glow)"/>
          <circle cx="55.5" cy="30" r="0.6" fill="#ffee44" filter="url(#tb-bulb-glow)"/>
        </g>

        {/* === ATTENDANT INSIDE BOOTH === */}
        <g filter="url(#tb-shadow)">
          {/* Body (red uniform) */}
          <rect x="45" y="42" width="5" height="9" rx="2" fill="url(#tb-uniform-g)"/>
          {/* Gold buttons */}
          <circle cx="47.5" cy="44" r="0.4" fill="#ffd700"/>
          <circle cx="47.5" cy="46" r="0.4" fill="#ffd700"/>
          <circle cx="47.5" cy="48" r="0.4" fill="#ffd700"/>
          {/* Head */}
          <circle cx="47.5" cy="39.5" r="3" fill="url(#tb-skin-g)"/>
          {/* Eyes */}
          <circle cx="46.5" cy="39" r="0.5" fill="#2a1a0a"/>
          <circle cx="48.5" cy="39" r="0.5" fill="#2a1a0a"/>
          {/* Smile */}
          <path d="M46.5,41 Q47.5,42 48.5,41" stroke="#8a4020" strokeWidth="0.35" fill="none"/>
          {/* Hat */}
          <path d="M44.5,38 Q45,35.5 47.5,35 Q50,35.5 50.5,38" fill="url(#tb-hat-g)"/>
          <rect x="44" y="37.5" width="7" height="1.2" rx="0.3" fill="#aa1818"/>
          <rect x="44.5" y="37.8" width="6" height="0.5" rx="0.2" fill="#ffd700"/>
          {/* Hat badge */}
          <circle cx="47.5" cy="36.5" r="0.6" fill="#ffd700"/>
          {/* Arm waving (right arm, sticking out of window) */}
          <path d="M50,44 Q52,42 53,40" stroke="url(#tb-skin-g)" strokeWidth="1.8" strokeLinecap="round" fill="none" className="tb-attendant-wave"/>
          {/* Hand */}
          <circle cx="53" cy="39.8" r="1" fill="url(#tb-skin-g)" className="tb-attendant-wave"/>
        </g>

        {/* === CUSTOMER AT WINDOW === */}
        <g filter="url(#tb-shadow)">
          {/* Customer body */}
          <rect x="34" y="55" width="5" height="9" rx="2" fill="url(#tb-cust-body)"/>
          {/* Head */}
          <circle cx="36.5" cy="52.5" r="2.8" fill="url(#tb-cust-skin)"/>
          {/* Hair */}
          <path d="M34,51.5 Q34.5,49 36.5,48.8 Q38.5,49 39,51.5" fill="#2a1a0a"/>
          {/* Eyes */}
          <circle cx="35.8" cy="52" r="0.4" fill="#1a1a1a"/>
          <circle cx="37.2" cy="52" r="0.4" fill="#1a1a1a"/>
          {/* Arm reaching toward counter */}
          <path d="M38,57 Q40,55 42,53.5" stroke="url(#tb-cust-skin)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          {/* Bag/backpack */}
          <rect x="33" y="56" width="2.5" height="4" rx="1" fill="#885522"/>
          <path d="M33.5,56 Q34.2,54.5 35,56" stroke="#664411" strokeWidth="0.4" fill="none"/>
        </g>

        {/* === SECOND CUSTOMER (waiting in queue) === */}
        <g filter="url(#tb-shadow)">
          {/* Body */}
          <rect x="20" y="57" width="4.5" height="8" rx="2" fill="#55aa55"/>
          {/* Head */}
          <circle cx="22.25" cy="54.5" r="2.5" fill="url(#tb-skin-g)"/>
          {/* Hair */}
          <ellipse cx="22.25" cy="53" rx="2.3" ry="1.8" fill="#cc7722"/>
          {/* Eyes */}
          <circle cx="21.5" cy="54.2" r="0.35" fill="#1a1a1a"/>
          <circle cx="23" cy="54.2" r="0.35" fill="#1a1a1a"/>
          {/* Phone in hand */}
          <rect x="24" y="57.5" width="1.5" height="2.5" rx="0.3" fill="#222"/>
          <rect x="24.2" y="57.8" width="1.1" height="1.8" rx="0.2" fill="#4488ff" opacity="0.6"/>
        </g>

        {/* Small decorative details on booth */}
        {/* Scalloped trim under roof */}
        <path d="M37,31 Q38.5,32.5 40,31 Q41.5,32.5 43,31 Q44.5,32.5 46,31 Q47.5,32.5 49,31 Q50.5,32.5 52,31 Q53.5,32.5 55,31 Q56.5,32.5 58,31 Q59.5,32.5 61,31" stroke="#ffd700" strokeWidth="0.4" fill="none"/>

        {/* Additional booth base/counter detail */}
        <rect x="38" y="53" width="20" height="0.5" fill="#b8960f" opacity="0.6"/>
      </svg>
    </div>
  );
}
