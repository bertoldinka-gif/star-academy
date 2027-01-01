'use client'

import { COMMANDERS, MENTORS, type CommanderId, type MentorId } from '@/data/modules'
import { sparklePath, starPath } from '@/lib/shapes'
import { cn } from '@/lib/utils'

const COMMANDER_NAMES = Object.fromEntries(COMMANDERS.map((c) => [c.id, c.name])) as Record<
  CommanderId,
  string
>

function AstronautArt() {
  return (
    <>
      <defs>
        <linearGradient id="av-astronaut-suit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="av-astronaut-helmet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="av-astronaut-visor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#312e81" />
          <stop offset="55%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#0e7490" />
        </linearGradient>
      </defs>
      <path d="M14 120 C14 99 32 86 60 86 C88 86 106 99 106 120 Z" fill="url(#av-astronaut-suit)" />
      <path
        d="M22 112 C26 100 36 93 46 90"
        fill="none"
        stroke="#94a3b8"
        strokeOpacity="0.5"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="43" y="95" width="34" height="20" rx="7" fill="#047857" />
      <rect x="43" y="95" width="34" height="6" rx="3" fill="#34d399" fillOpacity="0.6" />
      <circle cx="60" cy="106" r="8" fill="#6ee7b7" fillOpacity="0.25" />
      <circle cx="60" cy="106" r="4.5" fill="#a7f3d0" />
      <rect x="13" y="43" width="12" height="22" rx="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
      <rect x="95" y="43" width="12" height="22" rx="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
      <circle cx="19" cy="54" r="2.5" fill="#10b981" />
      <circle cx="101" cy="54" r="2.5" fill="#10b981" />
      <rect x="55" y="5" width="10" height="9" rx="4.5" fill="#f59e0b" />
      <circle cx="60" cy="6" r="4" fill="#fde68a" />
      <circle cx="60" cy="55" r="39" fill="url(#av-astronaut-helmet)" stroke="#94a3b8" strokeWidth="2.5" />
      <path
        d="M27 46 A37 37 0 0 1 62 18"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.9"
      />
      <ellipse cx="60" cy="57" rx="29" ry="25" fill="url(#av-astronaut-visor)" />
      <path d="M39 47 C45 37 58 32 72 34 C61 38 51 45 46 55 Z" fill="#ffffff" opacity="0.28" />
      <path d="M78 68 C82 64 85 59 86 53 C87 60 85 68 80 73 Z" fill="#67e8f9" opacity="0.35" />
      <circle cx="49" cy="58" r="9" fill="#22d3ee" opacity="0.22" />
      <circle cx="71" cy="58" r="9" fill="#22d3ee" opacity="0.22" />
      <circle cx="49" cy="58" r="5" fill="#67e8f9" />
      <circle cx="71" cy="58" r="5" fill="#67e8f9" />
      <circle cx="47.5" cy="56.5" r="1.7" fill="#ffffff" />
      <circle cx="69.5" cy="56.5" r="1.7" fill="#ffffff" />
      <path d="M52 68 Q60 74.5 68 68" stroke="#67e8f9" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="30" cy="106" r="3" fill="#94a3b8" />
      <circle cx="90" cy="106" r="3" fill="#94a3b8" />
    </>
  )
}

function InventorArt() {
  return (
    <>
      <defs>
        <linearGradient id="av-inventor-suit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
        <linearGradient id="av-inventor-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde3c8" />
          <stop offset="100%" stopColor="#e9b184" />
        </linearGradient>
        <linearGradient id="av-inventor-lens" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a5f3fc" />
          <stop offset="100%" stopColor="#0e7490" />
        </linearGradient>
        <linearGradient id="av-inventor-hair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a2c17" />
          <stop offset="100%" stopColor="#2a180c" />
        </linearGradient>
      </defs>
      <path d="M18 120 C18 101 34 90 60 90 C86 90 102 101 102 120 Z" fill="url(#av-inventor-suit)" />
      <path
        d="M26 113 C30 102 38 96 47 93"
        fill="none"
        stroke="#fdba74"
        strokeOpacity="0.6"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="84" cy="108" r="9" fill="none" stroke="#fde68a" strokeWidth="3" strokeDasharray="3 3" />
      <circle cx="84" cy="108" r="6" fill="#fde68a" stroke="#b45309" strokeWidth="1.5" />
      <circle cx="84" cy="108" r="2.4" fill="#b45309" />
      <path d="M42 93 Q60 106 78 93 L74 86 Q60 96 46 86 Z" fill="#0f766e" />
      <rect x="52" y="80" width="16" height="13" rx="5" fill="#d99a6c" />
      <circle cx="34" cy="60" r="6.5" fill="url(#av-inventor-skin)" />
      <circle cx="86" cy="60" r="6.5" fill="url(#av-inventor-skin)" />
      <ellipse cx="60" cy="58" rx="26" ry="27" fill="url(#av-inventor-skin)" />
      <path
        d="M33 52 C28 34 42 22 56 23 C60 16 74 17 78 25 C92 26 94 42 87 52 C83 40 74 38 68 41 C64 32 54 34 51 42 C44 38 36 43 33 52 Z"
        fill="url(#av-inventor-hair)"
      />
      <rect x="29" y="36" width="62" height="8" rx="4" fill="#1e293b" />
      <circle cx="46" cy="41" r="11.5" fill="url(#av-inventor-lens)" stroke="#f59e0b" strokeWidth="4" />
      <circle cx="74" cy="41" r="11.5" fill="url(#av-inventor-lens)" stroke="#f59e0b" strokeWidth="4" />
      <path
        d="M39 38 Q42 33 48 32 M67 38 Q70 33 76 32"
        stroke="#ffffff"
        strokeOpacity="0.8"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      <rect x="55" y="38" width="10" height="5" rx="2" fill="#f59e0b" />
      <circle cx="49" cy="61" r="4.2" fill="#1e293b" />
      <circle cx="71" cy="61" r="4.2" fill="#1e293b" />
      <circle cx="47.6" cy="59.6" r="1.5" fill="#ffffff" />
      <circle cx="69.6" cy="59.6" r="1.5" fill="#ffffff" />
      <path d="M42 55 Q48 52 54 55 M66 55 Q72 52 78 55" stroke="#3b2416" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <ellipse cx="41" cy="69" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.4" />
      <ellipse cx="79" cy="69" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.4" />
      <circle cx="46" cy="65" r="0.9" fill="#c2784a" />
      <circle cx="50" cy="67" r="0.9" fill="#c2784a" />
      <circle cx="70" cy="67" r="0.9" fill="#c2784a" />
      <circle cx="74" cy="65" r="0.9" fill="#c2784a" />
      <path d="M60 62 q3 4 0 6" stroke="#c98f63" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M51 72 Q60 80 69 72" stroke="#8a4b24" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </>
  )
}

function PilotCatArt() {
  return (
    <>
      <defs>
        <linearGradient id="av-pilotcat-head" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdba74" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
        <linearGradient id="av-pilotcat-ear" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
        <linearGradient id="av-pilotcat-cap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a16207" />
          <stop offset="100%" stopColor="#713f12" />
        </linearGradient>
        <linearGradient id="av-pilotcat-scarf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
        <linearGradient id="av-pilotcat-lens" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <path d="M30 120 Q34 97 60 94 Q86 97 90 120 Z" fill="url(#av-pilotcat-ear)" />
      <path d="M28 96 Q60 112 92 96 L88 114 Q60 122 32 114 Z" fill="url(#av-pilotcat-scarf)" />
      <path d="M36 101 Q48 108 60 109" stroke="#fecdd3" strokeOpacity="0.5" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M34 44 L28 12 L56 30 Z" fill="url(#av-pilotcat-ear)" />
      <path d="M36 38 L33 22 L46 30 Z" fill="#fecdd3" />
      <path d="M86 44 L92 12 L64 30 Z" fill="url(#av-pilotcat-ear)" />
      <path d="M84 38 L87 22 L74 30 Z" fill="#fecdd3" />
      <circle cx="60" cy="60" r="31" fill="url(#av-pilotcat-head)" />
      <path d="M29 46 C30 24 44 16 60 16 C76 16 90 24 91 46 C80 37 70 35 60 35 C50 35 40 37 29 46 Z" fill="url(#av-pilotcat-cap)" />
      <path d="M29 46 C24 56 25 68 33 74 L41 68 C36 60 36 52 38 44 Z" fill="url(#av-pilotcat-cap)" />
      <path d="M91 46 C96 56 95 68 87 74 L79 68 C84 60 84 52 82 44 Z" fill="url(#av-pilotcat-cap)" />
      <path d="M31 44 Q60 30 89 44" stroke="#fbbf24" strokeWidth="3" fill="none" />
      <circle cx="47" cy="30" r="9.5" fill="url(#av-pilotcat-lens)" stroke="#fbbf24" strokeWidth="3" />
      <circle cx="73" cy="30" r="9.5" fill="url(#av-pilotcat-lens)" stroke="#fbbf24" strokeWidth="3" />
      <path d="M41 28 Q43 24 47 23 M67 28 Q69 24 73 23" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="55" y="27" width="10" height="5" rx="2" fill="#fbbf24" />
      <ellipse cx="48" cy="62" rx="7.5" ry="8.5" fill="#ffffff" />
      <ellipse cx="72" cy="62" rx="7.5" ry="8.5" fill="#ffffff" />
      <circle cx="48" cy="62" r="5.2" fill="#22c55e" />
      <circle cx="72" cy="62" r="5.2" fill="#22c55e" />
      <ellipse cx="48" cy="62" rx="2" ry="4.6" fill="#0f172a" />
      <ellipse cx="72" cy="62" rx="2" ry="4.6" fill="#0f172a" />
      <circle cx="46" cy="59" r="1.8" fill="#ffffff" />
      <circle cx="70" cy="59" r="1.8" fill="#ffffff" />
      <ellipse cx="60" cy="74" rx="14" ry="10" fill="#fff7ed" />
      <path d="M56 70 L64 70 L60 75 Z" fill="#fb7185" />
      <path d="M60 75 Q56 80 51 77 M60 75 Q64 80 69 77" stroke="#7c2d12" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M45 73 L27 69 M45 77 L28 81" stroke="#fff7ed" strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
      <path d="M75 73 L93 69 M75 77 L92 81" stroke="#fff7ed" strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
      <path d="M40 51 l-5 6 M80 51 l5 6" stroke="#c2410c" strokeWidth="2.5" strokeLinecap="round" />
    </>
  )
}

function RaccoonArt() {
  return (
    <>
      <defs>
        <linearGradient id="av-raccoon-head" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a8b3c4" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
        <linearGradient id="av-raccoon-suit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
        <linearGradient id="av-raccoon-hat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <g transform="rotate(18 100 78)">
        <rect x="97" y="52" width="7" height="48" rx="3.5" fill="#cbd5e1" />
        <path d="M92 54 h17 v-9 h-6.5 v5 h-4 v-5 h-6.5 z" fill="#e2e8f0" />
      </g>
      <path d="M16 120 C16 100 32 90 60 90 C88 90 104 100 104 120 Z" fill="url(#av-raccoon-suit)" />
      <path d="M38 92 L42 104 M82 92 L78 104" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
      <rect x="42" y="102" width="36" height="18" rx="5" fill="#1e293b" />
      <path d="M50 110 h20" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="45" cy="103" r="2.6" fill="#fbbf24" />
      <circle cx="75" cy="103" r="2.6" fill="#fbbf24" />
      <circle cx="33" cy="34" r="11.5" fill="#94a3b8" />
      <circle cx="33" cy="34" r="6" fill="#475569" />
      <circle cx="87" cy="34" r="11.5" fill="#94a3b8" />
      <circle cx="87" cy="34" r="6" fill="#475569" />
      <circle cx="60" cy="60" r="30" fill="url(#av-raccoon-head)" />
      <path d="M31 64 L20 72 L32 76 Z" fill="#94a3b8" />
      <path d="M89 64 L100 72 L88 76 Z" fill="#94a3b8" />
      <path d="M31 42 C31 22 44 14 60 14 C76 14 89 22 89 42 Z" fill="url(#av-raccoon-hat)" />
      <rect x="24" y="38" width="72" height="9" rx="4.5" fill="#fbbf24" />
      <rect x="56" y="9" width="8" height="8" rx="3" fill="#fde047" />
      <path d="M38 30 C42 22 48 19 54 18" stroke="#fef9c3" strokeOpacity="0.8" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M30 58 C34 46 56 46 60 54 C64 46 86 46 90 58 C88 70 68 72 60 64 C52 72 32 70 30 58 Z" fill="#1e293b" />
      <circle cx="46" cy="59" r="6" fill="#fefce8" />
      <circle cx="74" cy="59" r="6" fill="#fefce8" />
      <circle cx="46" cy="59" r="3.2" fill="#f59e0b" />
      <circle cx="74" cy="59" r="3.2" fill="#f59e0b" />
      <circle cx="46" cy="59" r="1.6" fill="#1c1917" />
      <circle cx="74" cy="59" r="1.6" fill="#1c1917" />
      <circle cx="44.6" cy="57.4" r="1.2" fill="#ffffff" />
      <circle cx="72.6" cy="57.4" r="1.2" fill="#ffffff" />
      <path d="M36 46 Q44 41 53 44 M84 46 Q76 41 67 44" stroke="#f1f5f9" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <ellipse cx="60" cy="73" rx="16" ry="12" fill="#f1f5f9" />
      <ellipse cx="60" cy="68" rx="4.5" ry="3.4" fill="#1e293b" />
      <path d="M60 71 Q56 76 51 73.5 M60 71 Q64 76 69 73.5" stroke="#334155" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </>
  )
}

function AlienArt() {
  return (
    <>
      <defs>
        <linearGradient id="av-alien-head" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#99f6e4" />
          <stop offset="100%" stopColor="#2dd4bf" />
        </linearGradient>
        <linearGradient id="av-alien-suit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#5b21b6" />
        </linearGradient>
      </defs>
      <path d="M24 120 Q26 98 60 95 Q94 98 96 120 Z" fill="url(#av-alien-suit)" />
      <circle cx="60" cy="109" r="7" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
      <path d={starPath(60, 109, 4.2, 1.9)} fill="#b45309" />
      <path d="M47 25 Q43 11 35 8" stroke="#14b8a6" strokeWidth="3.6" strokeLinecap="round" fill="none" />
      <path d="M73 25 Q77 11 85 8" stroke="#14b8a6" strokeWidth="3.6" strokeLinecap="round" fill="none" />
      <circle cx="35" cy="8" r="10" fill="#c084fc" opacity="0.3" />
      <circle cx="35" cy="8" r="6" fill="#c084fc" />
      <circle cx="85" cy="8" r="10" fill="#c084fc" opacity="0.3" />
      <circle cx="85" cy="8" r="6" fill="#c084fc" />
      <circle cx="33.4" cy="6.4" r="1.8" fill="#ffffff" />
      <circle cx="83.4" cy="6.4" r="1.8" fill="#ffffff" />
      <ellipse cx="60" cy="55" rx="31" ry="34" fill="url(#av-alien-head)" />
      <path d="M36 40 Q46 25 64 24" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d={starPath(60, 33, 5.5, 2.4)} fill="#fde047" stroke="#f59e0b" strokeWidth="1" />
      <g transform="rotate(-8 48 55)">
        <ellipse cx="48" cy="55" rx="9" ry="11.5" fill="#0f172a" />
        <circle cx="45" cy="50.5" r="3.2" fill="#ffffff" />
        <circle cx="51.5" cy="59" r="1.5" fill="#ffffff" />
      </g>
      <g transform="rotate(8 72 55)">
        <ellipse cx="72" cy="55" rx="9" ry="11.5" fill="#0f172a" />
        <circle cx="69" cy="50.5" r="3.2" fill="#ffffff" />
        <circle cx="75.5" cy="59" r="1.5" fill="#ffffff" />
      </g>
      <ellipse cx="36" cy="67" rx="5" ry="3" fill="#fda4af" opacity="0.65" />
      <ellipse cx="84" cy="67" rx="5" ry="3" fill="#fda4af" opacity="0.65" />
      <path d="M52 71 Q60 78 68 71" stroke="#0f766e" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <path d={sparklePath(24, 40, 4)} fill="#fef9c3" />
      <path d={sparklePath(98, 34, 3)} fill="#fef9c3" />
    </>
  )
}

function StarOwlArt() {
  return (
    <>
      <defs>
        <linearGradient id="av-owl-head" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#6d28d9" />
        </linearGradient>
        <linearGradient id="av-owl-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
        <linearGradient id="av-owl-iris" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <path d="M35 34 L29 8 L54 26 Z" fill="#6d28d9" />
      <path d="M85 34 L91 8 L66 26 Z" fill="#6d28d9" />
      <ellipse cx="25" cy="103" rx="9" ry="18" fill="#4c1d95" />
      <ellipse cx="95" cy="103" rx="9" ry="18" fill="#4c1d95" />
      <ellipse cx="60" cy="104" rx="32" ry="22" fill="url(#av-owl-body)" />
      <ellipse cx="60" cy="106" rx="20" ry="15" fill="#ede9fe" opacity="0.95" />
      <path d="M50 104 q5 5 10 0 M60 110 q5 5 10 0" stroke="#c4b5fd" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="60" cy="57" r="32" fill="url(#av-owl-head)" />
      <path d="M33 46 Q40 30 56 27" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <circle cx="47" cy="58" r="17" fill="#ede9fe" />
      <circle cx="73" cy="58" r="17" fill="#ede9fe" />
      <circle cx="47" cy="58" r="17" fill="none" stroke="#c4b5fd" strokeWidth="2" />
      <circle cx="73" cy="58" r="17" fill="none" stroke="#c4b5fd" strokeWidth="2" />
      <circle cx="47" cy="58" r="13" fill="#fbbf24" opacity="0.35" />
      <circle cx="73" cy="58" r="13" fill="#fbbf24" opacity="0.35" />
      <circle cx="47" cy="58" r="11" fill="url(#av-owl-iris)" />
      <circle cx="73" cy="58" r="11" fill="url(#av-owl-iris)" />
      <circle cx="47" cy="58" r="6.2" fill="#1e1b4b" />
      <circle cx="73" cy="58" r="6.2" fill="#1e1b4b" />
      <circle cx="44.4" cy="55.2" r="2.6" fill="#ffffff" />
      <circle cx="70.4" cy="55.2" r="2.6" fill="#ffffff" />
      <circle cx="49.5" cy="60.5" r="1.3" fill="#ffffff" />
      <circle cx="75.5" cy="60.5" r="1.3" fill="#ffffff" />
      <path d="M54 68 L66 68 L60 78 Z" fill="#fb923c" stroke="#c2410c" strokeWidth="1.2" strokeLinejoin="round" />
      <path d={starPath(60, 32, 6, 2.6)} fill="#fde047" stroke="#f59e0b" strokeWidth="1" />
    </>
  )
}

function RobotPipArt() {
  return (
    <>
      <defs>
        <linearGradient id="av-pip-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#d1fae5" />
        </linearGradient>
        <linearGradient id="av-pip-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#042f2e" />
          <stop offset="100%" stopColor="#065f46" />
        </linearGradient>
        <radialGradient id="av-pip-orb" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ecfdf5" />
          <stop offset="55%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#059669" />
        </radialGradient>
        <linearGradient id="av-pip-metal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <rect x="57" y="7" width="6" height="17" rx="3" fill="url(#av-pip-metal)" />
      <circle cx="60" cy="7" r="12" fill="#34d399" opacity="0.25" />
      <circle cx="60" cy="7" r="7" fill="url(#av-pip-orb)" />
      <circle cx="57.6" cy="4.8" r="2" fill="#ffffff" opacity="0.9" />
      <rect x="10" y="42" width="14" height="24" rx="7" fill="#10b981" />
      <rect x="96" y="42" width="14" height="24" rx="7" fill="#10b981" />
      <rect x="14" y="46" width="6" height="8" rx="3" fill="#a7f3d0" opacity="0.8" />
      <rect x="100" y="46" width="6" height="8" rx="3" fill="#a7f3d0" opacity="0.8" />
      <rect x="22" y="80" width="76" height="40" rx="20" fill="url(#av-pip-shell)" stroke="#6ee7b7" strokeWidth="2" />
      <circle cx="35" cy="99" r="4" fill="#a7f3d0" stroke="#10b981" strokeWidth="1.5" />
      <circle cx="85" cy="99" r="4" fill="#a7f3d0" stroke="#10b981" strokeWidth="1.5" />
      <circle cx="60" cy="100" r="14" fill="#059669" />
      <circle cx="60" cy="100" r="9" fill="#34d399" />
      <circle cx="60" cy="100" r="14" fill="none" stroke="#a7f3d0" strokeWidth="2" opacity="0.6" />
      <circle cx="57" cy="97" r="2.4" fill="#ffffff" opacity="0.8" />
      <rect x="34" y="108" width="10" height="3.5" rx="1.75" fill="#6ee7b7" />
      <rect x="76" y="108" width="10" height="3.5" rx="1.75" fill="#6ee7b7" />
      <rect x="19" y="21" width="82" height="60" rx="25" fill="url(#av-pip-shell)" stroke="#6ee7b7" strokeWidth="2.2" />
      <path d="M30 34 Q36 27 48 25" stroke="#ffffff" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="29" y="31" width="62" height="40" rx="15" fill="url(#av-pip-screen)" />
      <path d="M36 39 Q40 35 48 34" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="39" y="41" width="14" height="17" rx="6" fill="#5eead4" opacity="0.25" />
      <rect x="67" y="41" width="14" height="17" rx="6" fill="#5eead4" opacity="0.25" />
      <rect x="41" y="43" width="10" height="13" rx="4.5" fill="#5eead4" />
      <rect x="69" y="43" width="10" height="13" rx="4.5" fill="#5eead4" />
      <rect x="43.5" y="45" width="3" height="4" rx="1.5" fill="#ffffff" opacity="0.85" />
      <rect x="71.5" y="45" width="3" height="4" rx="1.5" fill="#ffffff" opacity="0.85" />
      <path d="M50 61 Q60 68 70 61" stroke="#5eead4" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <circle cx="35" cy="57" r="1.8" fill="#fbbf24" />
      <circle cx="85" cy="57" r="1.8" fill="#fbbf24" />
      <path d={sparklePath(60, 16, 3)} fill="#a7f3d0" opacity="0.9" />
    </>
  )
}

function CaptainFinnArt() {
  return (
    <>
      <defs>
        <linearGradient id="av-finn-head" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id="av-finn-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
        <linearGradient id="av-finn-cap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dbeafe" />
        </linearGradient>
      </defs>
      <path d="M6 120 Q20 110 34 116 T 62 114 T 92 116 T 114 114 L114 120 Z" fill="#7dd3fc" opacity="0.55" />
      <ellipse cx="25" cy="101" rx="8" ry="16" fill="#0369a1" transform="rotate(24 25 101)" />
      <ellipse cx="95" cy="101" rx="8" ry="16" fill="#0369a1" transform="rotate(-24 95 101)" />
      <ellipse cx="60" cy="102" rx="33" ry="26" fill="url(#av-finn-body)" />
      <ellipse cx="60" cy="109" rx="21" ry="17" fill="#e0f2fe" opacity="0.92" />
      <path d="M48 112 q4 4 8 0 M64 116 q4 4 8 0" stroke="#bae6fd" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="60" cy="58" r="30" fill="url(#av-finn-head)" />
      <path d="M34 50 Q40 36 56 32" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="48" cy="60" r="6" fill="#0c4a6e" />
      <circle cx="72" cy="60" r="6" fill="#0c4a6e" />
      <circle cx="46" cy="57.6" r="2.2" fill="#ffffff" />
      <circle cx="70" cy="57.6" r="2.2" fill="#ffffff" />
      <path d="M41 51 Q47 47 53 50 M67 50 Q73 47 79 51" stroke="#0c4a6e" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <ellipse cx="39" cy="69" rx="4.5" ry="2.8" fill="#f0abfc" opacity="0.55" />
      <ellipse cx="81" cy="69" rx="4.5" ry="2.8" fill="#f0abfc" opacity="0.55" />
      <ellipse cx="60" cy="74" rx="16" ry="10" fill="#bae6fd" />
      <path d="M47 73 Q60 82 73 73" stroke="#075985" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M34 41 C34 20 46 13 60 13 C74 13 86 20 86 41 Z" fill="url(#av-finn-cap)" />
      <path d="M42 36 Q60 24 78 36" stroke="#bfdbfe" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <rect x="33" y="36" width="54" height="11" rx="4" fill="#1e3a8a" />
      <path d="M34 46 Q60 60 86 46 Q60 53 34 46 Z" fill="#0f172a" />
      <circle cx="60" cy="27" r="8" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
      <path d={starPath(60, 27, 4.6, 2.1)} fill="#b45309" />
    </>
  )
}

function OwlNovaArt() {
  return (
    <>
      <defs>
        <linearGradient id="av-nova-head" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4338ca" />
          <stop offset="100%" stopColor="#1e1b4b" />
        </linearGradient>
        <linearGradient id="av-nova-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3730a3" />
          <stop offset="100%" stopColor="#1e1b4b" />
        </linearGradient>
        <linearGradient id="av-nova-iris" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <ellipse cx="24" cy="104" rx="9" ry="19" fill="#3730a3" />
      <ellipse cx="96" cy="104" rx="9" ry="19" fill="#3730a3" />
      <ellipse cx="60" cy="106" rx="30" ry="21" fill="url(#av-nova-body)" />
      <path d="M50 100 l2 3 M56 96 l2 3 M64 96 l2 3 M70 100 l2 3" stroke="#a5b4fc" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
      <path d={sparklePath(60, 108, 7)} fill="#fde68a" />
      <path d="M36 32 L26 7 L53 24 Z" fill="#3730a3" />
      <path d="M84 32 L94 7 L67 24 Z" fill="#3730a3" />
      <circle cx="28.5" cy="11" r="2.2" fill="#fde68a" />
      <circle cx="91.5" cy="11" r="2.2" fill="#fde68a" />
      <circle cx="60" cy="56" r="30" fill="url(#av-nova-head)" />
      <circle cx="38" cy="36" r="1.2" fill="#e0e7ff" opacity="0.8" />
      <circle cx="80" cy="35" r="1" fill="#e0e7ff" opacity="0.8" />
      <circle cx="72" cy="27" r="0.9" fill="#e0e7ff" opacity="0.7" />
      <circle cx="46" cy="29" r="0.8" fill="#e0e7ff" opacity="0.7" />
      <circle cx="64" cy="31" r="6.2" fill="#fde68a" />
      <circle cx="66.8" cy="29" r="5.4" fill="#2b2a83" />
      <path d="M60 76 Q32 70 34 50 Q36 34 60 42 Q84 34 86 50 Q88 70 60 76 Z" fill="#e0e7ff" />
      <path d="M60 76 Q32 70 34 50 Q36 34 60 42 Q84 34 86 50 Q88 70 60 76 Z" fill="none" stroke="#a5b4fc" strokeWidth="2" />
      <circle cx="48" cy="57" r="13" fill="#fbbf24" opacity="0.3" />
      <circle cx="72" cy="57" r="13" fill="#fbbf24" opacity="0.3" />
      <circle cx="48" cy="57" r="9" fill="url(#av-nova-iris)" />
      <circle cx="72" cy="57" r="9" fill="url(#av-nova-iris)" />
      <circle cx="48" cy="57" r="4.6" fill="#1e1b4b" />
      <circle cx="72" cy="57" r="4.6" fill="#1e1b4b" />
      <circle cx="45.6" cy="54.6" r="2.2" fill="#ffffff" />
      <circle cx="69.6" cy="54.6" r="2.2" fill="#ffffff" />
      <path d="M55 65 L65 65 L60 73 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.2" strokeLinejoin="round" />
    </>
  )
}

function ProfOrionArt() {
  return (
    <>
      <defs>
        <linearGradient id="av-orion-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#14532d" />
        </linearGradient>
        <linearGradient id="av-orion-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b7d3a8" />
          <stop offset="100%" stopColor="#7fa568" />
        </linearGradient>
      </defs>
      <path d="M47 84 Q49 72 53 68 L67 68 Q71 72 73 84 Z" fill="#6b9058" />
      <ellipse cx="60" cy="116" rx="46" ry="32" fill="url(#av-orion-shell)" />
      <path d="M22 112 Q40 96 60 96 Q80 96 98 112" stroke="#86efac" strokeOpacity="0.45" strokeWidth="2.5" fill="none" />
      <path d="M60 92 V 120 M40 98 L48 120 M80 98 L72 120" stroke="#86efac" strokeOpacity="0.35" strokeWidth="2.5" />
      <g fill="#fef9c3">
        <circle cx="36" cy="106" r="2" />
        <circle cx="50" cy="115" r="1.6" />
        <circle cx="72" cy="107" r="2" />
        <circle cx="84" cy="115" r="1.6" />
        <circle cx="60" cy="118" r="1.6" />
      </g>
      <path d="M36 106 L50 115 L60 118 L72 107 L84 115" stroke="#fde68a" strokeOpacity="0.5" strokeWidth="1.2" fill="none" />
      <circle cx="60" cy="58" r="26" fill="url(#av-orion-skin)" />
      <path d="M44 78 Q60 84 76 78" stroke="#5f7f4a" strokeWidth="2" fill="none" opacity="0.6" />
      <path d="M38 48 Q46 42 56 47 M82 48 Q74 42 64 47" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="49" cy="59" r="10.5" fill="#ffffff" fillOpacity="0.18" stroke="#fbbf24" strokeWidth="3.2" />
      <circle cx="71" cy="59" r="10.5" fill="#ffffff" fillOpacity="0.18" stroke="#fbbf24" strokeWidth="3.2" />
      <path d="M59.5 59 H 60.5" stroke="#fbbf24" strokeWidth="3.2" />
      <path d="M38.5 58 L31 55 M81.5 58 L89 55" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M43 54 Q45 51 48 50 M65 54 Q67 51 70 50" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="49" cy="60" r="3" fill="#1f2937" />
      <circle cx="71" cy="60" r="3" fill="#1f2937" />
      <circle cx="48" cy="59" r="1" fill="#ffffff" />
      <circle cx="70" cy="59" r="1" fill="#ffffff" />
      <ellipse cx="60" cy="66" rx="4" ry="3" fill="#4d7c0f" opacity="0.75" />
      <circle cx="38" cy="69" r="3.5" fill="#fda4af" opacity="0.35" />
      <circle cx="82" cy="69" r="3.5" fill="#fda4af" opacity="0.35" />
      <path d="M60 70 Q48 67 40 75 Q50 73 58 73 Z" fill="#f8fafc" />
      <path d="M60 70 Q72 67 80 75 Q70 73 62 73 Z" fill="#f8fafc" />
      <path d="M53 76 Q60 81 67 76" stroke="#3f6212" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M46 86 L60 91 L46 97 Z" fill="#b91c1c" />
      <path d="M74 86 L60 91 L74 97 Z" fill="#b91c1c" />
      <circle cx="60" cy="91" r="3" fill="#7f1d1d" />
      <path d="M30 22 L60 6 L90 22 L60 34 Z" fill="#312e81" />
      <path d="M42 25 Q60 36 78 25 L78 29 Q60 40 42 29 Z" fill="#1e1b4b" />
      <path d="M60 13 L90 22 L90 36" stroke="#fbbf24" strokeWidth="2.4" fill="none" strokeLinejoin="round" />
      <circle cx="90" cy="38" r="3.4" fill="#fbbf24" />
      <path d={starPath(60, 21, 4, 1.7)} fill="#fde68a" />
    </>
  )
}

function KeeperLyraArt() {
  return (
    <>
      <defs>
        <linearGradient id="av-lyra-fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c4b5fd" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id="av-lyra-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
        <radialGradient id="av-lyra-orb" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="60%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#d97706" />
        </radialGradient>
      </defs>
      <path d="M22 120 Q24 99 44 93 L76 93 Q96 99 98 120 Z" fill="url(#av-lyra-body)" />
      <ellipse cx="60" cy="108" rx="17" ry="14" fill="#ede9fe" opacity="0.95" />
      <circle cx="60" cy="108" r="15" fill="#fde68a" opacity="0.25" />
      <circle cx="60" cy="108" r="8.5" fill="url(#av-lyra-orb)" />
      <path d={sparklePath(60, 108, 5)} fill="#fffbeb" />
      <path d="M39 44 L29 8 L57 27 Z" fill="url(#av-lyra-fur)" />
      <path d="M40 37 L35 17 L50 28 Z" fill="#f5d0fe" />
      <path d="M81 44 L91 8 L63 27 Z" fill="url(#av-lyra-fur)" />
      <path d="M80 37 L85 17 L70 28 Z" fill="#f5d0fe" />
      <circle cx="30.5" cy="11" r="2.4" fill="#fde68a" />
      <circle cx="89.5" cy="11" r="2.4" fill="#fde68a" />
      <circle cx="60" cy="58" r="28" fill="url(#av-lyra-fur)" />
      <path d="M70 60 Q60 54 60 60 Q60 66 70 60 Z" fill="#7c3aed" opacity="0.4" />
      <path d="M35 60 L17 67 L36 73 Z" fill="#ede9fe" />
      <path d="M85 60 L103 67 L84 73 Z" fill="#ede9fe" />
      <path d={sparklePath(60, 36, 5.5)} fill="#fde047" stroke="#f59e0b" strokeWidth="0.8" />
      <ellipse cx="60" cy="69" rx="15" ry="11.5" fill="#f5f3ff" />
      <path d="M60 69 V 72 M60 72 Q56 76 52 73 M60 72 Q64 76 68 73" stroke="#6d28d9" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M56 64 Q60 62 64 64 Q62 69 60 69 Q58 69 56 64 Z" fill="#4c1d95" />
      <circle cx="47" cy="55" r="11" fill="#fde68a" opacity="0.3" />
      <circle cx="73" cy="55" r="11" fill="#fde68a" opacity="0.3" />
      <ellipse cx="47" cy="55" rx="6.5" ry="7.5" fill="#fde68a" />
      <ellipse cx="73" cy="55" rx="6.5" ry="7.5" fill="#fde68a" />
      <ellipse cx="47" cy="55" rx="2.4" ry="5.4" fill="#3b0764" />
      <ellipse cx="73" cy="55" rx="2.4" ry="5.4" fill="#3b0764" />
      <circle cx="45.2" cy="52.4" r="1.8" fill="#ffffff" />
      <circle cx="71.2" cy="52.4" r="1.8" fill="#ffffff" />
      <path d="M40 50 l-3 -3 M80 50 l3 -3" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
      <path d="M37 63 l-4 2 M83 63 l4 2" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
    </>
  )
}

const COMMANDER_ART: Record<CommanderId, () => React.JSX.Element> = {
  astronaut: AstronautArt,
  inventor: InventorArt,
  'pilot-cat': PilotCatArt,
  'mechanic-raccoon': RaccoonArt,
  alien: AlienArt,
  'star-owl': StarOwlArt,
}

const MENTOR_ART: Record<MentorId, () => React.JSX.Element> = {
  'robot-pip': RobotPipArt,
  'captain-finn': CaptainFinnArt,
  'owl-nova': OwlNovaArt,
  'prof-orion': ProfOrionArt,
  'keeper-lyra': KeeperLyraArt,
}

export function CommanderArt({
  id,
  className,
  decorative,
}: {
  id: CommanderId
  className?: string
  decorative?: boolean
}) {
  const Art = COMMANDER_ART[id]
  return (
    <svg
      viewBox="0 0 120 120"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : COMMANDER_NAMES[id]}
      aria-hidden={decorative || undefined}
      className={cn('block', className)}
    >
      <Art />
    </svg>
  )
}

export function MentorArt({
  id,
  className,
  decorative,
}: {
  id: MentorId
  className?: string
  decorative?: boolean
}) {
  const Art = MENTOR_ART[id]
  return (
    <svg
      viewBox="0 0 120 120"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : MENTORS[id].name}
      aria-hidden={decorative || undefined}
      className={cn('block', className)}
    >
      <Art />
    </svg>
  )
}
