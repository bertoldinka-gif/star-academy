const STARS = Array.from({ length: 42 }, (_, index) => {
  const a = Math.sin(index * 12.9898) * 43758.5453
  const b = Math.sin(index * 78.233 + 1.7) * 12543.123
  const c = Math.sin(index * 39.346 + 4.1) * 9321.77
  const r1 = a - Math.floor(a)
  const r2 = b - Math.floor(b)
  const r3 = c - Math.floor(c)
  return {
    left: `${(r1 * 100).toFixed(2)}%`,
    top: `${(r2 * 100).toFixed(2)}%`,
    size: r3 > 0.82 ? 3 : r3 > 0.5 ? 2 : 1.4,
    delay: `${(r3 * 4).toFixed(2)}s`,
    duration: `${(2.6 + r1 * 3).toFixed(2)}s`,
  }
})

export function CosmicBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute -left-24 top-[-8%] h-80 w-80 animate-orb rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="absolute -right-24 top-[26%] h-72 w-72 animate-orb-slow rounded-full bg-sky-400/15 blur-3xl" />
      <div className="absolute bottom-[-14%] left-1/4 h-96 w-96 animate-orb rounded-full bg-violet-500/15 blur-3xl" />
      <div className="absolute left-[8%] top-[52%] h-48 w-48 animate-orb-slow rounded-full bg-amber-300/10 blur-3xl" />
      {STARS.map((star, index) => (
        <span
          key={index}
          className="absolute animate-twinkle rounded-full bg-white"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
    </div>
  )
}
