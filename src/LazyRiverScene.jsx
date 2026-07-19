// LazyRiverScene.jsx
// Animated CSS classes:
//   .lzr-water-flow   - subtle water shimmer/movement animation
//   .lzr-tube1        - gentle bobbing animation for first inner tube
//   .lzr-tube2        - gentle bobbing animation for second inner tube
//   .lzr-tube3        - gentle bobbing animation for third inner tube
//   .lzr-palm-sway    - palm tree swaying in the breeze
//   .lzr-ripple       - water ripple pulse animation

export default function LazyRiverScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="lzr-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="lzr-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="lzr-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="lzr-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="lzr-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="lzr-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="lzr-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Water gradients */}
          <linearGradient id="lzr-water-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4fc3f7"/>
            <stop offset="40%" stopColor="#29b6f6"/>
            <stop offset="70%" stopColor="#0288d1"/>
            <stop offset="100%" stopColor="#0277bd"/>
          </linearGradient>
          <linearGradient id="lzr-water-deep" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0288d1"/>
            <stop offset="100%" stopColor="#01579b"/>
          </linearGradient>
          <linearGradient id="lzr-water-highlight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0.4)"/>
            <stop offset="50%" stopColor="rgba(255,255,255,0.1)"/>
            <stop offset="100%" stopColor="rgba(255,255,255,0)"/>
          </linearGradient>

          {/* Stone wall gradients */}
          <linearGradient id="lzr-stone-outer" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9e9e9e"/>
            <stop offset="30%" stopColor="#8d8d8d"/>
            <stop offset="70%" stopColor="#757575"/>
            <stop offset="100%" stopColor="#616161"/>
          </linearGradient>
          <linearGradient id="lzr-stone-inner" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8d8d8d"/>
            <stop offset="100%" stopColor="#5a5a5a"/>
          </linearGradient>
          <linearGradient id="lzr-stone-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6d6d6d"/>
            <stop offset="100%" stopColor="#4a4a4a"/>
          </linearGradient>

          {/* Inner tube gradients */}
          <linearGradient id="lzr-tube-red" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff5252"/>
            <stop offset="50%" stopColor="#e53935"/>
            <stop offset="100%" stopColor="#c62828"/>
          </linearGradient>
          <linearGradient id="lzr-tube-yellow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffee58"/>
            <stop offset="50%" stopColor="#fdd835"/>
            <stop offset="100%" stopColor="#f9a825"/>
          </linearGradient>
          <linearGradient id="lzr-tube-pink" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f48fb1"/>
            <stop offset="50%" stopColor="#ec407a"/>
            <stop offset="100%" stopColor="#c2185b"/>
          </linearGradient>

          {/* Palm tree gradients */}
          <linearGradient id="lzr-trunk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8d6e63"/>
            <stop offset="40%" stopColor="#a1887f"/>
            <stop offset="100%" stopColor="#6d4c41"/>
          </linearGradient>
          <linearGradient id="lzr-leaf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#66bb6a"/>
            <stop offset="50%" stopColor="#43a047"/>
            <stop offset="100%" stopColor="#2e7d32"/>
          </linearGradient>
          <linearGradient id="lzr-leaf-dark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4caf50"/>
            <stop offset="100%" stopColor="#1b5e20"/>
          </linearGradient>

          {/* Person skin/body */}
          <radialGradient id="lzr-skin" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#ffcc99"/>
            <stop offset="100%" stopColor="#e6a86e"/>
          </radialGradient>
          <radialGradient id="lzr-skin-dark" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#c68642"/>
            <stop offset="100%" stopColor="#8d5524"/>
          </radialGradient>

          {/* Tropical plant */}
          <linearGradient id="lzr-fern" x1="0" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#81c784"/>
            <stop offset="100%" stopColor="#388e3c"/>
          </linearGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#lzr-grass-top)" filter="url(#lzr-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#lzr-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#lzr-grass-right)"/>

        {/* === RIVER CHANNEL === */}
        {/* Outer stone wall of the winding river */}
        <g filter="url(#lzr-shadow)">
          {/* River path - winding S-shape across the platform */}
          {/* Outer wall left curve */}
          <path d="M15,56 Q20,50 30,51 Q42,52 48,56 Q55,60 65,58 Q74,56 78,53"
                fill="none" stroke="url(#lzr-stone-outer)" strokeWidth="4.5" strokeLinecap="round"/>
          {/* Inner wall left curve */}
          <path d="M17,53 Q22,48 31,48.5 Q42,49 47,53 Q54,57 64,55.5 Q72,54 76,51"
                fill="none" stroke="url(#lzr-stone-inner)" strokeWidth="3.5" strokeLinecap="round"/>
        </g>

        {/* Stone texture details on outer wall */}
        <g opacity="0.4">
          <rect x="17" y="54.5" width="2" height="1.2" rx="0.3" fill="#7a7a7a"/>
          <rect x="21" y="52" width="1.8" height="1" rx="0.3" fill="#6a6a6a"/>
          <rect x="26" y="51.5" width="2.2" height="1.3" rx="0.3" fill="#7a7a7a"/>
          <rect x="35" y="52.5" width="1.5" height="1" rx="0.3" fill="#6a6a6a"/>
          <rect x="42" y="54" width="2" height="1.2" rx="0.3" fill="#7a7a7a"/>
          <rect x="50" y="57" width="1.8" height="1" rx="0.3" fill="#6a6a6a"/>
          <rect x="57" y="58" width="2" height="1.1" rx="0.3" fill="#7a7a7a"/>
          <rect x="63" y="57" width="1.5" height="1" rx="0.3" fill="#6a6a6a"/>
          <rect x="70" y="55" width="2" height="1.2" rx="0.3" fill="#7a7a7a"/>
          <rect x="75" y="53" width="1.8" height="1" rx="0.3" fill="#6a6a6a"/>
        </g>

        {/* Water surface filling the channel */}
        <path d="M16,54.5 Q21,49 30.5,49.7 Q42,50.5 47.5,54.5 Q54.5,58.5 64.5,56.7 Q73,55 77,52
                 L76,51 Q72,54 64,55.5 Q54,57 47,53 Q42,49 31,48.5 Q22,48 17,53 Z"
              fill="url(#lzr-water-top)" className="lzr-water-flow"/>

        {/* Water highlights and ripples */}
        <path d="M20,52 Q25,49.5 32,50.2" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="0.4" strokeLinecap="round" className="lzr-ripple"/>
        <path d="M50,55.5 Q57,57 63,56" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.4" strokeLinecap="round" className="lzr-ripple"/>
        <path d="M35,51.5 Q39,52.5 43,53" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="0.3" strokeLinecap="round"/>
        <path d="M65,55 Q69,54 73,52.5" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.3" strokeLinecap="round"/>

        {/* === INNER TUBES WITH PEOPLE === */}

        {/* Person 1 - on red tube in left curve */}
        <g className="lzr-tube1" filter="url(#lzr-shadow)">
          {/* Tube shadow on water */}
          <ellipse cx="25" cy="51.5" rx="3.2" ry="1.8" fill="rgba(0,0,0,0.15)"/>
          {/* Inner tube */}
          <ellipse cx="25" cy="51" rx="3" ry="1.7" fill="url(#lzr-tube-red)"/>
          <ellipse cx="25" cy="51" rx="2" ry="1.1" fill="url(#lzr-water-deep)" opacity="0.6"/>
          {/* Tube highlight */}
          <path d="M22.5,50 Q25,49.2 27.5,50" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" strokeLinecap="round"/>
          {/* Person body - sitting in tube */}
          <ellipse cx="25" cy="49.5" rx="1.8" ry="1.2" fill="#4fc3f7" opacity="0.7"/>
          {/* Head */}
          <circle cx="25" cy="47.5" r="1.5" fill="url(#lzr-skin)"/>
          {/* Sunglasses */}
          <rect x="23.8" y="47" width="1" height="0.7" rx="0.3" fill="#333"/>
          <rect x="25.2" y="47" width="1" height="0.7" rx="0.3" fill="#333"/>
          <line x1="24.8" y1="47.3" x2="25.2" y2="47.3" stroke="#333" strokeWidth="0.2"/>
          {/* Hat */}
          <ellipse cx="25" cy="46.2" rx="2" ry="0.5" fill="#fff9c4"/>
          <rect x="24" y="45" width="2" height="1.3" rx="0.3" fill="#fff9c4"/>
          {/* Arms resting on tube */}
          <path d="M23.2,49.5 Q22,50 22.2,51" stroke="url(#lzr-skin)" strokeWidth="0.8" strokeLinecap="round" fill="none"/>
          <path d="M26.8,49.5 Q28,50 27.8,51" stroke="url(#lzr-skin)" strokeWidth="0.8" strokeLinecap="round" fill="none"/>
        </g>

        {/* Person 2 - on yellow tube in middle */}
        <g className="lzr-tube2" filter="url(#lzr-shadow)">
          {/* Tube shadow */}
          <ellipse cx="44" cy="53.5" rx="3" ry="1.7" fill="rgba(0,0,0,0.12)"/>
          {/* Inner tube */}
          <ellipse cx="44" cy="53" rx="2.8" ry="1.6" fill="url(#lzr-tube-yellow)"/>
          <ellipse cx="44" cy="53" rx="1.8" ry="1" fill="url(#lzr-water-deep)" opacity="0.6"/>
          {/* Tube highlight */}
          <path d="M41.8,52 Q44,51.3 46.2,52" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="0.4" strokeLinecap="round"/>
          {/* Person body */}
          <ellipse cx="44" cy="51.8" rx="1.6" ry="1.1" fill="#e57373" opacity="0.8"/>
          {/* Head */}
          <circle cx="44" cy="50" r="1.4" fill="url(#lzr-skin-dark)"/>
          {/* Smile */}
          <path d="M43.3,50.5 Q44,51 44.7,50.5" fill="none" stroke="#5d3a1a" strokeWidth="0.3" strokeLinecap="round"/>
          {/* Eyes */}
          <circle cx="43.5" cy="49.7" r="0.25" fill="#222"/>
          <circle cx="44.5" cy="49.7" r="0.25" fill="#222"/>
          {/* Hair */}
          <path d="M42.8,49 Q44,48.2 45.2,49" fill="#222" stroke="none"/>
          {/* Raised arm waving */}
          <path d="M45.5,51 Q46.5,49.5 47,48.5" stroke="#c68642" strokeWidth="0.8" strokeLinecap="round" fill="none"/>
          <circle cx="47" cy="48.2" r="0.5" fill="#c68642"/>
          {/* Other arm in water */}
          <path d="M42.5,52 Q41.5,52.5 41.5,53" stroke="#c68642" strokeWidth="0.7" strokeLinecap="round" fill="none"/>
        </g>

        {/* Person 3 - on pink tube on right side */}
        <g className="lzr-tube3" filter="url(#lzr-shadow)">
          {/* Tube shadow */}
          <ellipse cx="64" cy="56" rx="2.8" ry="1.6" fill="rgba(0,0,0,0.12)"/>
          {/* Inner tube */}
          <ellipse cx="64" cy="55.5" rx="2.7" ry="1.5" fill="url(#lzr-tube-pink)"/>
          <ellipse cx="64" cy="55.5" rx="1.7" ry="0.9" fill="url(#lzr-water-deep)" opacity="0.5"/>
          {/* Tube highlight */}
          <path d="M61.8,54.5 Q64,53.8 66.2,54.5" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="0.4" strokeLinecap="round"/>
          {/* Person body */}
          <ellipse cx="64" cy="54.2" rx="1.5" ry="1" fill="#80deea" opacity="0.8"/>
          {/* Head */}
          <circle cx="64" cy="52.5" r="1.3" fill="url(#lzr-skin)"/>
          {/* Ponytail */}
          <path d="M65,52 Q66,51.5 66.2,52.5 Q66,53.5 65.3,53" fill="#5d4037"/>
          <circle cx="64.5" cy="51.5" r="0.8" fill="#5d4037"/>
          {/* Face */}
          <circle cx="63.5" cy="52.3" r="0.2" fill="#333"/>
          <circle cx="64.3" cy="52.3" r="0.2" fill="#333"/>
          <path d="M63.5,53 Q64,53.3 64.5,53" fill="none" stroke="#c07060" strokeWidth="0.25" strokeLinecap="round"/>
          {/* Arms relaxed */}
          <path d="M62.6,54 Q61.5,54.5 61.5,55.5" stroke="#e6a86e" strokeWidth="0.7" strokeLinecap="round" fill="none"/>
          <path d="M65.4,54 Q66.5,54.5 66.5,55.5" stroke="#e6a86e" strokeWidth="0.7" strokeLinecap="round" fill="none"/>
        </g>

        {/* === TROPICAL PLANTS === */}

        {/* Palm tree - left side */}
        <g className="lzr-palm-sway" filter="url(#lzr-shadow)">
          {/* Trunk */}
          <path d="M12,56 Q11.5,48 12.5,40 Q13,36 13.5,32" stroke="url(#lzr-trunk)" strokeWidth="2" strokeLinecap="round" fill="none"/>
          {/* Trunk segments */}
          <path d="M11.5,53 Q12.3,52.8 13,53" stroke="#6d4c41" strokeWidth="0.3" fill="none"/>
          <path d="M11.6,50 Q12.3,49.7 12.9,50" stroke="#6d4c41" strokeWidth="0.3" fill="none"/>
          <path d="M11.8,47 Q12.4,46.7 13,47" stroke="#6d4c41" strokeWidth="0.3" fill="none"/>
          <path d="M12,44 Q12.5,43.7 13,44" stroke="#6d4c41" strokeWidth="0.3" fill="none"/>
          <path d="M12.2,41 Q12.7,40.7 13.2,41" stroke="#6d4c41" strokeWidth="0.3" fill="none"/>
          {/* Palm fronds */}
          <path d="M13.5,32 Q17,28 21,29 Q17,30 14,32" fill="url(#lzr-leaf)"/>
          <path d="M13.5,32 Q10,27 6,28 Q9,29.5 12.5,32" fill="url(#lzr-leaf-dark)"/>
          <path d="M13.5,32 Q15,26 18,24 Q16,27 14,31" fill="url(#lzr-leaf)"/>
          <path d="M13.5,32 Q8,30 5,32 Q8,32 12.5,33" fill="url(#lzr-leaf-dark)"/>
          <path d="M13.5,32 Q16,30 20,32 Q16,32 14,33" fill="url(#lzr-leaf)" opacity="0.8"/>
          {/* Coconuts */}
          <circle cx="13" cy="33" r="0.8" fill="#5d4037"/>
          <circle cx="14" cy="33.5" r="0.7" fill="#4e342e"/>
        </g>

        {/* Palm tree - right side */}
        <g filter="url(#lzr-shadow)">
          {/* Trunk */}
          <path d="M76,52 Q77,44 76.5,36 Q76,32 75.5,28" stroke="url(#lzr-trunk)" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          {/* Trunk segments */}
          <path d="M75.5,49 Q76.5,48.7 77,49" stroke="#6d4c41" strokeWidth="0.3" fill="none"/>
          <path d="M75.8,45 Q76.5,44.7 77,45" stroke="#6d4c41" strokeWidth="0.3" fill="none"/>
          <path d="M76,41 Q76.5,40.7 77,41" stroke="#6d4c41" strokeWidth="0.3" fill="none"/>
          <path d="M76,37 Q76.5,36.7 76.8,37" stroke="#6d4c41" strokeWidth="0.3" fill="none"/>
          {/* Palm fronds */}
          <path d="M75.5,28 Q79,24 83,25 Q79.5,26 76,28" fill="url(#lzr-leaf)"/>
          <path d="M75.5,28 Q72,23 68,24 Q71,25.5 74.5,28" fill="url(#lzr-leaf-dark)"/>
          <path d="M75.5,28 Q77,22 80,20 Q78,23 76,27" fill="url(#lzr-leaf)"/>
          <path d="M75.5,28 Q71,26 68,28 Q71,28 74.5,29" fill="url(#lzr-leaf-dark)"/>
          {/* Coconuts */}
          <circle cx="75" cy="29" r="0.7" fill="#5d4037"/>
          <circle cx="76" cy="29.5" r="0.6" fill="#4e342e"/>
        </g>

        {/* Tropical fern cluster - left near river */}
        <g>
          <path d="M18,57 Q16,54 14,55" fill="url(#lzr-fern)" opacity="0.9"/>
          <path d="M18,57 Q17,53.5 15.5,53" fill="url(#lzr-leaf)" opacity="0.8"/>
          <path d="M18,57 Q19,54 20,53.5" fill="url(#lzr-fern)" opacity="0.85"/>
          <path d="M18,57 Q20,55 21.5,55.5" fill="url(#lzr-leaf-dark)" opacity="0.7"/>
        </g>

        {/* Tropical fern cluster - right of river */}
        <g>
          <path d="M72,53 Q70,50.5 68,51" fill="url(#lzr-fern)" opacity="0.9"/>
          <path d="M72,53 Q71,50 69.5,49.5" fill="url(#lzr-leaf)" opacity="0.8"/>
          <path d="M72,53 Q73.5,50.5 75,50" fill="url(#lzr-fern)" opacity="0.85"/>
          <path d="M72,53 Q74,51.5 75.5,52" fill="url(#lzr-leaf-dark)" opacity="0.7"/>
        </g>

        {/* Small bush near middle */}
        <g filter="url(#lzr-soft)">
          <ellipse cx="50" cy="48" rx="2.5" ry="1.5" fill="url(#lzr-leaf)" opacity="0.9"/>
          <ellipse cx="48.5" cy="48.5" rx="1.8" ry="1.2" fill="url(#lzr-leaf-dark)" opacity="0.8"/>
          <ellipse cx="51.5" cy="48.5" rx="1.5" ry="1" fill="url(#lzr-fern)" opacity="0.7"/>
          {/* Small flowers */}
          <circle cx="49" cy="47.5" r="0.4" fill="#f48fb1"/>
          <circle cx="51" cy="47.3" r="0.35" fill="#ffab91"/>
        </g>

        {/* Decorative rocks along the channel edges */}
        <g opacity="0.7">
          <ellipse cx="33" cy="48.5" rx="1.2" ry="0.7" fill="#888" filter="url(#lzr-shadow)"/>
          <ellipse cx="55" cy="49" rx="1" ry="0.6" fill="#777"/>
          <ellipse cx="38" cy="57" rx="1.3" ry="0.7" fill="#888" filter="url(#lzr-shadow)"/>
          <ellipse cx="58" cy="59" rx="1" ry="0.6" fill="#777"/>
        </g>

        {/* Water splash effects near tubes */}
        <g filter="url(#lzr-glow)" opacity="0.5">
          <circle cx="22" cy="51" r="0.3" fill="#b3e5fc"/>
          <circle cx="23" cy="50.5" r="0.2" fill="#e1f5fe"/>
          <circle cx="46.5" cy="52.5" r="0.25" fill="#b3e5fc"/>
          <circle cx="62" cy="55" r="0.3" fill="#b3e5fc"/>
          <circle cx="66.5" cy="55.2" r="0.2" fill="#e1f5fe"/>
        </g>

        {/* Additional water current lines */}
        <g opacity="0.3">
          <path d="M19,52.5 Q22,51 25,51.5" fill="none" stroke="#fff" strokeWidth="0.25" strokeLinecap="round" strokeDasharray="1 1.5"/>
          <path d="M40,52 Q43,53 46,53.5" fill="none" stroke="#fff" strokeWidth="0.25" strokeLinecap="round" strokeDasharray="1 1.5"/>
          <path d="M60,55.5 Q63,55 66,55.2" fill="none" stroke="#fff" strokeWidth="0.25" strokeLinecap="round" strokeDasharray="1 1.5"/>
          <path d="M70,54 Q72,53.5 74,53" fill="none" stroke="#fff" strokeWidth="0.25" strokeLinecap="round" strokeDasharray="1 1.5"/>
        </g>

        {/* Small tropical bird on right palm */}
        <g>
          <ellipse cx="78" cy="35" rx="1" ry="0.7" fill="#f44336"/>
          <circle cx="79" cy="34.5" r="0.5" fill="#f44336"/>
          <path d="M79.5,34.5 L80.2,34.3 L79.5,34.7" fill="#ff9800"/>
          <circle cx="79.2" cy="34.3" r="0.15" fill="#111"/>
          <path d="M77,35 L76,35.5" stroke="#ff9800" strokeWidth="0.3" fill="none"/>
        </g>
      </svg>
    </div>
  )
}
