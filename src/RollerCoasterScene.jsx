/*
  RollerCoasterScene.jsx
  Animatable CSS classes:
    - rc-car: the coaster car (can animate along track path)
    - rc-flag1, rc-flag2: flags at the peak (can animate waving)
    - rc-passenger1, rc-passenger2, rc-passenger3: passengers (can animate bouncing/arms up)
    - rc-wheel1, rc-wheel2: car wheels (can animate spinning)
    - rc-loop-car: car going through the loop section
*/

export default function RollerCoasterScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="rc-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="rc-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="rc-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="rc-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="rc-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="rc-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Track rail gradient */}
          <linearGradient id="rc-rail" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8a8a8a"/>
            <stop offset="50%" stopColor="#5a5a5a"/>
            <stop offset="100%" stopColor="#3a3a3a"/>
          </linearGradient>

          {/* Support beam gradient */}
          <linearGradient id="rc-beam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7a6540"/>
            <stop offset="50%" stopColor="#5c4c30"/>
            <stop offset="100%" stopColor="#4a3c25"/>
          </linearGradient>

          {/* Support beam side */}
          <linearGradient id="rc-beam-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6a5535"/>
            <stop offset="100%" stopColor="#3a2c18"/>
          </linearGradient>

          {/* Coaster car body */}
          <linearGradient id="rc-car-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e83030"/>
            <stop offset="40%" stopColor="#cc2020"/>
            <stop offset="100%" stopColor="#a01515"/>
          </linearGradient>

          {/* Car front face */}
          <linearGradient id="rc-car-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff4545"/>
            <stop offset="100%" stopColor="#cc2020"/>
          </linearGradient>

          {/* Loop track gradient */}
          <linearGradient id="rc-loop-track" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6e6e6e"/>
            <stop offset="100%" stopColor="#3e3e3e"/>
          </linearGradient>

          {/* Flag gradients */}
          <linearGradient id="rc-flag-red" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff4040"/>
            <stop offset="100%" stopColor="#cc1010"/>
          </linearGradient>
          <linearGradient id="rc-flag-blue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4488ff"/>
            <stop offset="100%" stopColor="#2255cc"/>
          </linearGradient>

          {/* Person body */}
          <linearGradient id="rc-person-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4488cc"/>
            <stop offset="100%" stopColor="#2a6090"/>
          </linearGradient>

          {/* Person 2 body */}
          <linearGradient id="rc-person2-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e06090"/>
            <stop offset="100%" stopColor="#b04070"/>
          </linearGradient>

          {/* Person 3 body */}
          <linearGradient id="rc-person3-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#50b860"/>
            <stop offset="100%" stopColor="#308040"/>
          </linearGradient>

          {/* Sky accent */}
          <radialGradient id="rc-sun-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#fff8e0" stopOpacity="0.6"/>
            <stop offset="100%" stopColor="#fff8e0" stopOpacity="0"/>
          </radialGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#rc-grass-top)" filter="url(#rc-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#rc-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#rc-grass-right)"/>

        {/* === SUPPORT STRUCTURE === */}

        {/* Vertical support beams - left cluster */}
        <g filter="url(#rc-shadow)">
          <rect x="15" y="30" width="2" height="32" rx="0.3" fill="url(#rc-beam)"/>
          <rect x="17" y="30" width="0.8" height="32" rx="0.2" fill="url(#rc-beam-side)"/>
          <rect x="21" y="22" width="2" height="40" rx="0.3" fill="url(#rc-beam)"/>
          <rect x="23" y="22" width="0.8" height="40" rx="0.2" fill="url(#rc-beam-side)"/>
        </g>

        {/* Vertical support beams - center */}
        <g filter="url(#rc-shadow)">
          <rect x="33" y="15" width="2.2" height="47" rx="0.3" fill="url(#rc-beam)"/>
          <rect x="35.2" y="15" width="0.9" height="47" rx="0.2" fill="url(#rc-beam-side)"/>
          <rect x="39" y="18" width="2" height="44" rx="0.3" fill="url(#rc-beam)"/>
          <rect x="41" y="18" width="0.8" height="44" rx="0.2" fill="url(#rc-beam-side)"/>
        </g>

        {/* Vertical support beams - right cluster */}
        <g filter="url(#rc-shadow)">
          <rect x="52" y="28" width="2" height="30" rx="0.3" fill="url(#rc-beam)"/>
          <rect x="54" y="28" width="0.8" height="30" rx="0.2" fill="url(#rc-beam-side)"/>
          <rect x="62" y="35" width="2" height="22" rx="0.3" fill="url(#rc-beam)"/>
          <rect x="64" y="35" width="0.8" height="22" rx="0.2" fill="url(#rc-beam-side)"/>
        </g>

        {/* Cross braces - diagonal support */}
        <line x1="16" y1="35" x2="22" y2="28" stroke="#5c4c30" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="16" y1="45" x2="22" y2="38" stroke="#5c4c30" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="22" y1="32" x2="34" y2="22" stroke="#5c4c30" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="22" y1="42" x2="34" y2="32" stroke="#5c4c30" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="34" y1="25" x2="40" y2="22" stroke="#5c4c30" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="34" y1="35" x2="40" y2="30" stroke="#5c4c30" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="40" y1="28" x2="53" y2="34" stroke="#5c4c30" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="40" y1="38" x2="53" y2="42" stroke="#5c4c30" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="53" y1="38" x2="63" y2="42" stroke="#5c4c30" strokeWidth="0.8" strokeLinecap="round"/>
        <line x1="53" y1="48" x2="63" y2="50" stroke="#5c4c30" strokeWidth="0.8" strokeLinecap="round"/>

        {/* Horizontal cross members */}
        <line x1="15" y1="40" x2="23" y2="35" stroke="#6a5838" strokeWidth="0.7"/>
        <line x1="15" y1="50" x2="23" y2="45" stroke="#6a5838" strokeWidth="0.7"/>
        <line x1="33" y1="30" x2="41" y2="28" stroke="#6a5838" strokeWidth="0.7"/>
        <line x1="33" y1="40" x2="41" y2="38" stroke="#6a5838" strokeWidth="0.7"/>
        <line x1="52" y1="40" x2="64" y2="44" stroke="#6a5838" strokeWidth="0.7"/>

        {/* === TRACK RAILS === */}

        {/* Main track - the hill curve (going up from left, peak in center-left, down to right) */}
        <path
          d="M8,55 Q12,50 16,32 Q20,20 26,16 Q32,12 36,13 Q40,14 44,18 Q50,24 55,30 Q60,36 66,40 Q72,44 80,50"
          fill="none" stroke="url(#rc-rail)" strokeWidth="1.8" strokeLinecap="round"
        />
        {/* Second rail (parallel) */}
        <path
          d="M8,57 Q12,52 16,34 Q20,22 26,18 Q32,14 36,15 Q40,16 44,20 Q50,26 55,32 Q60,38 66,42 Q72,46 80,52"
          fill="none" stroke="url(#rc-rail)" strokeWidth="1.8" strokeLinecap="round"
        />

        {/* Track ties (cross pieces connecting the two rails) */}
        <line x1="10" y1="53.5" x2="10" y2="55.5" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="14" y1="40" x2="14" y2="42" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="18" y1="28" x2="18" y2="30" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="22" y1="20.5" x2="22" y2="22.5" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="26" y1="16" x2="26" y2="18" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="30" y1="13.8" x2="30" y2="15.8" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="34" y1="13.2" x2="34" y2="15.2" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="38" y1="14.5" x2="38" y2="16.5" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="42" y1="17" x2="42" y2="19" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="46" y1="20.5" x2="46" y2="22.5" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="50" y1="24.5" x2="50" y2="26.5" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="54" y1="29.5" x2="54" y2="31.5" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="58" y1="34" x2="58" y2="36" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="62" y1="37.5" x2="62" y2="39.5" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="66" y1="40" x2="66" y2="42" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="70" y1="43" x2="70" y2="45" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="74" y1="45.5" x2="74" y2="47.5" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="78" y1="49" x2="78" y2="51" stroke="#555" strokeWidth="1.2" strokeLinecap="round"/>

        {/* === LOOP SECTION (small loop on the right side, behind the main hill) === */}
        <circle cx="72" cy="32" r="8" fill="none" stroke="url(#rc-loop-track)" strokeWidth="1.5" filter="url(#rc-shadow)"/>
        {/* Loop inner rail */}
        <circle cx="72" cy="32" r="6.5" fill="none" stroke="#4a4a4a" strokeWidth="0.8"/>
        {/* Loop cross ties */}
        <line x1="72" y1="24" x2="72" y2="25.5" stroke="#555" strokeWidth="0.8"/>
        <line x1="72" y1="38.5" x2="72" y2="40" stroke="#555" strokeWidth="0.8"/>
        <line x1="64" y1="32" x2="65.5" y2="32" stroke="#555" strokeWidth="0.8"/>
        <line x1="78.5" y1="32" x2="80" y2="32" stroke="#555" strokeWidth="0.8"/>
        <line x1="66.3" y1="26.3" x2="67.5" y2="27.3" stroke="#555" strokeWidth="0.8"/>
        <line x1="76.5" y1="27.3" x2="77.7" y2="26.3" stroke="#555" strokeWidth="0.8"/>
        <line x1="66.3" y1="37.7" x2="67.5" y2="36.7" stroke="#555" strokeWidth="0.8"/>
        <line x1="76.5" y1="36.7" x2="77.7" y2="37.7" stroke="#555" strokeWidth="0.8"/>

        {/* Loop support beams */}
        <rect x="71" y="40" width="1.5" height="18" rx="0.3" fill="url(#rc-beam)"/>
        <rect x="72.5" y="40" width="0.6" height="18" rx="0.2" fill="url(#rc-beam-side)"/>
        <line x1="67" y1="40" x2="72" y2="50" stroke="#5c4c30" strokeWidth="0.7"/>
        <line x1="77" y1="40" x2="72" y2="50" stroke="#5c4c30" strokeWidth="0.7"/>

        {/* Small car on the loop (at top) */}
        <g className="rc-loop-car" filter="url(#rc-shadow)">
          <rect x="69.5" y="22.5" width="5" height="3" rx="0.8" fill="url(#rc-car-body)"/>
          {/* Upside-down passenger */}
          <circle cx="72" cy="21.5" r="1.2" fill="#f5d0a0"/>
          <path d="M70.5,21 L70,19.5" stroke="url(#rc-person-body)" strokeWidth="0.6" strokeLinecap="round"/>
          <path d="M73.5,21 L74,19.5" stroke="url(#rc-person-body)" strokeWidth="0.6" strokeLinecap="round"/>
        </g>

        {/* === FLAGS AT THE PEAK === */}

        {/* Flag pole 1 */}
        <g className="rc-flag1">
          <line x1="33" y1="5" x2="33" y2="13" stroke="#888" strokeWidth="0.6" strokeLinecap="round"/>
          <polygon points="33,5 33,9 37,7" fill="url(#rc-flag-red)"/>
          <circle cx="33" cy="4.8" r="0.5" fill="#ffcc00"/>
        </g>

        {/* Flag pole 2 */}
        <g className="rc-flag2">
          <line x1="37" y1="6" x2="37" y2="14" stroke="#888" strokeWidth="0.6" strokeLinecap="round"/>
          <polygon points="37,6 37,10 41,8" fill="url(#rc-flag-blue)"/>
          <circle cx="37" cy="5.8" r="0.5" fill="#ffcc00"/>
        </g>

        {/* === COASTER CAR WITH PASSENGERS (going over the hill) === */}
        <g className="rc-car" filter="url(#rc-shadow)">
          {/* Car shadow on track */}
          <ellipse cx="24" cy="19" rx="5" ry="1.2" fill="rgba(0,0,0,0.15)"/>

          {/* Car body - isometric box shape */}
          {/* Top face */}
          <polygon points="19,15 24,13.5 29,15 24,16.5" fill="url(#rc-car-front)" opacity="0.9"/>
          {/* Front face */}
          <polygon points="19,15 24,16.5 24,19 19,17.5" fill="url(#rc-car-body)"/>
          {/* Right face */}
          <polygon points="24,16.5 29,15 29,17.5 24,19" fill="#8a1010"/>

          {/* Wheel axles */}
          <ellipse cx="21" cy="18.5" rx="1" ry="0.5" fill="#333" className="rc-wheel1"/>
          <ellipse cx="27" cy="17" rx="1" ry="0.5" fill="#333" className="rc-wheel2"/>

          {/* Safety bar */}
          <path d="M20,14.5 Q24,13 28,14.5" fill="none" stroke="#666" strokeWidth="0.5" strokeLinecap="round"/>

          {/* Passenger 1 - front */}
          <g className="rc-passenger1">
            <circle cx="21.5" cy="12" r="1.5" fill="#f5d0a0"/>
            {/* Hair */}
            <path d="M20,11.5 Q21.5,10 23,11.5" fill="#5a3020" stroke="none"/>
            {/* Body */}
            <rect x="20.5" y="13.2" width="2" height="2.5" rx="0.6" fill="url(#rc-person-body)"/>
            {/* Arms raised in excitement */}
            <path d="M20.5,13.5 L19,10.5" stroke="url(#rc-person-body)" strokeWidth="0.8" strokeLinecap="round"/>
            <path d="M22.5,13.5 L24,10.5" stroke="url(#rc-person-body)" strokeWidth="0.8" strokeLinecap="round"/>
            {/* Open mouth (screaming) */}
            <ellipse cx="21.5" cy="12.8" rx="0.5" ry="0.4" fill="#4a2020"/>
            {/* Eyes */}
            <circle cx="21" cy="11.7" r="0.3" fill="#222"/>
            <circle cx="22" cy="11.7" r="0.3" fill="#222"/>
          </g>

          {/* Passenger 2 - middle */}
          <g className="rc-passenger2">
            <circle cx="24.5" cy="11.5" r="1.4" fill="#e8c090"/>
            {/* Hair */}
            <path d="M23.2,10.8 Q24.5,9.5 25.8,10.8" fill="#8a4020" stroke="none"/>
            {/* Body */}
            <rect x="23.5" y="12.6" width="2" height="2.3" rx="0.6" fill="url(#rc-person2-body)"/>
            {/* Arms raised */}
            <path d="M23.5,13 L22.2,10.2" stroke="url(#rc-person2-body)" strokeWidth="0.7" strokeLinecap="round"/>
            <path d="M25.5,13 L26.8,10.2" stroke="url(#rc-person2-body)" strokeWidth="0.7" strokeLinecap="round"/>
            {/* Excited expression */}
            <ellipse cx="24.5" cy="12.3" rx="0.4" ry="0.35" fill="#5a2020"/>
            <circle cx="24" cy="11.3" r="0.25" fill="#222"/>
            <circle cx="25" cy="11.3" r="0.25" fill="#222"/>
          </g>

          {/* Passenger 3 - back */}
          <g className="rc-passenger3">
            <circle cx="27.2" cy="11.8" r="1.3" fill="#f0d8b0"/>
            {/* Hat */}
            <rect x="26" y="10.2" width="2.4" height="0.8" rx="0.3" fill="#3355aa"/>
            <rect x="26.4" y="9.2" width="1.6" height="1.2" rx="0.4" fill="#3355aa"/>
            {/* Body */}
            <rect x="26.2" y="12.8" width="2" height="2.2" rx="0.6" fill="url(#rc-person3-body)"/>
            {/* One arm raised, one gripping */}
            <path d="M26.2,13.2 L25,10.8" stroke="url(#rc-person3-body)" strokeWidth="0.7" strokeLinecap="round"/>
            <path d="M28.2,13.2 L28.8,14" stroke="url(#rc-person3-body)" strokeWidth="0.7" strokeLinecap="round"/>
            {/* Eyes closed (scared) */}
            <line x1="26.7" y1="11.6" x2="27.2" y2="11.6" stroke="#222" strokeWidth="0.3"/>
            <line x1="27.5" y1="11.6" x2="28" y2="11.6" stroke="#222" strokeWidth="0.3"/>
            {/* Grimace */}
            <path d="M26.8,12.5 Q27.2,12.2 27.6,12.5" fill="none" stroke="#4a2020" strokeWidth="0.3"/>
          </g>
        </g>

        {/* === DECORATIVE DETAILS === */}

        {/* Speed lines behind car */}
        <line x1="14" y1="16" x2="17" y2="15.5" stroke="#aaddf0" strokeWidth="0.4" opacity="0.6"/>
        <line x1="13" y1="17.5" x2="16.5" y2="17" stroke="#aaddf0" strokeWidth="0.3" opacity="0.5"/>
        <line x1="14.5" y1="19" x2="17" y2="18.5" stroke="#aaddf0" strokeWidth="0.3" opacity="0.4"/>

        {/* Excitement stars/sparkles near passengers */}
        <g filter="url(#rc-glow)">
          <polygon points="19,9 19.3,9.8 20,9.5 19.4,10 19.6,10.8 19,10.2 18.4,10.8 18.6,10 18,9.5 18.7,9.8" fill="#fff44f" opacity="0.8"/>
          <polygon points="29,9 29.2,9.5 29.7,9.3 29.3,9.7 29.5,10.2 29,9.8 28.5,10.2 28.7,9.7 28.3,9.3 28.8,9.5" fill="#fff44f" opacity="0.6"/>
        </g>

        {/* Small bush on platform left */}
        <ellipse cx="12" cy="60" rx="3" ry="2" fill="#4a9040" filter="url(#rc-shadow)"/>
        <ellipse cx="11" cy="59.5" rx="2" ry="1.5" fill="#5aaa50"/>
        <ellipse cx="13.5" cy="59.8" rx="1.8" ry="1.3" fill="#4d9845"/>

        {/* Small bush on platform right */}
        <ellipse cx="75" cy="55" rx="2.5" ry="1.5" fill="#4a9040" filter="url(#rc-shadow)"/>
        <ellipse cx="74" cy="54.5" rx="1.8" ry="1.2" fill="#5aaa50"/>

        {/* Ticket booth (small kiosk on platform) */}
        <g filter="url(#rc-shadow)">
          {/* Booth body */}
          <rect x="55" y="50" width="5" height="7" rx="0.5" fill="#ffcc44"/>
          <rect x="60" y="50" width="2" height="7" rx="0" fill="#dda830"/>
          {/* Booth roof */}
          <polygon points="54,50 62.5,50 63,48.5 53.5,48.5" fill="#cc3030"/>
          {/* Booth window */}
          <rect x="56" y="51.5" width="3" height="2.5" rx="0.3" fill="#aaddf8"/>
          {/* Sign */}
          <rect x="55.5" y="48.5" width="4.5" height="1.5" rx="0.3" fill="#fff"/>
          <line x1="56.2" y1="49.2" x2="59.3" y2="49.2" stroke="#cc3030" strokeWidth="0.3"/>
        </g>

        {/* Person waiting at booth */}
        <g filter="url(#rc-shadow)">
          <circle cx="58" cy="59" r="1.5" fill="#f5d5a8"/>
          <rect x="57" y="60.3" width="2" height="3.5" rx="0.8" fill="#7744aa"/>
          {/* Arm pointing at booth */}
          <path d="M59,61 L60.5,59" stroke="#7744aa" strokeWidth="0.7" strokeLinecap="round"/>
          <circle cx="57.5" cy="58.7" r="0.25" fill="#222"/>
          <circle cx="58.5" cy="58.7" r="0.25" fill="#222"/>
          <path d="M57.5,59.8 Q58,60.1 58.5,59.8" fill="none" stroke="#8a4020" strokeWidth="0.25"/>
        </g>

        {/* Track end indicator lights */}
        <circle cx="8" cy="56" r="0.8" fill="#44ff44" filter="url(#rc-glow)"/>
        <circle cx="80" cy="51" r="0.8" fill="#ff4444" filter="url(#rc-glow)"/>
      </svg>
    </div>
  );
}
