'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, Rocket } from 'lucide-react'
import { ComicPanel } from './ComicArt'
import { GameButton } from './GameButton'

export function ComicIntro({
  nickname,
  onFinish,
}: {
  nickname: string
  onFinish: () => void
}) {
  const [index, setIndex] = useState(0)

  const panels = [
    {
      title: 'A signal in the forest',
      caption: "Robot Pip's scout pod lands in a glowing forest on planet Lexia.",
    },
    {
      title: 'Power critical',
      caption: 'Oh no! Pip\u2019s battery drops to 10%. His HUD flashes: LANGUAGE MODULE: ERROR.',
    },
    {
      title: 'Calling the Commander',
      caption: `Pip grabs the walkie-talkie. "${nickname}, do you read me? I need your help!"`,
    },
  ]

  const panel = panels[index]
  const isLast = index === panels.length - 1

  return (
    <div className="space-y-4">
      <header className="space-y-2 pt-2">
        <div className="flex items-center justify-between gap-3">
          <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-emerald-300">
            Mission Briefing
          </p>
          <div className="flex shrink-0 gap-1.5" aria-hidden>
            {panels.map((_, dot) => (
              <span
                key={dot}
                className={`h-2 rounded-full transition-all ${
                  dot === index ? 'w-6 bg-amber-300' : dot < index ? 'w-2 bg-emerald-300' : 'w-2 bg-white/25'
                }`}
              />
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          {index > 0 && (
            <button
              type="button"
              onClick={() => setIndex((value) => value - 1)}
              aria-label="Previous panel"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-t border-t-white/25 border-b-[4px] border-b-slate-950 bg-slate-700 text-white transition-all active:translate-y-[4px] active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden />
            </button>
          )}
          <h1 className="min-w-0 text-balance font-display text-3xl font-bold leading-tight tracking-tight text-white drop-shadow-[0_2px_0_rgba(6,78,59,0.9)]">
            {panel.title}
          </h1>
        </div>
      </header>

      <figure
        key={index}
        className="animate-slide-up overflow-hidden rounded-[1.75rem] border border-white/25 border-b-[7px] border-b-slate-950/70 bg-slate-950/50 shadow-2xl"
      >
        <div className="relative rounded-[1.5rem] p-1.5">
          <div className="overflow-hidden rounded-[1.15rem]">
            <ComicPanel panel={(index + 1) as 1 | 2 | 3} />
          </div>
          <span className="absolute left-3.5 top-3.5 rounded-full border border-white/25 bg-slate-950/75 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur">
            Panel {index + 1} / {panels.length}
          </span>
        </div>
        <figcaption className="border-t border-white/10 bg-white/5 px-4 py-3.5">
          <p className="text-pretty text-[15px] font-semibold leading-relaxed text-white" aria-live="polite">
            {panel.caption}
          </p>
        </figcaption>
      </figure>

      <GameButton
        variant="gold"
        size="lg"
        className="w-full"
        onClick={() => (isLast ? onFinish() : setIndex((value) => value + 1))}
      >
        {isLast ? (
          <>
            <Rocket className="h-5 w-5" aria-hidden />
            Let&apos;s go, Commander!
          </>
        ) : (
          <>
            Next panel
            <ArrowRight className="h-5 w-5" aria-hidden />
          </>
        )}
      </GameButton>
    </div>
  )
}
