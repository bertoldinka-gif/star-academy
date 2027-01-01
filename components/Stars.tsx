'use client'

import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

export function StarRating({
  filled,
  total = 3,
  className,
}: {
  filled: number
  total?: number
  className?: string
}) {
  return (
    <div className={cn('flex items-center justify-center gap-1.5', className)} aria-label={`${filled} of ${total} stars`} role="img">
      {Array.from({ length: total }, (_, index) => (
        <Star
          key={index}
          aria-hidden
          className={cn(
            'h-7 w-7 drop-shadow-[0_3px_0_rgba(120,53,15,0.6)]',
            index < filled ? 'animate-pop fill-amber-300 text-amber-500' : 'fill-transparent text-white/25',
          )}
          style={{ animationDelay: `${index * 90}ms` }}
        />
      ))}
    </div>
  )
}
