'use client'

function MiniPip({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <rect x="55" y="4" width="6" height="16" rx="3" fill="#cbd5e1" />
      <circle cx="58" cy="4" r="7" fill="#34d399" />
      <circle cx="56" cy="2" r="2" fill="#ffffff" opacity="0.9" />
      <rect x="8" y="40" width="14" height="22" rx="7" fill="#10b981" />
      <rect x="94" y="40" width="14" height="22" rx="7" fill="#10b981" />
      <rect x="22" y="78" width="72" height="38" rx="19" fill="#f8fffb" stroke="#6ee7b7" strokeWidth="2" />
      <circle cx="58" cy="97" r="11" fill="#059669" />
      <circle cx="58" cy="97" r="6" fill="#34d399" />
      <rect x="18" y="20" width="80" height="58" rx="24" fill="#f8fffb" stroke="#6ee7b7" strokeWidth="2.2" />
      <rect x="28" y="30" width="60" height="38" rx="14" fill="#06302c" />
      <rect x="40" y="42" width="10" height="12" rx="4.5" fill="#5eead4" />
      <rect x="66" y="42" width="10" height="12" rx="4.5" fill="#5eead4" />
      <path d="M48 59 Q58 65 68 59" stroke="#5eead4" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  )
}

function ForestPanelBackdrop({ id, dim }: { id: string; dim?: boolean }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dim ? '#060b1c' : '#0b1e3a'} />
          <stop offset="55%" stopColor={dim ? '#0a2624' : '#114b46'} />
          <stop offset="100%" stopColor={dim ? '#04211f' : '#0b3b36'} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5eead4" stopOpacity={dim ? '0.18' : '0.4'} />
          <stop offset="100%" stopColor="#5eead4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${id}-sky)`} />
      <circle cx="196" cy="110" r="94" fill={`url(#${id}-glow)`} />
      <g fill="#d1fae5">
        <circle cx="24" cy="24" r="1.5" opacity=".8" />
        <circle cx="72" cy="14" r="1.1" opacity=".6" />
        <circle cx="128" cy="30" r="1.3" opacity=".7" />
        <circle cx="292" cy="22" r="1.6" opacity=".8" />
        <circle cx="262" cy="46" r="1.1" opacity=".6" />
        <circle cx="40" cy="64" r="1.1" opacity=".6" />
        <circle cx="160" cy="12" r="1" opacity=".5" />
      </g>
      <circle cx="282" cy="36" r="16" fill="#fef3c7" opacity=".85" />
      <circle cx="288" cy="32" r="14" fill={dim ? '#0a1a1e' : '#0d2a3a'} />
      {/* far forest */}
      <g fill="#0f5c55" opacity=".85">
        <path d="M0 170 L22 108 L44 170 Z" />
        <path d="M34 170 L58 96 L82 170 Z" />
        <path d="M232 170 L252 104 L272 170 Z" />
        <path d="M270 170 L294 92 L318 170 Z" />
      </g>
      <g fill="#0f766e">
        <path d="M-10 172 L16 84 L42 172 Z" />
        <path d="M88 172 L108 116 L128 172 Z" />
        <path d="M250 172 L274 78 L298 172 Z" />
      </g>
      <g fill="#5eead4">
        <circle cx="22" cy="128" r="2" opacity=".9" />
        <circle cx="60" cy="122" r="2.2" opacity=".9" />
        <circle cx="272" cy="120" r="2" opacity=".9" />
        <circle cx="300" cy="136" r="1.8" opacity=".8" />
        <circle cx="110" cy="140" r="1.6" opacity=".7" />
      </g>
      <path d="M0 170 Q60 154 120 168 T 240 164 T 320 166 V 200 H 0 Z" fill={dim ? '#03211e' : '#064e3b'} />
      <path d="M0 170 Q60 154 120 168 T 240 164 T 320 166" stroke="#0f766e" strokeWidth="2.5" fill="none" opacity=".8" />
    </>
  )
}

export function ComicPanel({ panel }: { panel: 1 | 2 | 3 }) {
  if (panel === 1) {
    return (
      <svg
        viewBox="0 0 320 200"
        role="img"
        aria-label="Robot Pip's scout pod lands in a glowing forest under a crescent moon."
        className="block aspect-[16/10] w-full"
      >
        <defs>
          <linearGradient id="cp1-metal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
          <linearGradient id="cp1-dome" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a5f3fc" />
            <stop offset="50%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </linearGradient>
        </defs>
        <ForestPanelBackdrop id="cp1" />
        <ellipse cx="196" cy="176" rx="108" ry="18" fill="#5eead4" opacity=".18" />
        <ellipse cx="196" cy="176" rx="100" ry="15" fill="none" stroke="#5eead4" strokeWidth="2.5" strokeDasharray="6 8" opacity=".75" />
        {/* landing legs */}
        <path d="M160 146 L138 172 M246 134 L266 168" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="204" cy="163" rx="34" ry="11" fill="#fbbf24" opacity=".5" />
        <ellipse cx="204" cy="164" rx="18" ry="6" fill="#fef3c7" />
        <g transform="rotate(-10 205 118)">
          <rect x="203" y="44" width="8" height="18" rx="4" fill="#94a3b8" />
          <circle cx="207" cy="44" r="6" fill="#fbbf24" />
          <rect x="172" y="60" width="70" height="92" rx="34" fill="url(#cp1-metal)" stroke="#64748b" strokeWidth="2.5" />
          <ellipse cx="207" cy="98" rx="21" ry="23" fill="url(#cp1-dome)" />
          <path d="M192 92 Q196 82 206 80" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".8" />
          <rect x="176" y="128" width="62" height="9" rx="4.5" fill="#10b981" />
          <rect x="192" y="142" width="30" height="8" rx="4" fill="#94a3b8" />
        </g>
        <MiniPip transform="translate(34 94) scale(0.66)" />
        <path d="M84 84 l-6 -8 M96 82 l4 -9 M104 88 l8 -6" stroke="#fde68a" strokeWidth="2.5" strokeLinecap="round" opacity=".85" />
      </svg>
    )
  }

  if (panel === 2) {
    return (
      <svg
        viewBox="0 0 320 200"
        role="img"
        aria-label="Robot Pip's battery drops to ten percent and a red HUD alert flashes Language Module Error."
        className="block aspect-[16/10] w-full"
      >
        <defs>
          <radialGradient id="cp2-vignette" cx="50%" cy="50%" r="70%">
            <stop offset="55%" stopColor="#7f1d1d" stopOpacity="0" />
            <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0.6" />
          </radialGradient>
        </defs>
        <ForestPanelBackdrop id="cp2" dim />
        <rect width="320" height="200" fill="url(#cp2-vignette)" />
        <MiniPip transform="translate(22 44) scale(1.06)" />
        {/* sweat + sparks */}
        <path d="M132 74 q6 8 0 13 q-6 -5 0 -13 Z" fill="#7dd3fc" />
        <path d="M36 96 l-10 -6 M40 88 l-6 -11 M30 118 l-12 0" stroke="#fde68a" strokeWidth="3" strokeLinecap="round" />
        {/* HUD panel */}
        <g>
          <rect x="164" y="34" width="140" height="128" rx="16" fill="#1a0b12" fillOpacity="0.94" stroke="#f87171" strokeWidth="2.5" />
          <rect x="176" y="44" width="116" height="7" rx="3.5" fill="#7f1d1d" />
          <text x="176" y="70" fontSize="9" letterSpacing="2.4" fontWeight="700" fill="#fca5a5" style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}>
            HUD ALERT
          </text>
          <text x="176" y="88" fontSize="10.5" fontWeight="700" fill="#fecaca" style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}>
            LANGUAGE MODULE:
          </text>
          <text x="175" y="116" fontSize="30" fontWeight="700" fill="#f87171" style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}>
            ERROR
          </text>
          <rect x="176" y="128" width="50" height="24" rx="6" fill="none" stroke="#fca5a5" strokeWidth="2.5" />
          <rect x="228" y="135" width="5" height="10" rx="2" fill="#fca5a5" />
          <rect x="181" y="133" width="10" height="14" rx="2.5" fill="#f87171" />
          <text x="244" y="147" fontSize="18" fontWeight="700" fill="#fca5a5" style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}>
            10%
          </text>
          <g transform="translate(266 46)">
            <path d="M16 4 L32 32 H0 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="14.5" y="13" width="3" height="10" rx="1.5" fill="#78350f" />
            <circle cx="16" cy="27" r="2" fill="#78350f" />
          </g>
        </g>
        <path d="M146 150 l10 -6 l-4 10 l10 -4" stroke="#fbbf24" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 320 200"
      role="img"
      aria-label="Robot Pip holds a walkie-talkie and calls the Commander for help. Radio waves travel up to the stars."
      className="block aspect-[16/10] w-full"
    >
      <defs>
        <linearGradient id="cp3-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1e3a" />
          <stop offset="60%" stopColor="#123f52" />
          <stop offset="100%" stopColor="#0b3b36" />
        </linearGradient>
        <linearGradient id="cp3-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f3d3a" />
          <stop offset="100%" stopColor="#052e2b" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill="url(#cp3-sky)" />
      <g fill="#d1fae5">
        <circle cx="30" cy="22" r="1.5" opacity=".8" />
        <circle cx="86" cy="40" r="1.1" opacity=".6" />
        <circle cx="150" cy="16" r="1.4" opacity=".8" />
        <circle cx="210" cy="30" r="1.1" opacity=".6" />
        <circle cx="296" cy="54" r="1.5" opacity=".8" />
        <circle cx="60" cy="66" r="1" opacity=".5" />
        <circle cx="256" cy="18" r="1.1" opacity=".6" />
      </g>
      {/* distant academy tower */}
      <path d="M0 176 Q70 140 140 162 T 260 138 T 320 160 V 200 H 0 Z" fill="url(#cp3-hill)" />
      <g transform="translate(252 104)">
        <path d="M8 48 L4 22 L20 6 L36 22 L32 48 Z" fill="#0f3d3a" stroke="#2dd4bf" strokeWidth="2" strokeLinejoin="round" />
        <path d="M20 6 L20 -6" stroke="#2dd4bf" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="20" cy="-8" r="4.5" fill="#fde047" />
        <rect x="15" y="24" width="10" height="12" rx="3" fill="#fde047" />
        <path d="M8 48 L32 48" stroke="#115e59" strokeWidth="3" strokeLinecap="round" />
      </g>
      <MiniPip transform="translate(40 76) scale(0.8)" />
      {/* arm + walkie talkie */}
      <rect x="104" y="128" width="24" height="38" rx="7" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
      <rect x="116" y="112" width="4" height="18" rx="2" fill="#94a3b8" />
      <circle cx="118" cy="111" r="3.5" fill="#f87171" />
      <rect x="109" y="134" width="14" height="8" rx="2.5" fill="#5eead4" />
      <circle cx="116" cy="152" r="3.5" fill="#fbbf24" />
      <ellipse cx="111" cy="142" rx="8" ry="18" fill="#f8fffb" opacity=".95" />
      {/* signal arcs */}
      <g fill="none" strokeLinecap="round" className="animate-glow-pulse">
        <path d="M132 118 A 28 28 0 0 1 152 140" stroke="#5eead4" strokeWidth="4" />
        <path d="M136 102 A 44 44 0 0 1 168 136" stroke="#67e8f9" strokeWidth="3.6" opacity=".85" />
        <path d="M140 86 A 60 60 0 0 1 184 134" stroke="#7dd3fc" strokeWidth="3" opacity=".65" />
        <path d="M144 70 A 76 76 0 0 1 200 131" stroke="#a5b4fc" strokeWidth="2.6" opacity=".5" />
      </g>
      {/* speech bubble */}
      <g>
        <rect x="160" y="16" width="146" height="50" rx="18" fill="#ffffff" fillOpacity="0.96" />
        <path d="M186 64 L174 80 L206 64 Z" fill="#ffffff" fillOpacity="0.96" />
        <text x="233" y="38" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0f172a" style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}>
          Commander, do you
        </text>
        <text x="233" y="55" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0f172a" style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}>
          read me?
        </text>
      </g>
      <path d="M28 180 Q36 172 44 180 Q52 172 60 180" stroke="#2dd4bf" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity=".6" />
    </svg>
  )
}
