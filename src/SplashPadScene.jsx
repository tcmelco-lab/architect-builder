/**
 * SplashPadScene - Isometric 3D claymation-style splash pad illustration
 *
 * Animatable CSS classes:
 *   .sp-jet1, .sp-jet2, .sp-jet3 — water jets (scale/opacity pulse)
 *   .sp-bucket — tipping bucket (rotate animation)
 *   .sp-kid1, .sp-kid2, .sp-kid3 — running kids (translate bounce)
 *   .sp-splash1, .sp-splash2 — splash droplets (opacity/scale)
 *   .sp-water-arc — arcing water from bucket (opacity)
 */
export default function SplashPadScene() {
  return (
    <div className="hh-scene-3d">
      <svg viewBox="0 0 90 80" className="sp-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Filters */}
          <filter id="sp-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.3"/>
          </filter>
          <filter id="sp-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="sp-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.3"/>
          </filter>

          {/* Platform gradients */}
          <linearGradient id="sp-grass-top" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#6ab04c"/>
            <stop offset="100%" stopColor="#4a9e3b"/>
          </linearGradient>
          <linearGradient id="sp-grass-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a9030"/>
            <stop offset="100%" stopColor="#357520"/>
          </linearGradient>
          <linearGradient id="sp-grass-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a8028"/>
            <stop offset="100%" stopColor="#2d6820"/>
          </linearGradient>

          {/* Splash pad surface gradient — colored rubber */}
          <linearGradient id="sp-surface-top" x1="0" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#4fa8d4"/>
            <stop offset="40%" stopColor="#3d99c6"/>
            <stop offset="100%" stopColor="#2d7aaa"/>
          </linearGradient>
          <linearGradient id="sp-surface-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2870a0"/>
            <stop offset="100%" stopColor="#1c5580"/>
          </linearGradient>
          <linearGradient id="sp-surface-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#256090"/>
            <stop offset="100%" stopColor="#1a4a70"/>
          </linearGradient>

          {/* Rubber surface color spots */}
          <radialGradient id="sp-spot-red" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#e85050"/>
            <stop offset="100%" stopColor="#c03030"/>
          </radialGradient>
          <radialGradient id="sp-spot-yellow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#f0d030"/>
            <stop offset="100%" stopColor="#d0a820"/>
          </radialGradient>
          <radialGradient id="sp-spot-green" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#50c870"/>
            <stop offset="100%" stopColor="#30a050"/>
          </radialGradient>

          {/* Water jet gradient */}
          <linearGradient id="sp-water" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#80d4f8"/>
            <stop offset="50%" stopColor="#a8e4ff"/>
            <stop offset="100%" stopColor="#d0f4ff"/>
          </linearGradient>

          {/* Mushroom sprayer gradients */}
          <linearGradient id="sp-mushroom-cap" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff6060"/>
            <stop offset="50%" stopColor="#e04040"/>
            <stop offset="100%" stopColor="#c03030"/>
          </linearGradient>
          <linearGradient id="sp-mushroom-stem" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8e0d8"/>
            <stop offset="100%" stopColor="#c8bfb5"/>
          </linearGradient>
          <linearGradient id="sp-mushroom-cap2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0c030"/>
            <stop offset="50%" stopColor="#d0a020"/>
            <stop offset="100%" stopColor="#b08010"/>
          </linearGradient>
          <linearGradient id="sp-mushroom-cap3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#70d070"/>
            <stop offset="50%" stopColor="#50b050"/>
            <stop offset="100%" stopColor="#389038"/>
          </linearGradient>

          {/* Bucket gradient */}
          <linearGradient id="sp-bucket-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8090a0"/>
            <stop offset="30%" stopColor="#707888"/>
            <stop offset="100%" stopColor="#505868"/>
          </linearGradient>
          <linearGradient id="sp-bucket-band" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a0b0c0"/>
            <stop offset="100%" stopColor="#889098"/>
          </linearGradient>

          {/* Kid body gradients */}
          <linearGradient id="sp-kid-body1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff7070"/>
            <stop offset="100%" stopColor="#e04040"/>
          </linearGradient>
          <linearGradient id="sp-kid-body2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60b0ff"/>
            <stop offset="100%" stopColor="#3080d0"/>
          </linearGradient>
          <linearGradient id="sp-kid-body3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0a030"/>
            <stop offset="100%" stopColor="#d08020"/>
          </linearGradient>

          {/* Skin tone */}
          <radialGradient id="sp-skin" cx="0.4" cy="0.3" r="0.6">
            <stop offset="0%" stopColor="#ffd8b0"/>
            <stop offset="100%" stopColor="#e8b888"/>
          </radialGradient>
          <radialGradient id="sp-skin2" cx="0.4" cy="0.3" r="0.6">
            <stop offset="0%" stopColor="#c8a070"/>
            <stop offset="100%" stopColor="#a07848"/>
          </radialGradient>

          {/* Water droplet */}
          <radialGradient id="sp-droplet" cx="0.3" cy="0.3" r="0.6">
            <stop offset="0%" stopColor="#d0f4ff"/>
            <stop offset="100%" stopColor="#60c8f0"/>
          </radialGradient>
        </defs>

        {/* Platform */}
        <polygon points="45,68 82,55 45,44 8,55" fill="url(#sp-grass-top)" filter="url(#sp-shadow)"/>
        <polygon points="8,55 45,68 45,73 8,60" fill="url(#sp-grass-front)"/>
        <polygon points="82,55 45,68 45,73 82,60" fill="url(#sp-grass-right)"/>

        {/* Splash pad colored rubber surface — isometric diamond inset */}
        <polygon points="45,64 70,53 45,48 20,53" fill="url(#sp-surface-top)" filter="url(#sp-shadow)"/>
        <polygon points="20,53 45,64 45,65.5 20,54.5" fill="url(#sp-surface-front)"/>
        <polygon points="70,53 45,64 45,65.5 70,54.5" fill="url(#sp-surface-right)"/>

        {/* Colored rubber spots on surface */}
        <ellipse cx="35" cy="55" rx="3" ry="1.5" fill="url(#sp-spot-red)" opacity="0.5"/>
        <ellipse cx="50" cy="53" rx="2.5" ry="1.2" fill="url(#sp-spot-yellow)" opacity="0.5"/>
        <ellipse cx="42" cy="58" rx="2.2" ry="1.1" fill="url(#sp-spot-green)" opacity="0.5"/>
        <ellipse cx="55" cy="56" rx="2" ry="1" fill="url(#sp-spot-red)" opacity="0.4"/>
        <ellipse cx="30" cy="52" rx="1.8" ry="0.9" fill="url(#sp-spot-yellow)" opacity="0.4"/>

        {/* Water puddles on surface */}
        <ellipse cx="40" cy="57" rx="5" ry="2.2" fill="#70c8e8" opacity="0.25"/>
        <ellipse cx="52" cy="54" rx="3.5" ry="1.5" fill="#70c8e8" opacity="0.2"/>
        <ellipse cx="33" cy="54" rx="3" ry="1.3" fill="#70c8e8" opacity="0.2"/>

        {/* === MUSHROOM SPRAYER 1 (center-left) === */}
        <g filter="url(#sp-shadow)">
          {/* Stem */}
          <rect x="32" y="49" width="2.5" height="5" rx="0.8" fill="url(#sp-mushroom-stem)"/>
          {/* Cap */}
          <ellipse cx="33.25" cy="49" rx="4" ry="1.8" fill="url(#sp-mushroom-cap)"/>
          <ellipse cx="33.25" cy="48.6" rx="3.2" ry="1.2" fill="#ff8080" opacity="0.4"/>
          {/* White dots on cap */}
          <circle cx="31.5" cy="48.8" r="0.5" fill="#fff" opacity="0.7"/>
          <circle cx="34.5" cy="48.5" r="0.4" fill="#fff" opacity="0.7"/>
          <circle cx="32.8" cy="49.3" r="0.35" fill="#fff" opacity="0.6"/>
        </g>
        {/* Water jet 1 */}
        <g className="sp-jet1" filter="url(#sp-glow)">
          <path d="M33.25,47 Q33.25,40 33.25,35" stroke="url(#sp-water)" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.8"/>
          <path d="M33.25,35 Q31,33 29,35 Q28,37 27,38" stroke="#a8e4ff" strokeWidth="0.6" fill="none" strokeLinecap="round" opacity="0.6"/>
          <path d="M33.25,35 Q35.5,33 37.5,35 Q38.5,37 39.5,38" stroke="#a8e4ff" strokeWidth="0.6" fill="none" strokeLinecap="round" opacity="0.6"/>
          {/* Droplets */}
          <circle cx="28" cy="39" r="0.6" fill="url(#sp-droplet)" className="sp-splash1"/>
          <circle cx="38.5" cy="39.5" r="0.5" fill="url(#sp-droplet)" className="sp-splash1"/>
          <circle cx="33" cy="34" r="0.5" fill="url(#sp-droplet)"/>
          <circle cx="30" cy="36" r="0.4" fill="url(#sp-droplet)" opacity="0.7"/>
          <circle cx="36" cy="36.5" r="0.4" fill="url(#sp-droplet)" opacity="0.7"/>
        </g>

        {/* === MUSHROOM SPRAYER 2 (center-right) === */}
        <g filter="url(#sp-shadow)">
          <rect x="52" y="49.5" width="2.2" height="4.5" rx="0.7" fill="url(#sp-mushroom-stem)"/>
          <ellipse cx="53.1" cy="49.5" rx="3.5" ry="1.6" fill="url(#sp-mushroom-cap2)"/>
          <ellipse cx="53.1" cy="49.2" rx="2.8" ry="1" fill="#f0d060" opacity="0.4"/>
          <circle cx="51.5" cy="49.4" r="0.4" fill="#fff" opacity="0.6"/>
          <circle cx="54.2" cy="49.1" r="0.35" fill="#fff" opacity="0.6"/>
        </g>
        {/* Water jet 2 */}
        <g className="sp-jet2" filter="url(#sp-glow)">
          <path d="M53.1,47.5 Q53.1,42 53.1,37" stroke="url(#sp-water)" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity="0.8"/>
          <path d="M53.1,37 Q51,35 49,37 Q48,39 47.5,40" stroke="#a8e4ff" strokeWidth="0.5" fill="none" strokeLinecap="round" opacity="0.6"/>
          <path d="M53.1,37 Q55.2,35 57,37 Q58,39 58.5,40" stroke="#a8e4ff" strokeWidth="0.5" fill="none" strokeLinecap="round" opacity="0.6"/>
          <circle cx="48" cy="41" r="0.5" fill="url(#sp-droplet)" className="sp-splash2"/>
          <circle cx="58" cy="41.5" r="0.45" fill="url(#sp-droplet)" className="sp-splash2"/>
          <circle cx="53" cy="36" r="0.4" fill="url(#sp-droplet)"/>
        </g>

        {/* === MUSHROOM SPRAYER 3 (back) === */}
        <g filter="url(#sp-shadow)">
          <rect x="43" y="47" width="2" height="4" rx="0.6" fill="url(#sp-mushroom-stem)"/>
          <ellipse cx="44" cy="47" rx="3" ry="1.4" fill="url(#sp-mushroom-cap3)"/>
          <ellipse cx="44" cy="46.7" rx="2.3" ry="0.9" fill="#90e090" opacity="0.4"/>
          <circle cx="42.8" cy="46.9" r="0.3" fill="#fff" opacity="0.6"/>
          <circle cx="45" cy="46.7" r="0.3" fill="#fff" opacity="0.6"/>
        </g>
        {/* Water jet 3 */}
        <g className="sp-jet3" filter="url(#sp-glow)">
          <path d="M44,45 Q44,39 44,34" stroke="url(#sp-water)" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.75"/>
          <path d="M44,34 Q42,32 40.5,34 Q39.5,36 39,37" stroke="#a8e4ff" strokeWidth="0.5" fill="none" strokeLinecap="round" opacity="0.5"/>
          <path d="M44,34 Q46,32 47.5,34 Q48.5,36 49,37" stroke="#a8e4ff" strokeWidth="0.5" fill="none" strokeLinecap="round" opacity="0.5"/>
          <circle cx="39.5" cy="37.5" r="0.4" fill="url(#sp-droplet)" opacity="0.7"/>
          <circle cx="48.5" cy="38" r="0.4" fill="url(#sp-droplet)" opacity="0.7"/>
        </g>

        {/* === TIPPING BUCKET (on post, right side) === */}
        <g filter="url(#sp-shadow)">
          {/* Support post */}
          <rect x="63" y="44" width="2" height="12" rx="0.5" fill="#707880"/>
          <rect x="61.5" y="43" width="5" height="2" rx="0.5" fill="#808890"/>
          {/* Crossbar */}
          <rect x="60" y="43.5" width="8" height="0.8" rx="0.3" fill="#909aa0"/>
          {/* Bucket — tilted */}
          <g className="sp-bucket">
            <path d="M59,37 L60,43 L67,43 L68,37 Z" fill="url(#sp-bucket-body)"/>
            <rect x="59.5" y="39" width="8" height="1.2" rx="0.3" fill="url(#sp-bucket-band)" opacity="0.6"/>
            <ellipse cx="63.5" cy="37" rx="4.5" ry="1.5" fill="#90a0b0"/>
            <ellipse cx="63.5" cy="37" rx="3.5" ry="1" fill="#60a8d8" opacity="0.6"/>
            {/* Handle */}
            <path d="M60,37 Q63.5,34 67,37" stroke="#a0a8b0" strokeWidth="0.7" fill="none" strokeLinecap="round"/>
          </g>
          {/* Water pouring from bucket */}
          <g className="sp-water-arc">
            <path d="M63.5,43 Q63.5,46 62,48 Q60,51 59,53" stroke="#80d4f8" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.6"/>
            <path d="M63,43 Q64,46 64.5,49 Q65,51 64,53" stroke="#90dcf8" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.4"/>
            <circle cx="59" cy="54" r="0.6" fill="url(#sp-droplet)" opacity="0.5"/>
            <circle cx="64" cy="53.5" r="0.5" fill="url(#sp-droplet)" opacity="0.4"/>
          </g>
        </g>

        {/* === KID 1 — running left, red shirt === */}
        <g className="sp-kid1" filter="url(#sp-shadow)">
          {/* Shadow on ground */}
          <ellipse cx="26" cy="60" rx="3" ry="1" fill="rgba(0,0,0,0.15)"/>
          {/* Legs */}
          <path d="M25,58 L24,61" stroke="#4488cc" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M27,58 L28.5,61" stroke="#4488cc" strokeWidth="1.5" strokeLinecap="round"/>
          {/* Body */}
          <rect x="24" y="53.5" width="4.5" height="5" rx="2" fill="url(#sp-kid-body1)"/>
          {/* Arms — outstretched running */}
          <path d="M24.5,54.5 Q22,55.5 21,54" stroke="url(#sp-kid-body1)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
          <path d="M28,55 Q30,54 31,55.5" stroke="url(#sp-kid-body1)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
          {/* Head */}
          <circle cx="26.2" cy="51.5" r="2.5" fill="url(#sp-skin)"/>
          {/* Hair */}
          <path d="M24,50.5 Q26,49 28.5,50" stroke="#5a3020" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
          {/* Face */}
          <circle cx="25.5" cy="51.2" r="0.4" fill="#333"/>
          <circle cx="27" cy="51.2" r="0.4" fill="#333"/>
          <path d="M25.5,52.5 Q26.2,53.2 27,52.5" stroke="#c08060" strokeWidth="0.4" fill="none"/>
          {/* Water splashing off kid */}
          <circle cx="23" cy="53" r="0.4" fill="url(#sp-droplet)" opacity="0.6"/>
          <circle cx="29.5" cy="52" r="0.35" fill="url(#sp-droplet)" opacity="0.5"/>
        </g>

        {/* === KID 2 — center, blue shirt, arms up === */}
        <g className="sp-kid2" filter="url(#sp-shadow)">
          <ellipse cx="42" cy="61" rx="2.5" ry="0.8" fill="rgba(0,0,0,0.12)"/>
          {/* Legs */}
          <path d="M41,59 L40.5,62" stroke="#8060a0" strokeWidth="1.4" strokeLinecap="round"/>
          <path d="M43,59 L43.5,62" stroke="#8060a0" strokeWidth="1.4" strokeLinecap="round"/>
          {/* Body */}
          <rect x="39.8" y="54.5" width="4.2" height="5" rx="1.8" fill="url(#sp-kid-body2)"/>
          {/* Arms raised up joyfully */}
          <path d="M40.5,55 Q38.5,52 38,49" stroke="url(#sp-kid-body2)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
          <path d="M43.5,55 Q45.5,52 46,49" stroke="url(#sp-kid-body2)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
          {/* Hands */}
          <circle cx="38" cy="49" r="0.7" fill="url(#sp-skin2)"/>
          <circle cx="46" cy="49" r="0.7" fill="url(#sp-skin2)"/>
          {/* Head */}
          <circle cx="42" cy="52.5" r="2.3" fill="url(#sp-skin2)"/>
          {/* Hair */}
          <ellipse cx="42" cy="51" rx="2.3" ry="1.5" fill="#2a2020"/>
          {/* Face — happy open mouth */}
          <circle cx="41.2" cy="52.5" r="0.35" fill="#222"/>
          <circle cx="42.8" cy="52.5" r="0.35" fill="#222"/>
          <ellipse cx="42" cy="53.8" rx="0.8" ry="0.5" fill="#a05040"/>
          {/* Water on kid */}
          <circle cx="39" cy="53" r="0.35" fill="url(#sp-droplet)" opacity="0.6"/>
          <circle cx="44.5" cy="54" r="0.3" fill="url(#sp-droplet)" opacity="0.5"/>
          <circle cx="42" cy="50" r="0.4" fill="url(#sp-droplet)" opacity="0.7"/>
        </g>

        {/* === KID 3 — right side, orange shirt, crouching === */}
        <g className="sp-kid3" filter="url(#sp-shadow)">
          <ellipse cx="57" cy="59" rx="2.5" ry="0.8" fill="rgba(0,0,0,0.12)"/>
          {/* Legs — more bent for crouching */}
          <path d="M56,57.5 Q55,59 55.5,60.5" stroke="#3388aa" strokeWidth="1.4" strokeLinecap="round"/>
          <path d="M58,57.5 Q59,59 58.5,60.5" stroke="#3388aa" strokeWidth="1.4" strokeLinecap="round"/>
          {/* Body — shorter, squatty */}
          <rect x="55" y="54" width="4" height="4" rx="1.8" fill="url(#sp-kid-body3)"/>
          {/* Arms reaching forward */}
          <path d="M55.5,55 Q53.5,56 52.5,55.5" stroke="url(#sp-kid-body3)" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
          <path d="M58.5,55.5 Q60,55 61,56" stroke="url(#sp-kid-body3)" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
          {/* Head */}
          <circle cx="57" cy="52" r="2.2" fill="url(#sp-skin)"/>
          {/* Hair — pigtails */}
          <ellipse cx="57" cy="50.8" rx="2.2" ry="1.3" fill="#c06020"/>
          <circle cx="55.2" cy="50.5" r="0.8" fill="#c06020"/>
          <circle cx="58.8" cy="50.5" r="0.8" fill="#c06020"/>
          {/* Face */}
          <circle cx="56.3" cy="52" r="0.35" fill="#333"/>
          <circle cx="57.7" cy="52" r="0.35" fill="#333"/>
          <path d="M56.2,53 Q57,53.6 57.8,53" stroke="#c08060" strokeWidth="0.35" fill="none"/>
          {/* Splash near kid */}
          <circle cx="54" cy="56" r="0.5" fill="url(#sp-droplet)" opacity="0.6"/>
          <circle cx="60" cy="55" r="0.4" fill="url(#sp-droplet)" opacity="0.5"/>
        </g>

        {/* Extra floating water droplets for atmosphere */}
        <g filter="url(#sp-soft)">
          <circle cx="30" cy="42" r="0.5" fill="url(#sp-droplet)" opacity="0.5"/>
          <circle cx="35" cy="38" r="0.35" fill="url(#sp-droplet)" opacity="0.4"/>
          <circle cx="50" cy="40" r="0.4" fill="url(#sp-droplet)" opacity="0.45"/>
          <circle cx="46" cy="36" r="0.3" fill="url(#sp-droplet)" opacity="0.35"/>
          <circle cx="55" cy="38" r="0.35" fill="url(#sp-droplet)" opacity="0.4"/>
          <circle cx="62" cy="45" r="0.4" fill="url(#sp-droplet)" opacity="0.3"/>
          <circle cx="38" cy="44" r="0.3" fill="url(#sp-droplet)" opacity="0.4"/>
        </g>

        {/* Ground-level splash rings */}
        <ellipse cx="33" cy="56" rx="2.5" ry="0.8" fill="none" stroke="#80d4f8" strokeWidth="0.3" opacity="0.4"/>
        <ellipse cx="53" cy="55" rx="2" ry="0.7" fill="none" stroke="#80d4f8" strokeWidth="0.3" opacity="0.35"/>
        <ellipse cx="44" cy="58" rx="2.2" ry="0.7" fill="none" stroke="#80d4f8" strokeWidth="0.25" opacity="0.3"/>
      </svg>
    </div>
  )
}
