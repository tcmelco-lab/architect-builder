export default function HauntedHouse() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="hh-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="hh-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="hh-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.2" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="hh-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.4"/>
          </filter>
          <linearGradient id="hh-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="hh-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="hh-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>
          <linearGradient id="hh-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4e4478"/>
            <stop offset="100%" stopColor="#3d3565"/>
          </linearGradient>
          <linearGradient id="hh-wall-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a3060"/>
            <stop offset="100%" stopColor="#2a2248"/>
          </linearGradient>
          <linearGradient id="hh-roof-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f09040"/>
            <stop offset="50%" stopColor="#e07030"/>
            <stop offset="100%" stopColor="#cc6025"/>
          </linearGradient>
          <linearGradient id="hh-roof-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c05a20"/>
            <stop offset="100%" stopColor="#984815"/>
          </linearGradient>
          <linearGradient id="hh-door-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eba030"/>
            <stop offset="100%" stopColor="#c88020"/>
          </linearGradient>
          <linearGradient id="hh-win-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff4aa"/>
            <stop offset="100%" stopColor="#ffcc33"/>
          </linearGradient>
          <linearGradient id="hh-chimney-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5a5a5a"/>
            <stop offset="100%" stopColor="#444"/>
          </linearGradient>
          <linearGradient id="hh-pumpkin" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#ff9938"/>
            <stop offset="100%" stopColor="#e06010"/>
          </linearGradient>
          <linearGradient id="hh-ghost-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff"/>
            <stop offset="100%" stopColor="#dde0f0"/>
          </linearGradient>
          <linearGradient id="hh-tree-g" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8a6a40"/>
            <stop offset="100%" stopColor="#5a3a20"/>
          </linearGradient>
          <linearGradient id="hh-fence-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b08050"/>
            <stop offset="100%" stopColor="#806030"/>
          </linearGradient>
          <radialGradient id="hh-stone-g" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#aaa"/>
            <stop offset="100%" stopColor="#666"/>
          </radialGradient>
        </defs>

        {/*
          Geometry — front-facing house with side wall in perspective:
          Front face is flat (facing viewer), side wall recedes to the right.
          Platform is isometric diamond.

          Front wall: rect from (26,60) up to gable peak at (38,25).
                      Left edge x=26, right edge x=50, base y=60, eave y=38, peak y=25.
          Side wall: parallelogram (50,60)-(66,52)-(66,30)-(50,38).
                     Top edge (50,38)-(66,30) matches the roof right eave exactly.
          Roof right slope fills the quad (38,25)-(54,17)-(66,30)-(50,38).
        */}

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#hh-grass-top)" filter="url(#hh-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#hh-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#hh-grass-right)"/>

        {/* Fence */}
        <g filter="url(#hh-shadow)">
          <rect x="11" y="49" width="1.5" height="9" rx="0.3" fill="url(#hh-fence-g)"/>
          <rect x="15" y="49" width="1.5" height="9" rx="0.3" fill="url(#hh-fence-g)"/>
          <rect x="19" y="49" width="1.5" height="9" rx="0.3" fill="url(#hh-fence-g)"/>
          <rect x="10" y="51.5" width="12" height="1.3" rx="0.4" fill="#906040"/>
          <rect x="10" y="54.5" width="12" height="1.3" rx="0.4" fill="#906040"/>
          <polygon points="11,49 11.75,47.2 12.5,49" fill="#a07040"/>
          <polygon points="15,49 15.75,47.2 16.5,49" fill="#a07040"/>
          <polygon points="19,49 19.75,47.2 20.5,49" fill="#a07040"/>
        </g>

        {/* Dead tree */}
        <g filter="url(#hh-shadow)">
          <path d="M73,52 L73,28 Q73.5,27 74.5,27 Q75.5,27 76,28 L76,52 Z" fill="url(#hh-tree-g)"/>
          <path d="M74.5,27 L74,21 L75,18 L76,20 L77,15 L78,19 L79.5,12 L78,19 L76.5,24 L75.5,26" fill="none" stroke="#6a4a2a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M73.5,33 L70.5,28 L69,24" fill="none" stroke="#6a4a2a" strokeWidth="1.3" strokeLinecap="round"/>
          <path d="M75,31 L77.5,27 L78.5,24" fill="none" stroke="#5a3a1a" strokeWidth="1" strokeLinecap="round"/>
        </g>

        {/* Gravestone */}
        <g filter="url(#hh-shadow)">
          <ellipse cx="66" cy="50" rx="3.5" ry="1.3" fill="rgba(0,0,0,0.15)"/>
          <path d="M63.5,50 L63.5,43.5 Q63.5,41 66,41 Q68.5,41 68.5,43.5 L68.5,50 Z" fill="url(#hh-stone-g)"/>
          <line x1="66" y1="43" x2="66" y2="47.5" stroke="#555" strokeWidth="0.5"/>
          <line x1="64.8" y1="45" x2="67.2" y2="45" stroke="#555" strokeWidth="0.5"/>
        </g>

        {/* === HOUSE === */}

        {/* Side wall — parallelogram matching roof right eave on top */}
        <polygon points="50,38 66,30 66,52 50,60" fill="url(#hh-wall-side)"/>

        {/* Front wall — pentagon: rect + gable triangle */}
        <polygon points="26,60 50,60 50,38 38,25 26,38" fill="url(#hh-wall)" filter="url(#hh-shadow)"/>

        {/* Roof right slope — quad from peak to back-peak to side-wall-top corners */}
        <polygon points="38,25 54,17 66,30 50,38" fill="url(#hh-roof-side)"/>
        {/* Roof front gable (triangle with overhang) */}
        <polygon points="24,39 38,23 52,39" fill="url(#hh-roof-g)" filter="url(#hh-shadow)"/>
        {/* Roof underside thickness */}
        <polygon points="24,39 24,40.5 52,40.5 52,39" fill="#a04818" opacity="0.6"/>
        <polygon points="52,39 52,40.5 67,31.5 66,30" fill="#803810" opacity="0.5"/>
        {/* Shingle lines on right slope */}
        <line x1="42" y1="27" x2="61" y2="25" stroke="#b85520" strokeWidth="0.35" opacity="0.3"/>
        <line x1="44" y1="30" x2="63" y2="27" stroke="#b85520" strokeWidth="0.35" opacity="0.25"/>
        <line x1="47" y1="33" x2="64.5" y2="29" stroke="#b85520" strokeWidth="0.35" opacity="0.2"/>

        {/* Chimney — on right slope, drawn on top of roof */}
        <g>
          <rect x="56" y="17" width="4" height="11" rx="0.3" fill="url(#hh-chimney-g)"/>
          <rect x="55.5" y="16" width="5" height="2" rx="0.4" fill="#555"/>
          <circle cx="58" cy="13" r="1.2" fill="rgba(150,150,160,0.25)" className="hh3d-smoke1"/>
          <circle cx="58.5" cy="10" r="1" fill="rgba(150,150,160,0.15)" className="hh3d-smoke2"/>
        </g>

        {/* Door (on front wall, centered at x=38, base y=60) */}
        <path d="M35,60 L35,48 Q35,45 38,45 Q41,45 41,48 L41,60 Z" fill="url(#hh-door-g)" filter="url(#hh-shadow)"/>
        <path d="M35.5,59.5 L35.5,48.5 Q35.5,46 38,46 Q40.5,46 40.5,48.5 L40.5,59.5" fill="none" stroke="#c07818" strokeWidth="0.3"/>
        <circle cx="39.8" cy="53" r="0.8" fill="#b87820"/>
        <circle cx="39.8" cy="53" r="0.4" fill="#8a5a15"/>

        {/* Windows */}
        <g filter="url(#hh-glow)">
          <rect x="28" y="42" width="5" height="6" rx="0.5" fill="url(#hh-win-glow)" className="hh3d-win-blink"/>
          <line x1="30.5" y1="42" x2="30.5" y2="48" stroke="#cc9920" strokeWidth="0.35"/>
          <line x1="28" y1="45" x2="33" y2="45" stroke="#cc9920" strokeWidth="0.35"/>
        </g>
        <g filter="url(#hh-glow)">
          <rect x="43" y="42" width="5" height="6" rx="0.5" fill="url(#hh-win-glow)" className="hh3d-win-blink2"/>
          <line x1="45.5" y1="42" x2="45.5" y2="48" stroke="#cc9920" strokeWidth="0.35"/>
          <line x1="43" y1="45" x2="48" y2="45" stroke="#cc9920" strokeWidth="0.35"/>
        </g>

        {/* Pumpkin on roof */}
        <g filter="url(#hh-shadow)" className="hh3d-pumpkin">
          <ellipse cx="38" cy="22.5" rx="3" ry="2.5" fill="url(#hh-pumpkin)"/>
          <ellipse cx="38" cy="22.5" rx="1" ry="2.5" fill="none" stroke="rgba(180,60,10,0.3)" strokeWidth="0.4"/>
          <rect x="37.4" y="19.5" width="1.2" height="1.8" rx="0.5" fill="#4a8030"/>
          <path d="M38.8,20.2 Q40,19.7 40.5,20.3" fill="none" stroke="#5a9040" strokeWidth="0.5" strokeLinecap="round"/>
        </g>

        {/* Jack-o-lantern */}
        <g filter="url(#hh-shadow)">
          <ellipse cx="19" cy="60" rx="3" ry="2.5" fill="url(#hh-pumpkin)"/>
          <ellipse cx="19" cy="60" rx="1" ry="2.5" fill="none" stroke="rgba(180,60,10,0.3)" strokeWidth="0.3"/>
          <path d="M17.5,59.2 L18,58.7 L18.5,59.3" stroke="#220800" strokeWidth="0.5" fill="none"/>
          <path d="M19.5,59.2 L20,58.7 L20.5,59.3" stroke="#220800" strokeWidth="0.5" fill="none"/>
          <path d="M17.8,61 Q19,61.7 20.2,61" stroke="#220800" strokeWidth="0.5" fill="none"/>
          <rect x="18.4" y="57" width="1.2" height="1.4" rx="0.5" fill="#4a8030"/>
        </g>

        {/* Bat */}
        <g className="hh3d-bat">
          <ellipse cx="14" cy="10" rx="1.2" ry="1.6" fill="#2a2a2a"/>
          <path d="M12.8,10 Q10,8 8.5,9.2 Q10,9.7 11,10.7 Q10,10 9,10.7 Q11,10.5 12.8,10" fill="#222"/>
          <path d="M15.2,10 Q18,8 19.5,9.2 Q18,9.7 17,10.7 Q18,10 19,10.7 Q17,10.5 15.2,10" fill="#222"/>
          <circle cx="13.5" cy="9.3" r="0.3" fill="#ffee55"/>
          <circle cx="14.5" cy="9.3" r="0.3" fill="#ffee55"/>
        </g>

        {/* Ghost */}
        <g className="hh3d-ghost" filter="url(#hh-soft)">
          <path d="M74,38 Q74,32 78,32 Q82,32 82,38 L82,46 Q81.2,44.8 80.5,46 Q79.5,44.8 78.5,46 Q77.5,44.8 76.5,46 Q75.5,44.8 74,46 Z" fill="url(#hh-ghost-g)" opacity="0.9"/>
          <circle cx="76.5" cy="36.5" r="1.1" fill="#2a2a2a"/>
          <circle cx="79.5" cy="36.5" r="1.1" fill="#2a2a2a"/>
          <ellipse cx="78" cy="40" rx="0.7" ry="1" fill="#444"/>
        </g>

        {/* Skeleton */}
        <g className="hh3d-skeleton">
          <circle cx="14" cy="46" r="2.5" fill="#f2ecda" stroke="#c8bfa0" strokeWidth="0.3"/>
          <circle cx="13.2" cy="45.5" r="0.6" fill="#1a1a1a"/>
          <circle cx="14.8" cy="45.5" r="0.6" fill="#1a1a1a"/>
          <path d="M13,47.2 L13.4,47.5 L14,47.2 L14.6,47.5 L15,47.2" stroke="#aaa090" strokeWidth="0.3" fill="none"/>
          <rect x="13.5" y="48.5" width="1" height="4.5" rx="0.3" fill="#e8dcc8"/>
          <path d="M12.5,49.5 Q14,50 15.5,49.5" stroke="#d8ccb0" strokeWidth="0.5" fill="none"/>
          <path d="M12.8,50.5 Q14,50.9 15.2,50.5" stroke="#d8ccb0" strokeWidth="0.5" fill="none"/>
          <path d="M13.5,48.5 Q11.5,50.5 11,52.5" stroke="#e8dcc8" strokeWidth="0.8" strokeLinecap="round" fill="none" className="hh3d-sk-arm-l"/>
          <path d="M14.5,48.5 Q16.5,50.5 17,52.5" stroke="#e8dcc8" strokeWidth="0.8" strokeLinecap="round" fill="none" className="hh3d-sk-arm-r"/>
          <path d="M13.5,53 L13,57" stroke="#e8dcc8" strokeWidth="0.8" strokeLinecap="round" fill="none"/>
          <path d="M14.5,53 L15,57" stroke="#e8dcc8" strokeWidth="0.8" strokeLinecap="round" fill="none"/>
        </g>

        {/* Werewolf — with 2-part jointed legs (thigh + shin) */}
        <g className="hh3d-wolf">
          {/* Body */}
          <ellipse cx="34" cy="55" rx="5.5" ry="3.5" fill="#4a4040" filter="url(#hh-shadow)"/>
          {/* Neck connecting body to head */}
          <ellipse cx="29.5" cy="54.5" rx="2.2" ry="2" fill="#454040"/>
          {/* Head */}
          <ellipse cx="28" cy="52.5" rx="2.5" ry="2" fill="#3a3535"/>
          {/* Ears */}
          <polygon points="27.2,50.8 26.8,49 28,50.5" fill="#3a3535"/>
          <polygon points="29,50.5 29.2,48.5 30,50.2" fill="#3a3535"/>
          <polygon points="27.4,50.6 27.1,49.4 27.9,50.4" fill="#5a3545" opacity="0.5"/>
          <polygon points="29.1,50.3 29.3,49 29.8,50.1" fill="#5a3545" opacity="0.5"/>
          {/* Eyes */}
          <ellipse cx="27.2" cy="52" rx="0.5" ry="0.4" fill="#ffcc00"/>
          <ellipse cx="28.8" cy="51.8" rx="0.5" ry="0.4" fill="#ffcc00"/>
          <ellipse cx="27.2" cy="52" rx="0.2" ry="0.35" fill="#111"/>
          <ellipse cx="28.8" cy="51.8" rx="0.2" ry="0.35" fill="#111"/>
          {/* Muzzle */}
          <ellipse cx="26.2" cy="53.2" rx="1.4" ry="0.9" fill="#3d3030"/>
          <ellipse cx="25.5" cy="52.8" rx="0.5" ry="0.35" fill="#111"/>
          {/* Legs — single continuous path each (thigh→knee→shin→paw) */}
          <path d="M30.5,57.5 L29.8,60 L30.2,63" stroke="#4a4040" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" className="hh3d-wf-leg1"/>
          <path d="M32.5,57.8 L32,60 L32.5,63" stroke="#4a4040" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" className="hh3d-wf-leg2"/>
          <path d="M36,57.5 L36.5,60 L36,63" stroke="#4a4040" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" className="hh3d-wf-leg3"/>
          <path d="M38,57 L38.5,60 L38,63" stroke="#4a4040" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" className="hh3d-wf-leg4"/>
          {/* Paws */}
          <ellipse cx="30.2" cy="63.5" rx="1.2" ry="0.7" fill="#2a2525"/>
          <ellipse cx="32.5" cy="63.5" rx="1.2" ry="0.7" fill="#2a2525"/>
          <ellipse cx="36" cy="63.5" rx="1.2" ry="0.7" fill="#2a2525"/>
          <ellipse cx="38" cy="63.5" rx="1.2" ry="0.7" fill="#2a2525"/>
          {/* Tail */}
          <path d="M39,54 Q41.5,52 42,53.5 Q41,55 39.5,56" fill="#4a4040"/>
        </g>
      </svg>
    </div>
  )
}
