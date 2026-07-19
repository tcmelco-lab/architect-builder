export default function FerrisWheelScene() {
  // Wheel center and radius
  const cx = 50, cy = 32, r = 18

  // 6 gondola positions at 60-degree intervals
  const gondolas = [0, 60, 120, 180, 240, 300].map((deg, i) => {
    const rad = (deg - 90) * Math.PI / 180
    const x = cx + r * Math.cos(rad)
    const y = cy + r * Math.sin(rad)
    return { x, y, deg, i }
  })

  const colors = ['#e04040', '#3070d0', '#e0b020', '#30a050', '#8040c0', '#e07020']

  // 12 lights around the rim
  const lights = Array.from({ length: 12 }, (_, i) => {
    const deg = i * 30
    const rad = (deg - 90) * Math.PI / 180
    const x = cx + (r + 1) * Math.cos(rad)
    const y = cy + (r + 1) * Math.sin(rad)
    return { x, y, i }
  })

  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 100 85" className="hh-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="fw-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="fw-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <linearGradient id="fw-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="fw-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="fw-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>
          <linearGradient id="fw-metal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c0c8d0"/>
            <stop offset="40%" stopColor="#8898a8"/>
            <stop offset="100%" stopColor="#606870"/>
          </linearGradient>
          <linearGradient id="fw-metal-dark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9aa0a8"/>
            <stop offset="100%" stopColor="#505860"/>
          </linearGradient>
          <radialGradient id="fw-hub" cx="0.4" cy="0.3">
            <stop offset="0%" stopColor="#e0e8f0"/>
            <stop offset="100%" stopColor="#708090"/>
          </radialGradient>
          <linearGradient id="fw-booth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e85050"/>
            <stop offset="100%" stopColor="#c03030"/>
          </linearGradient>
          <linearGradient id="fw-booth-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b02828"/>
            <stop offset="100%" stopColor="#881818"/>
          </linearGradient>
        </defs>

        {/* Platform */}
        <polygon points="50,75 92,60 50,48 8,60" fill="url(#fw-grass-top)" filter="url(#fw-shadow)"/>
        <polygon points="8,60 50,75 50,80 8,65" fill="url(#fw-grass-front)"/>
        <polygon points="92,60 50,75 50,80 92,65" fill="url(#fw-grass-right)"/>

        {/* Ticket booth (left side) */}
        <g filter="url(#fw-shadow)">
          <rect x="14" y="56" width="9" height="9" rx="0.5" fill="url(#fw-booth)"/>
          <polygon points="23,56 28,53.5 28,62.5 23,65" fill="url(#fw-booth-side)"/>
          <polygon points="13,56 23,56 28,53.5 18,53.5" fill="#ffe880"/>
          <rect x="15.5" y="58" width="6" height="4" rx="0.5" fill="#2a1a40"/>
          <rect x="16" y="58.5" width="5" height="3" rx="0.3" fill="#ffe880" opacity="0.5"/>
          <rect x="15.5" y="56.5" width="6" height="1.3" rx="0.3" fill="#fff" opacity="0.7"/>
        </g>

        {/* A-frame support — fixed, legs go from platform to hub center */}
        <g filter="url(#fw-shadow)">
          {/* Left leg */}
          <polygon points="43,67 45,67 49,32 48,32" fill="url(#fw-metal)" stroke="#505860" strokeWidth="0.3"/>
          {/* Right leg */}
          <polygon points="55,67 57,67 52,32 51,32" fill="url(#fw-metal)" stroke="#505860" strokeWidth="0.3"/>
          {/* Cross brace */}
          <rect x="45" y="52" width="10" height="1.5" rx="0.4" fill="url(#fw-metal-dark)"/>
          {/* Axle bearing plate */}
          <rect x="47" y="30.5" width="6" height="3" rx="0.8" fill="url(#fw-metal-dark)" stroke="#404850" strokeWidth="0.3"/>
        </g>

        {/* Spinning wheel group — rotates around (cx, cy) */}
        <g className="fw3d-wheel" style={{ transformOrigin: `${cx}px ${cy}px` }}>
          {/* Outer rim */}
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#606878" strokeWidth="2.5"/>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#a0aab8" strokeWidth="0.8" opacity="0.4"/>
          {/* Inner structural ring */}
          <circle cx={cx} cy={cy} r={r * 0.6} fill="none" stroke="#808890" strokeWidth="0.6" opacity="0.4"/>

          {/* Spokes — from hub to each gondola attachment point */}
          {gondolas.map((g, i) => (
            <line key={`spoke-${i}`} x1={cx} y1={cy} x2={g.x} y2={g.y} stroke="#8090a0" strokeWidth="1"/>
          ))}

          {/* Cross spokes (inner to outer for structural detail) */}
          {gondolas.map((g, i) => {
            const next = gondolas[(i + 1) % 6]
            const mx1 = cx + (g.x - cx) * 0.6
            const my1 = cy + (g.y - cy) * 0.6
            const mx2 = cx + (next.x - cx) * 0.6
            const my2 = cy + (next.y - cy) * 0.6
            return <line key={`cross-${i}`} x1={mx1} y1={my1} x2={mx2} y2={my2} stroke="#8090a0" strokeWidth="0.4" opacity="0.5"/>
          })}

          {/* Gondola cars — translate to position, counter-rotate around local origin */}
          {gondolas.map((g, i) => (
            <g key={`gondola-${i}`} transform={`translate(${g.x}, ${g.y})`}>
              <g className="fw3d-gondola">
                {/* Hanger arm */}
                <line x1="0" y1="0" x2="0" y2="3" stroke="#555" strokeWidth="0.6"/>
                {/* Roof bar */}
                <rect x="-2.5" y="2.5" width="5" height="1" rx="0.5" fill="#444"/>
                {/* Cabin */}
                <rect x="-3" y="3" width="6" height="4.5" rx="1.5" fill={colors[i]}/>
                {/* Window */}
                <rect x="-2" y="3.8" width="4" height="2.2" rx="0.8" fill="rgba(255,255,255,0.3)"/>
              </g>
            </g>
          ))}

          {/* Rim lights — 12 evenly spaced on the outer rim */}
          {lights.map((l, i) => (
            <circle key={`light-${i}`} cx={l.x} cy={l.y} r="1" fill="#ffe066" filter="url(#fw-glow)"
              className={`fw3d-light fwl${(i % 6) + 1}`}/>
          ))}
        </g>

        {/* Hub (on top of everything, static appearance) */}
        <circle cx={cx} cy={cy} r="3" fill="url(#fw-hub)" stroke="#505860" strokeWidth="0.5"/>
        <circle cx={cx} cy={cy} r="1.2" fill="#c0c8d0"/>

        {/* People watching */}
        <g filter="url(#fw-shadow)">
          <ellipse cx="68" cy="66" rx="1.8" ry="0.7" fill="rgba(0,0,0,0.15)"/>
          <rect x="67" y="61" width="2.2" height="5" rx="0.9" fill="#4488cc"/>
          <circle cx="68.1" cy="59.5" r="1.7" fill="#f0d0a0"/>
          <path d="M66.5,59 Q68.1,57.5 69.7,59" fill="#5a3020"/>
        </g>
        <g filter="url(#fw-shadow)">
          <ellipse cx="73" cy="63.5" rx="1.8" ry="0.7" fill="rgba(0,0,0,0.15)"/>
          <rect x="72" y="58.5" width="2.2" height="5" rx="0.9" fill="#cc4488"/>
          <circle cx="73.1" cy="57" r="1.7" fill="#f0c890"/>
          <path d="M71.5,56.5 Q73.1,55 74.7,56.5" fill="#1a1a1a"/>
        </g>
        <g filter="url(#fw-shadow)">
          <ellipse cx="37" cy="70" rx="1.8" ry="0.7" fill="rgba(0,0,0,0.15)"/>
          <rect x="36" y="65" width="2.2" height="5" rx="0.9" fill="#44aa66"/>
          <circle cx="37.1" cy="63.5" r="1.7" fill="#e8c090"/>
          <path d="M35.5,63 Q37.1,61.5 38.7,63" fill="#804020"/>
        </g>
      </svg>
    </div>
  )
}
