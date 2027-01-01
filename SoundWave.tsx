'use client'

import { cn } from '@/lib/utils'

const BAR_HEIGHTS = [10, 18, 26, 16, 22, 12]

export function SoundWave({
  active,
  className,
  tone = 'emerald',
}: {
  active: boolean
  className?: string
  tone?: 'emerald' | 'sky' | 'amber'
}) {
  const color =
    tone === 'sky' ? 'bg-sky-300' : tone === 'amber' ? 'bg-amber-300' : 'bg-emerald-300'

  return (
    <span
      className={cn('inline-flex h-6 items-center justify-center gap-[3px]', className)}
      aria-hidden
    >
      {BAR_HEIGHTS.map((height, index) => (
        <span
          key={index}
          className={cn('w-[3px] rounded-full', color, active ? 'sound-bar' : 'opacity-40')}
          style={{
            height: active ? height : 5,
            animationDelay: `${index * 90}ms`,
          }}
        />
      ))}
    </span>
  )
}
