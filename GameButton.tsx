'use client'

import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'

type Variant = 'emerald' | 'sky' | 'amber' | 'rose' | 'violet' | 'slate' | 'gold'

const VARIANTS: Record<Variant, string> = {
  emerald: 'bg-emerald-400 border-b-emerald-700 text-emerald-950 hover:bg-emerald-300',
  sky: 'bg-sky-400 border-b-sky-700 text-sky-950 hover:bg-sky-300',
  amber: 'bg-amber-400 border-b-amber-700 text-amber-950 hover:bg-amber-300',
  rose: 'bg-rose-500 border-b-rose-800 text-white hover:bg-rose-400',
  violet: 'bg-violet-500 border-b-violet-800 text-white hover:bg-violet-400',
  slate: 'bg-slate-700 border-b-slate-950 text-white hover:bg-slate-600',
  gold: 'bg-gradient-to-b from-amber-300 to-amber-400 border-b-amber-700 text-amber-950 hover:brightness-105',
}

const SIZES = {
  sm: 'h-11 rounded-xl px-3.5 text-sm gap-1.5',
  md: 'h-12 rounded-2xl px-5 text-base gap-2',
  lg: 'h-14 rounded-2xl px-6 text-lg gap-2.5',
}

const BASE =
  'inline-flex select-none items-center justify-center whitespace-nowrap border-b-[5px] font-display font-bold tracking-wide shadow-[inset_0_2px_0_rgba(255,255,255,0.4),0_10px_18px_-10px_rgba(0,0,0,0.7)] transition-all duration-75 active:translate-y-[5px] active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60 disabled:pointer-events-none disabled:opacity-45 disabled:saturate-50'

export interface GameButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: keyof typeof SIZES
  children: ReactNode
}

export function GameButton({
  variant = 'emerald',
  size = 'md',
  className,
  children,
  type = 'button',
  ...props
}: GameButtonProps) {
  return (
    <button
      type={type}
      className={cn(BASE, VARIANTS[variant], SIZES[size], className)}
      {...props}
    >
      {children}
    </button>
  )
}

export type ChoiceState = 'idle' | 'correct' | 'wrong' | 'dim'

const CHOICE_STATES: Record<ChoiceState, string> = {
  idle:
    'border-b-slate-950/50 bg-white/12 text-white hover:bg-white/20 active:translate-y-[5px] active:border-b-0',
  correct: 'border-b-emerald-700 bg-emerald-500 text-white',
  wrong: 'border-b-rose-800 bg-rose-500 text-white animate-shake',
  dim: 'border-b-slate-950/50 bg-white/5 text-white/45',
}

export function ChoiceButton({
  state = 'idle',
  className,
  children,
  trailing,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  state?: ChoiceState
  trailing?: ReactNode
}) {
  return (
    <button
      type="button"
      className={cn(
        'flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl border-b-[5px] px-4 py-3 text-left font-display text-base font-semibold shadow-[inset_0_2px_0_rgba(255,255,255,0.25)] backdrop-blur-sm transition-all duration-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60 disabled:cursor-default',
        CHOICE_STATES[state],
        className,
      )}
      {...props}
    >
      <span className="min-w-0 text-pretty">{children}</span>
      {trailing ?? (
        state === 'correct' ? (
          <Check className="h-5 w-5 shrink-0" aria-hidden />
        ) : state === 'wrong' ? (
          <X className="h-5 w-5 shrink-0" aria-hidden />
        ) : null
      )}
    </button>
  )
}
