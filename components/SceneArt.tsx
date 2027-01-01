'use client'

import { BatteryLow } from 'lucide-react'
import type { SceneKey } from '@/data/modules'
import { sparklePath, starPath } from '@/lib/shapes'
import { cn } from '@/lib/utils'
import { MentorArt } from './AvatarArt'

const svgClass = 'absolute inset-0 h-full w-full'

function ForestBackdrop({ s, dim }: { s: string; dim?: boolean }) {
  return (
    <>
      <defs>
        <linearGradient id={`${s}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dim ? '#070d1f' : '#0b1e3a'} />
          <stop offset="55%" stopColor={dim ? '#0b2f2c' : '#114b46'} />
          <stop offset="100%" stopColor={dim ? '#052e2b' : '#0b3b36'} />
        </linearGradient>
        <radialGradient id={`${s}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5eead4" stopOpacity={dim ? '0.16' : '0.36'} />
          <stop offset="100%" stopColor="#5eead4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="160" height="120" fill={`url(#${s}-sky)`} />
      <circle cx="80" cy="56" r="48" fill={`url(#${s}-glow)`} />
      <g fill="#d1fae5">
        <circle cx="16" cy="16" r="1.1" opacity=".8" />
        <circle cx="40" cy="9" r="0.9" opacity=".6" />
        <circle cx="122" cy="13" r="1.2" opacity=".85" />
        <circle cx="146" cy="26" r="0.9" opacity=".6" />
        <circle cx="94" cy="8" r="0.8" opacity=".6" />
        <circle cx="64" cy="18" r="0.8" opacity=".5" />
        <circle cx="138" cy="52" r="1" opacity=".5" />
      </g>
      <g fill="#0f5c55" opacity=".85">
        <path d="M8 96 L20 58 L32 96 Z" />
        <path d="M128 96 L140 54 L152 96 Z" />
      </g>
      <g fill="#0f766e">
        <path d="M24 98 L38 52 L52 98 Z" />
        <path d="M108 98 L122 46 L136 98 Z" />
      </g>
      <g fill="#115e59">
        <path d="M-6 100 L10 44 L26 100 Z" />
        <path d="M134 100 L148 42 L162 100 Z" />
      </g>
      <g fill="#5eead4">
        <circle cx="38" cy="70" r="1.6" opacity=".9" />
        <circle cx="122" cy="64" r="1.6" opacity=".9" />
        <circle cx="10" cy="62" r="1.4" opacity=".7" />
        <circle cx="148" cy="60" r="1.4" opacity=".7" />
      </g>
      <path d="M0 92 Q40 82 80 92 T 160 90 V 120 H 0 Z" fill={dim ? '#042f2a' : '#064e3b'} />
      <path d="M0 92 Q40 82 80 92 T 160 90" stroke="#0f766e" strokeWidth="2" fill="none" opacity=".8" />
    </>
  )
}

function UnderwaterBackdrop({ s }: { s: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${s}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0e7490" />
          <stop offset="55%" stopColor="#155e75" />
          <stop offset="100%" stopColor="#083344" />
        </linearGradient>
        <linearGradient id={`${s}-sand`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8c790" />
          <stop offset="100%" stopColor="#a8794a" />
        </linearGradient>
      </defs>
      <rect width="160" height="120" fill={`url(#${s}-sea)`} />
      <g fill="#a5f3fc" opacity="0.1">
        <path d="M20 0 L36 0 L64 96 L40 96 Z" />
        <path d="M84 0 L98 0 L122 96 L102 96 Z" />
      </g>
      <g fill="none" stroke="#a5f3fc" strokeWidth="1.4" opacity=".6">
        <circle cx="24" cy="30" r="3.5" />
        <circle cx="134" cy="22" r="4.5" />
        <circle cx="118" cy="48" r="2.5" />
        <circle cx="14" cy="62" r="2.2" />
      </g>
      <path d="M0 98 Q40 88 80 96 T 160 94 V 120 H 0 Z" fill={`url(#${s}-sand)`} />
      <path d="M0 98 Q40 88 80 96 T 160 94" stroke="#fde68a" strokeWidth="2" fill="none" opacity=".5" />
    </>
  )
}

function BigRock({ s }: { s: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${s}-rock`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>
      <path d="M50 104 C46 86 60 72 80 72 C102 72 114 86 110 104 Z" fill={`url(#${s}-rock)`} />
      <path d="M62 78 C72 74 90 74 100 82 C88 80 74 82 66 90 Z" fill="#f8fafc" opacity=".4" />
      <path d="M74 74 L72 104" stroke="#334155" strokeOpacity=".4" strokeWidth="2" />
      <path d="M74 74 C82 76 88 80 92 86" stroke="#334155" strokeOpacity=".25" strokeWidth="2" fill="none" />
      <ellipse cx="76" cy="76" rx="15" ry="6" fill="#34d399" opacity=".85" />
      <path d="M46 104 Q80 98 114 104 L114 106 H46 Z" fill="#020617" opacity=".35" />
    </>
  )
}

const SCENES: Record<SceneKey, React.ReactNode> = {
  star: (
    <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" className={svgClass} aria-hidden>
      <defs>
        <linearGradient id="sc-star-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1e3a" />
          <stop offset="70%" stopColor="#114b46" />
          <stop offset="100%" stopColor="#083344" />
        </linearGradient>
        <radialGradient id="sc-star-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sc-star-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <rect width="160" height="120" fill="url(#sc-star-sky)" />
      <g fill="#d1fae5">
        <circle cx="18" cy="20" r="1.2" opacity=".8" />
        <circle cx="42" cy="12" r="1" opacity=".6" />
        <circle cx="132" cy="16" r="1.3" opacity=".8" />
        <circle cx="146" cy="44" r="1" opacity=".6" />
        <circle cx="26" cy="54" r="0.9" opacity=".6" />
        <circle cx="104" cy="10" r="0.9" opacity=".5" />
      </g>
      <circle cx="80" cy="50" r="42" fill="url(#sc-star-halo)" />
      <path d={sparklePath(30, 28, 5)} fill="#fef9c3" />
      <path d={sparklePath(130, 36, 4)} fill="#fef9c3" />
      <path d={sparklePath(140, 76, 3)} fill="#fde68a" />
      <path d="M80 12 V 20 M80 80 V 88 M42 50 H 50 M110 50 H 118" stroke="#fde68a" strokeWidth="2.5" strokeLinecap="round" opacity=".7" />
      <path d={starPath(80, 50, 28, 12.5)} fill="url(#sc-star-gold)" stroke="#fbbf24" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="72" cy="48" r="2.3" fill="#78350f" />
      <circle cx="88" cy="48" r="2.3" fill="#78350f" />
      <circle cx="68" cy="54" r="2.4" fill="#fda4af" opacity=".65" />
      <circle cx="92" cy="54" r="2.4" fill="#fda4af" opacity=".65" />
      <path d="M74 56 Q80 61 86 56" stroke="#78350f" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M0 108 Q36 88 74 104 T 160 100 V 120 H 0 Z" fill="#083344" />
    </svg>
  ),

  forest: (
    <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" className={svgClass} aria-hidden>
      <ForestBackdrop s="sc-forest" />
      <path
        d="M72 120 Q88 106 72 96 Q60 90 80 85"
        stroke="#5eead4"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        strokeDasharray="1 8"
        opacity=".85"
      />
      <g fill="#fde68a">
        <circle cx="46" cy="82" r="2" opacity=".9" />
        <circle cx="112" cy="80" r="1.7" opacity=".8" />
        <circle cx="122" cy="90" r="1.4" opacity=".7" />
        <circle cx="62" cy="70" r="1.5" opacity=".8" />
      </g>
      <path d={sparklePath(102, 30, 4)} fill="#fef9c3" />
    </svg>
  ),

  battery: (
    <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" className={svgClass} aria-hidden>
      <ForestBackdrop s="sc-battery" dim />
      <circle cx="82" cy="62" r="46" fill="#f87171" opacity=".14" />
      <rect x="48" y="34" width="66" height="54" rx="11" fill="#0f172a" stroke="#a7f3d0" strokeWidth="3.5" />
      <rect x="114" y="50" width="9" height="24" rx="4" fill="#a7f3d0" />
      <rect x="56" y="43" width="12" height="36" rx="4" fill="#f87171" />
      <rect x="71" y="43" width="12" height="36" rx="4" fill="#134e4a" />
      <rect x="86" y="43" width="12" height="36" rx="4" fill="#134e4a" />
      <path d="M92 44 L78 66 H88 L82 82 L101 58 H90 Z" fill="#fde047" stroke="#f59e0b" strokeWidth="1.5" strokeLinejoin="round" />
      <text x="80" y="106" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fca5a5" style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}>
        10%
      </text>
    </svg>
  ),

  robot: (
    <>
      <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" className={svgClass} aria-hidden>
        <ForestBackdrop s="sc-robot" />
      </svg>
      <MentorArt
        id="robot-pip"
        decorative
        className="absolute bottom-[3%] left-1/2 h-[78%] w-auto -translate-x-1/2 drop-shadow-[0_10px_12px_rgba(0,0,0,0.45)]"
      />
    </>
  ),

  'rock-wings': (
    <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" className={svgClass} aria-hidden>
      <ForestBackdrop s="sc-rockwings" />
      <BigRock s="sc-rockwings" />
      <circle cx="112" cy="32" r="27" fill="#f87171" opacity=".13" />
      <circle cx="112" cy="32" r="19" fill="#0f172a" fillOpacity="0.8" stroke="#fca5a5" strokeWidth="2.5" />
      <path d="M101 38 Q109 25 125 28 Q115 33 111 43 Z" fill="#e2e8f0" />
      <path d="M104 40 Q111 35 119 36" stroke="#94a3b8" strokeWidth="1.6" fill="none" />
      <path d="M100 19 L124 45" stroke="#f87171" strokeWidth="5" strokeLinecap="round" />
    </svg>
  ),

  'robot-low': (
    <>
      <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" className={svgClass} aria-hidden>
        <ForestBackdrop s="sc-robotlow" dim />
      </svg>
      <MentorArt
        id="robot-pip"
        decorative
        className="absolute bottom-[2%] left-[34%] h-[62%] w-auto -translate-x-1/2 drop-shadow-[0_8px_10px_rgba(0,0,0,0.5)]"
      />
      <div className="absolute right-[7%] top-[16%] flex items-center gap-1.5 rounded-2xl border-2 border-rose-300/60 bg-slate-950/80 px-2.5 py-1.5 backdrop-blur-sm">
        <BatteryLow className="h-5 w-5 text-rose-400" aria-hidden />
        <span className="font-display text-base font-bold leading-none text-rose-200">10%</span>
      </div>
      <div className="absolute right-[12%] top-[44%] rounded-full bg-rose-500/90 px-2 py-0.5 font-display text-[11px] font-extrabold tracking-widest text-white shadow-lg">
        LOW
      </div>
    </>
  ),

  'robot-help': (
    <>
      <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" className={svgClass} aria-hidden>
        <ForestBackdrop s="sc-robothelp" />
        <g stroke="#5eead4" fill="none" strokeLinecap="round">
          <path d="M112 36 Q126 24 132 8" strokeWidth="3" opacity=".9" />
          <path d="M122 44 Q138 30 146 10" strokeWidth="2.4" opacity=".6" />
        </g>
        <path d={sparklePath(24, 34, 4)} fill="#fef9c3" />
        <path d={sparklePath(140, 66, 3)} fill="#fef9c3" />
      </svg>
      <MentorArt
        id="robot-pip"
        decorative
        className="absolute bottom-[3%] left-[42%] h-[72%] w-auto -translate-x-1/2 drop-shadow-[0_10px_12px_rgba(0,0,0,0.45)]"
      />
    </>
  ),

  rock: (
    <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" className={svgClass} aria-hidden>
      <ForestBackdrop s="sc-rock" />
      <circle cx="80" cy="68" r="46" fill="#5eead4" opacity=".13" />
      <BigRock s="sc-rock" />
      <path d={sparklePath(124, 44, 4)} fill="#fef9c3" />
    </svg>
  ),

  lamp: (
    <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" className={svgClass} aria-hidden>
      <ForestBackdrop s="sc-lamp" dim />
      <defs>
        <radialGradient id="sc-lamp-glow" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="55%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0.85" />
        </radialGradient>
      </defs>
      <circle cx="80" cy="66" r="52" fill="#fbbf24" opacity=".16" />
      <ellipse cx="80" cy="105" rx="42" ry="9" fill="#fbbf24" opacity=".22" />
      <path d="M62 44 Q80 14 98 44" stroke="#94a3b8" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M60 44 H100 L94 34 H66 Z" fill="#64748b" />
      <rect x="58" y="44" width="44" height="8" rx="4" fill="#475569" />
      <rect x="62" y="52" width="36" height="42" rx="10" fill="url(#sc-lamp-glow)" />
      <path d="M80 62 Q88 74 80 84 Q72 74 80 62 Z" fill="#fffbeb" />
      <path d="M72 52 V 94 M88 52 V 94" stroke="#94a3b8" strokeWidth="2.5" opacity=".7" />
      <rect x="58" y="94" width="44" height="10" rx="5" fill="#475569" />
    </svg>
  ),

  'blue-box': (
    <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" className={svgClass} aria-hidden>
      <defs>
        <linearGradient id="sc-bluebox-box" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id="sc-bluebox-lid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <ForestBackdrop s="sc-bluebox" />
      <circle cx="80" cy="72" r="48" fill="#60a5fa" opacity=".18" />
      <rect x="40" y="58" width="80" height="46" rx="8" fill="url(#sc-bluebox-box)" />
      <rect x="36" y="48" width="88" height="16" rx="6" fill="url(#sc-bluebox-lid)" />
      <rect x="40" y="50" width="80" height="5" rx="2.5" fill="#ffffff" opacity=".35" />
      <rect x="74" y="48" width="12" height="56" fill="#1d4ed8" opacity=".85" />
      <rect x="72" y="66" width="16" height="18" rx="4" fill="#fbbf24" stroke="#b45309" strokeWidth="1.6" />
      <circle cx="80" cy="73" r="2.6" fill="#78350f" />
      <rect x="79" y="73" width="2" height="6" rx="1" fill="#78350f" />
      <g transform="rotate(-18 122 98)">
        <circle cx="116" cy="92" r="6" fill="none" stroke="#fbbf24" strokeWidth="3.4" />
        <path d="M122 92 H 142 M134 92 V 98 M139 92 V 97" stroke="#fbbf24" strokeWidth="3.4" strokeLinecap="round" />
      </g>
    </svg>
  ),

  coral: (
    <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" className={svgClass} aria-hidden>
      <UnderwaterBackdrop s="sc-coral" />
      <circle cx="80" cy="64" r="44" fill="#f9a8d4" opacity=".12" />
      <g strokeLinecap="round" fill="none">
        <g stroke="#fb7185" strokeWidth="7">
          <path d="M58 96 V 76" />
          <path d="M58 82 L44 66" />
          <path d="M58 78 L70 60" />
          <path d="M48 72 L40 58" />
          <path d="M66 68 L74 50" />
        </g>
        <g stroke="#fda4af" strokeWidth="3">
          <path d="M58 94 V 78" />
          <path d="M58 82 L45 67" />
          <path d="M58 78 L69 61" />
        </g>
        <g stroke="#fb923c" strokeWidth="5">
          <path d="M112 98 V 82" />
          <path d="M112 86 L100 72" />
          <path d="M112 84 L124 70" />
        </g>
        <g stroke="#fdba74" strokeWidth="2.4">
          <path d="M112 86 L101 73" />
          <path d="M112 84 L123 71" />
        </g>
        <g stroke="#2dd4bf" strokeWidth="5" opacity=".85">
          <path d="M24 100 Q18 84 26 72 Q32 62 24 50" />
          <path d="M136 100 Q142 86 134 74 Q128 64 136 54" />
        </g>
      </g>
      <path d={sparklePath(92, 44, 4)} fill="#fef9c3" />
    </svg>
  ),

  fish: (
    <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" className={svgClass} aria-hidden>
      <defs>
        <linearGradient id="sc-fish-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      <UnderwaterBackdrop s="sc-fish" />
      <circle cx="84" cy="58" r="36" fill="#38bdf8" opacity=".14" />
      <path d="M52 58 L28 40 Q34 58 28 76 Z" fill="#fb923c" />
      <path d="M74 36 Q84 20 96 38 Z" fill="#fb923c" />
      <path d="M72 80 Q82 92 92 80 Z" fill="#fb923c" />
      <ellipse cx="84" cy="58" rx="38" ry="25" fill="url(#sc-fish-body)" />
      <ellipse cx="86" cy="68" rx="27" ry="11" fill="#fef3c7" opacity=".75" />
      <path d="M70 50 q6 5 12 0 M82 45 q6 5 12 0 M92 52 q6 5 12 0" stroke="#fde68a" strokeOpacity=".7" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="104" cy="52" r="8" fill="#ffffff" />
      <circle cx="105" cy="52" r="4.6" fill="#0f172a" />
      <circle cx="103.4" cy="50.4" r="1.6" fill="#ffffff" />
      <path d="M116 64 Q112 68 108 66" stroke="#c2410c" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <ellipse cx="104" cy="64" rx="4" ry="2.4" fill="#fb7185" opacity=".5" />
      <g fill="none" stroke="#a5f3fc" strokeWidth="1.6" opacity=".75">
        <circle cx="130" cy="42" r="3" />
        <circle cx="136" cy="30" r="2.2" />
      </g>
    </svg>
  ),

  shell: (
    <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" className={svgClass} aria-hidden>
      <defs>
        <linearGradient id="sc-shell-pink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbcfe8" />
          <stop offset="100%" stopColor="#f472b6" />
        </linearGradient>
      </defs>
      <UnderwaterBackdrop s="sc-shell" />
      <circle cx="80" cy="62" r="42" fill="#f9a8d4" opacity=".18" />
      <path d="M80 100 L38 62 Q44 34 80 34 Q116 34 122 62 Z" fill="url(#sc-shell-pink)" stroke="#fbcfe8" strokeWidth="2" strokeLinejoin="round" />
      <path d="M80 100 L58 40 M80 100 L70 36 M80 100 L80 34 M80 100 L90 36 M80 100 L102 40" stroke="#fdf2f8" strokeWidth="2" opacity=".55" />
      <path d="M38 62 Q44 34 80 34 Q116 34 122 62" stroke="#fce7f3" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".85" />
      <circle cx="80" cy="84" r="12" fill="#fdf2f8" />
      <circle cx="80" cy="84" r="12" fill="none" stroke="#f9a8d4" strokeWidth="2" />
      <circle cx="76" cy="80" r="4" fill="#ffffff" />
      <path d={sparklePath(102, 46, 4)} fill="#fef9c3" />
    </svg>
  ),

  wave: (
    <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" className={svgClass} aria-hidden>
      <defs>
        <linearGradient id="sc-wave-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
        <linearGradient id="sc-wave-curl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </linearGradient>
      </defs>
      <rect width="160" height="120" fill="url(#sc-wave-sky)" />
      <circle cx="132" cy="26" r="14" fill="#fef3c7" opacity=".9" />
      <path d="M0 84 Q30 66 64 80 T 160 74 V 120 H 0 Z" fill="#0c4a6e" opacity=".5" />
      <path d="M0 120 L0 78 C18 46 54 40 78 54 C96 66 94 88 76 92 C88 76 78 64 64 64 C42 64 26 90 24 120 Z" fill="url(#sc-wave-curl)" />
      <g fill="#e0f2fe">
        <circle cx="50" cy="44" r="5" />
        <circle cx="63" cy="41" r="6.5" />
        <circle cx="77" cy="45" r="5.5" />
        <circle cx="88" cy="54" r="4.5" />
        <circle cx="92" cy="67" r="4" />
      </g>
      <path d="M40 84 Q52 74 66 78" stroke="#bae6fd" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".7" />
      <path d="M100 96 Q120 88 142 94" stroke="#bae6fd" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".5" />
    </svg>
  ),

  treasure: (
    <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" className={svgClass} aria-hidden>
      <defs>
        <linearGradient id="sc-treasure-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>
      <UnderwaterBackdrop s="sc-treasure" />
      <circle cx="80" cy="64" r="46" fill="#fbbf24" opacity=".2" />
      <path d="M44 66 L52 40 Q80 28 108 40 L116 66 Z" fill="#b45309" />
      <path d="M50 62 L56 42 Q80 32 104 42 L110 62 Z" fill="#78350f" />
      <ellipse cx="80" cy="63" rx="27" ry="7" fill="#fde047" />
      <circle cx="68" cy="63" r="4.5" fill="#fbbf24" stroke="#b45309" strokeWidth="1.4" />
      <circle cx="80" cy="61" r="5" fill="#fbbf24" stroke="#b45309" strokeWidth="1.4" />
      <circle cx="92" cy="63" r="4.5" fill="#fbbf24" stroke="#b45309" strokeWidth="1.4" />
      <rect x="46" y="66" width="68" height="34" rx="6" fill="url(#sc-treasure-wood)" />
      <rect x="46" y="76" width="68" height="6" fill="#fbbf24" />
      <rect x="74" y="66" width="12" height="34" fill="#fbbf24" />
      <circle cx="80" cy="82" r="5" fill="#78350f" />
      <path d={sparklePath(58, 40, 4)} fill="#fef9c3" />
      <path d={sparklePath(102, 44, 3)} fill="#fef9c3" />
      <path d={sparklePath(80, 26, 3.5)} fill="#fef9c3" />
    </svg>
  ),
}

export function SceneArt({ scene, className }: { scene: SceneKey; className?: string }) {
  return (
    <div className={cn('relative w-full overflow-hidden', className)} aria-hidden>
      {SCENES[scene]}
    </div>
  )
}
