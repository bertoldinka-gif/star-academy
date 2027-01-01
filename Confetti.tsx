'use client'

import type { CSSProperties } from 'react'

const COLORS = ['#fde047', '#34d399', '#38bdf8', '#fb7185', '#a78bfa', '#fbbf24']

const PIECES = Array.from({ length: 64 }, (_, index) => {
  const a = Math.sin(index * 12.9898 + 2.3) * 43758.5453
  const b = Math.sin(index * 4.1414 + 8.1) * 9871.23
  const c = Math.sin(index * 27.13 + 0.7) * 14317.71
  const r1 = a - Math.floor(a)
  const r2 = b - Math.floor(b)
  const r3 = c - Math.floor(c)
  return {
    left: `${(r1 * 100).toFixed(2)}%`,
    delay: `${(r2 * 1.2).toFixed(2)}s`,
    duration: `${(2.4 + r3 * 1.8).toFixed(2)}s`,
    drift: `${Math.round((r1 - 0.5) * 180)}px`,
    spin: `${Math.round(360 + r3 * 900)}deg`,
    color: COLORS[index % COLORS.length],
    width: r2 > 0.5 ? 9 : 6,
    height: r2 > 0.5 ? 14 : 9,
    round: r3 > 0.6,
  }
})

export function Confetti() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      {PIECES.map((piece, index) => (
        <span
          key={index}
          className="confetti-piece"
          style={
            {
              left: piece.left,
              width: piece.width,
              height: piece.height,
              backgroundColor: piece.color,
              borderRadius: piece.round ? '9999px' : '2px',
              animationDelay: piece.delay,
              animationDuration: piece.duration,
              '--drift': piece.drift,
              '--spin': piece.spin,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
