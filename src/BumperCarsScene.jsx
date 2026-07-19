// BumperCarsScene.jsx
// Animated CSS classes:
//   .bc-car1 - first bumper car (can wobble/bounce)
//   .bc-car2 - second bumper car (can wobble/bounce)
//   .bc-car3 - third bumper car (can wobble/bounce)
//   .bc-spark1, .bc-spark2, .bc-spark3 - sparks on poles (can flicker/pulse)
//   .bc-kid1, .bc-kid2, .bc-kid3 - kids driving (can sway)

export default function BumperCarsScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="bc-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="bc-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="bc-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="bc-spark-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="0.8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="bc-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="bc-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="bc-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Arena floor gradient */}
          <radialGradient id="bc-floor" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#5a5a6e"/>
            <stop offset="70%" stopColor="#3d3d50"/>
            <stop offset="100%" stopColor="#2a2a3a"/>
          </radialGradient>

          {/* Arena wall gradient */}
          <linearGradient id="bc-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8e0d0"/>
            <stop offset="50%" stopColor="#c8c0b0"/>
            <stop offset="100%" stopColor="#a89888"/>
          </linearGradient>
          <linearGradient id="bc-wall-inner" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d0c8b8"/>
            <stop offset="100%" stopColor="#9a8a78"/>
          </linearGradient>

          {/* Bumper car body gradients */}
          <linearGradient id="bc-car1-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff5555"/>
            <stop offset="50%" stopColor="#dd3333"/>
            <stop offset="100%" stopColor="#aa2020"/>
          </linearGradient>
          <linearGradient id="bc-car2-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4488ff"/>
            <stop offset="50%" stopColor="#2266dd"/>
            <stop offset="100%" stopColor="#1144aa"/>
          </linearGradient>
          <linearGradient id="bc-car3-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffcc22"/>
            <stop offset="50%" stopColor="#ddaa00"/>
            <stop offset="100%" stopColor="#aa8800"/>
          </linearGradient>

          {/* Rubber bumper gradient */}
          <linearGradient id="bc-bumper" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#333"/>
            <stop offset="50%" stopColor="#1a1a1a"/>
            <stop offset="100%" stopColor="#0a0a0a"/>
          </linearGradient>

          {/* Pole gradient */}
          <linearGradient id="bc-pole" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#bbb"/>
            <stop offset="40%" stopColor="#eee"/>
            <stop offset="100%" stopColor="#999"/>
          </linearGradient>

          {/* Ceiling grid gradient */}
          <linearGradient id="bc-ceiling" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#555"/>
            <stop offset="100%" stopColor="#333"/>
          </linearGradient>

          {/* Kid skin */}
          <linearGradient id="bc-skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffd5a5"/>
            <stop offset="100%" stopColor="#e8b888"/>
          </linearGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#bc-grass-top)" filter="url(#bc-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#bc-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#bc-grass-right)"/>

        {/* Arena floor - isometric ellipse on platform */}
        <ellipse cx="45" cy="56" rx="28" ry="10" fill="url(#bc-floor)" opacity="0.9"/>

        {/* Floor markings - concentric rings */}
        <ellipse cx="45" cy="56" rx="24" ry="8.5" fill="none" stroke="#5a5a70" strokeWidth="0.4" strokeDasharray="2,1.5"/>
        <ellipse cx="45" cy="56" rx="18" ry="6.5" fill="none" stroke="#5a5a70" strokeWidth="0.3" strokeDasharray="1.5,1"/>
        <ellipse cx="45" cy="56" rx="12" ry="4.5" fill="none" stroke="#5a5a70" strokeWidth="0.25" strokeDasharray="1,1"/>

        {/* Arena wall - back portion (drawn behind cars) */}
        <path d="M17,49 Q45,40 73,49" fill="none" stroke="url(#bc-wall)" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M17,49 Q45,40.5 73,49" fill="none" stroke="#b8a898" strokeWidth="1.2" strokeLinecap="round"/>
        {/* Padding/bumper strip on wall */}
        <path d="M19,49.5 Q45,41 71,49.5" fill="none" stroke="#ff6655" strokeWidth="0.8" strokeDasharray="2,1" opacity="0.7"/>

        {/* Ceiling grid structure */}
        <g opacity="0.6">
          {/* Main grid frame */}
          <path d="M15,12 L75,12 L75,16 L15,16 Z" fill="url(#bc-ceiling)" opacity="0.4"/>
          {/* Grid lines */}
          <line x1="20" y1="12" x2="20" y2="16" stroke="#666" strokeWidth="0.3"/>
          <line x1="28" y1="12" x2="28" y2="16" stroke="#666" strokeWidth="0.3"/>
          <line x1="36" y1="12" x2="36" y2="16" stroke="#666" strokeWidth="0.3"/>
          <line x1="44" y1="12" x2="44" y2="16" stroke="#666" strokeWidth="0.3"/>
          <line x1="52" y1="12" x2="52" y2="16" stroke="#666" strokeWidth="0.3"/>
          <line x1="60" y1="12" x2="60" y2="16" stroke="#666" strokeWidth="0.3"/>
          <line x1="68" y1="12" x2="68" y2="16" stroke="#666" strokeWidth="0.3"/>
          <line x1="15" y1="14" x2="75" y2="14" stroke="#666" strokeWidth="0.3"/>
          {/* Conductive strips */}
          <rect x="15" y="13.5" width="60" height="1" rx="0.3" fill="#777" opacity="0.5"/>
        </g>

        {/* === BUMPER CAR 1 (Red) - left area === */}
        <g className="bc-car1" filter="url(#bc-shadow)">
          {/* Pole from car to ceiling */}
          <rect x="29.5" y="16" width="1" height="28" fill="url(#bc-pole)"/>
          {/* Spark at top of pole */}
          <g className="bc-spark1" filter="url(#bc-spark-glow)">
            <circle cx="30" cy="16" r="1.5" fill="#ffee44" opacity="0.8"/>
            <line x1="28.5" y1="15.5" x2="27.5" y2="14.5" stroke="#ffff88" strokeWidth="0.4"/>
            <line x1="31.5" y1="15" x2="32.5" y2="14" stroke="#ffff88" strokeWidth="0.4"/>
            <line x1="30" y1="14.5" x2="30" y2="13.5" stroke="#ffee44" strokeWidth="0.3"/>
          </g>
          {/* Car body - isometric oval shape */}
          <ellipse cx="30" cy="54" rx="6" ry="3.2" fill="url(#bc-car1-body)"/>
          {/* Rubber bumper ring */}
          <ellipse cx="30" cy="54" rx="7" ry="3.8" fill="none" stroke="url(#bc-bumper)" strokeWidth="1.5"/>
          <ellipse cx="30" cy="54" rx="7" ry="3.8" fill="none" stroke="#444" strokeWidth="0.5"/>
          {/* Car top/seat area */}
          <ellipse cx="30" cy="53" rx="4.5" ry="2.3" fill="#cc2828"/>
          {/* Steering wheel */}
          <ellipse cx="28.5" cy="52.5" rx="1.2" ry="0.6" fill="#333" stroke="#555" strokeWidth="0.3"/>
          {/* Kid 1 in car */}
          <g className="bc-kid1">
            {/* Head */}
            <circle cx="30" cy="47" r="2.2" fill="url(#bc-skin)"/>
            {/* Hair */}
            <path d="M28,46 Q30,44.5 32,46" fill="#4a2a10" stroke="none"/>
            <ellipse cx="30" cy="45.5" rx="2" ry="1" fill="#4a2a10"/>
            {/* Eyes */}
            <circle cx="29.3" cy="47.2" r="0.4" fill="#222"/>
            <circle cx="30.7" cy="47.2" r="0.4" fill="#222"/>
            {/* Mouth - excited */}
            <path d="M29.3,48.2 Q30,48.8 30.7,48.2" stroke="#aa5533" strokeWidth="0.3" fill="none"/>
            {/* Body */}
            <rect x="28.5" y="49" width="3" height="3.5" rx="1" fill="#ff4444"/>
            {/* Arms on steering */}
            <path d="M28.5,50.5 L27.5,52" stroke="url(#bc-skin)" strokeWidth="0.8" strokeLinecap="round"/>
            <path d="M31.5,50.5 L32,52" stroke="url(#bc-skin)" strokeWidth="0.8" strokeLinecap="round"/>
          </g>
        </g>

        {/* === BUMPER CAR 2 (Blue) - right area === */}
        <g className="bc-car2" filter="url(#bc-shadow)">
          {/* Pole from car to ceiling */}
          <rect x="57.5" y="16" width="1" height="30" fill="url(#bc-pole)"/>
          {/* Spark at top of pole */}
          <g className="bc-spark2" filter="url(#bc-spark-glow)">
            <circle cx="58" cy="16" r="1.5" fill="#ffee44" opacity="0.8"/>
            <line x1="56.5" y1="15" x2="55.5" y2="14" stroke="#ffff88" strokeWidth="0.4"/>
            <line x1="59.5" y1="15.5" x2="60.5" y2="14.5" stroke="#ffff88" strokeWidth="0.4"/>
            <line x1="57.5" y1="14" x2="57" y2="13" stroke="#ffee44" strokeWidth="0.3"/>
          </g>
          {/* Car body - isometric oval shape */}
          <ellipse cx="58" cy="56" rx="6" ry="3.2" fill="url(#bc-car2-body)"/>
          {/* Rubber bumper ring */}
          <ellipse cx="58" cy="56" rx="7" ry="3.8" fill="none" stroke="url(#bc-bumper)" strokeWidth="1.5"/>
          <ellipse cx="58" cy="56" rx="7" ry="3.8" fill="none" stroke="#444" strokeWidth="0.5"/>
          {/* Car top/seat area */}
          <ellipse cx="58" cy="55" rx="4.5" ry="2.3" fill="#1a55cc"/>
          {/* Steering wheel */}
          <ellipse cx="56.5" cy="54.5" rx="1.2" ry="0.6" fill="#333" stroke="#555" strokeWidth="0.3"/>
          {/* Kid 2 in car */}
          <g className="bc-kid2">
            {/* Head */}
            <circle cx="58" cy="49" r="2.2" fill="url(#bc-skin)"/>
            {/* Hair - pigtails */}
            <ellipse cx="58" cy="47.5" rx="2.2" ry="1.2" fill="#8b4513"/>
            <circle cx="56" cy="47.8" r="0.8" fill="#8b4513"/>
            <circle cx="60" cy="47.8" r="0.8" fill="#8b4513"/>
            {/* Eyes */}
            <circle cx="57.3" cy="49.2" r="0.4" fill="#222"/>
            <circle cx="58.7" cy="49.2" r="0.4" fill="#222"/>
            {/* Mouth - laughing */}
            <path d="M57.2,50.3 Q58,50.9 58.8,50.3" stroke="#aa5533" strokeWidth="0.3" fill="#fff" fillOpacity="0.3"/>
            {/* Body */}
            <rect x="56.5" y="51" width="3" height="3.5" rx="1" fill="#44aaff"/>
            {/* Arms */}
            <path d="M56.5,52.5 L55.5,54" stroke="url(#bc-skin)" strokeWidth="0.8" strokeLinecap="round"/>
            <path d="M59.5,52.5 L60.5,54" stroke="url(#bc-skin)" strokeWidth="0.8" strokeLinecap="round"/>
          </g>
        </g>

        {/* === BUMPER CAR 3 (Yellow) - center-back area === */}
        <g className="bc-car3" filter="url(#bc-shadow)">
          {/* Pole from car to ceiling */}
          <rect x="44" y="16" width="1" height="24" fill="url(#bc-pole)"/>
          {/* Spark at top of pole */}
          <g className="bc-spark3" filter="url(#bc-spark-glow)">
            <circle cx="44.5" cy="16" r="1.3" fill="#ffee44" opacity="0.7"/>
            <line x1="43" y1="15" x2="42" y2="14" stroke="#ffff88" strokeWidth="0.35"/>
            <line x1="46" y1="15.5" x2="47" y2="14.5" stroke="#ffff88" strokeWidth="0.35"/>
          </g>
          {/* Car body - isometric oval shape */}
          <ellipse cx="44.5" cy="49.5" rx="5.5" ry="2.8" fill="url(#bc-car3-body)"/>
          {/* Rubber bumper ring */}
          <ellipse cx="44.5" cy="49.5" rx="6.5" ry="3.4" fill="none" stroke="url(#bc-bumper)" strokeWidth="1.4"/>
          <ellipse cx="44.5" cy="49.5" rx="6.5" ry="3.4" fill="none" stroke="#444" strokeWidth="0.4"/>
          {/* Car top/seat area */}
          <ellipse cx="44.5" cy="48.5" rx="4" ry="2" fill="#cc9900"/>
          {/* Steering wheel */}
          <ellipse cx="43" cy="48" rx="1.1" ry="0.55" fill="#333" stroke="#555" strokeWidth="0.3"/>
          {/* Kid 3 in car */}
          <g className="bc-kid3">
            {/* Head */}
            <circle cx="44.5" cy="42.5" r="2" fill="url(#bc-skin)"/>
            {/* Hair - spiky */}
            <path d="M42.8,41.5 L43.2,40 L44,41.2 L44.5,39.8 L45,41.2 L45.8,40 L46.2,41.5" fill="#222" stroke="none"/>
            {/* Eyes */}
            <circle cx="43.8" cy="42.7" r="0.35" fill="#222"/>
            <circle cx="45.2" cy="42.7" r="0.35" fill="#222"/>
            {/* Mouth */}
            <path d="M43.8,43.7 Q44.5,44.2 45.2,43.7" stroke="#aa5533" strokeWidth="0.3" fill="none"/>
            {/* Body */}
            <rect x="43" y="44.5" width="3" height="3" rx="1" fill="#44cc44"/>
            {/* Arms */}
            <path d="M43,45.8 L42,47.5" stroke="url(#bc-skin)" strokeWidth="0.7" strokeLinecap="round"/>
            <path d="M46,45.8 L47,47.5" stroke="url(#bc-skin)" strokeWidth="0.7" strokeLinecap="round"/>
          </g>
        </g>

        {/* Arena wall - front portion (drawn in front of cars) */}
        <path d="M17,60 Q45,68 73,60" fill="none" stroke="url(#bc-wall)" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M17,60 Q45,68.5 73,60" fill="none" stroke="#a89080" strokeWidth="1"/>
        {/* Bumper strip on front wall */}
        <path d="M19,60.5 Q45,68 71,60.5" fill="none" stroke="#ff6655" strokeWidth="0.8" strokeDasharray="2,1" opacity="0.7"/>

        {/* Arena wall side pillars */}
        <rect x="15" y="47" width="2.5" height="14" rx="0.8" fill="url(#bc-wall)" filter="url(#bc-shadow)"/>
        <rect x="72.5" y="47" width="2.5" height="14" rx="0.8" fill="url(#bc-wall)" filter="url(#bc-shadow)"/>
        {/* Light indicators on pillars */}
        <circle cx="16.25" cy="49" r="0.7" fill="#44ff44" opacity="0.8"/>
        <circle cx="73.75" cy="49" r="0.7" fill="#ff4444" opacity="0.8"/>

        {/* Impact stars - collision effect between car1 and car3 */}
        <g filter="url(#bc-spark-glow)" opacity="0.7">
          <polygon points="36,51 37,50 37.5,51 38.5,50.5 38,51.5 39,52 38,52 38.5,53 37.5,52.5 37,53 37,52 36,52.5" fill="#ffee44"/>
        </g>

        {/* Sign above arena - "BUMPER CARS" */}
        <g filter="url(#bc-glow)">
          <rect x="30" y="6" width="30" height="5" rx="1.5" fill="#220044" stroke="#ff44ff" strokeWidth="0.4"/>
          <rect x="31" y="7" width="28" height="3" rx="0.8" fill="none" stroke="#ff88ff" strokeWidth="0.2" opacity="0.6"/>
          {/* Neon-style dots */}
          <circle cx="33" cy="8.5" r="0.4" fill="#ff44ff"/>
          <circle cx="36" cy="8.5" r="0.4" fill="#44ffff"/>
          <circle cx="39" cy="8.5" r="0.4" fill="#ff44ff"/>
          <circle cx="42" cy="8.5" r="0.4" fill="#44ffff"/>
          <circle cx="45" cy="8.5" r="0.4" fill="#ff44ff"/>
          <circle cx="48" cy="8.5" r="0.4" fill="#44ffff"/>
          <circle cx="51" cy="8.5" r="0.4" fill="#ff44ff"/>
          <circle cx="54" cy="8.5" r="0.4" fill="#44ffff"/>
          <circle cx="57" cy="8.5" r="0.4" fill="#ff44ff"/>
        </g>
      </svg>
    </div>
  );
}
