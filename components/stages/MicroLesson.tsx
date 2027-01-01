'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Volume2 } from 'lucide-react'
import type { DiscoveryCard, ModuleData } from '@/data/modules'
import { estimateSpeechMs, speak } from '@/lib/audio'
import { cn } from '@/lib/utils'
import { GameButton } from '../GameButton'
import { SceneArt } from '../SceneArt'
import { SoundWave } from '../SoundWave'
import { BlockBuilder } from './BlockBuilder'
import { SpeedSprint } from './SpeedSprint'

type Step = 'discover' | 'build' | 'sprint'

const STEP_COPY: Record<Step, { title: string; hint: string }> = {
  discover: { title: 'Visual Discovery', hint: 'Tap every picture. Listen and say the word.' },
  build: { title: 'Color Block Builder', hint: 'Listen, then snap the color blocks into the slots.' },
  sprint: { title: '30-Second Speed Sprint', hint: 'Match every picture to the sentence you hear.' },
}

const STEP_ORDER: Step[] = ['discover', 'build', 'sprint']

export function MicroLesson({
  module,
  onMistake,
  onResolve,
  onComplete,
}: {
  module: ModuleData
  onMistake: (id: string) => void
  onResolve: (id: string) => void
  onComplete: () => void
}) {
  const [step, setStep] = useState<Step>('discover')
  const stepIndex = STEP_ORDER.indexOf(step)
  const copy = STEP_COPY[step]

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-center gap-1.5" aria-hidden>
          {STEP_ORDER.map((item, index) => (
            <span
              key={item}
              className={cn(
                'h-2 flex-1 rounded-full transition-colors',
                index <= stepIndex ? 'bg-emerald-300' : 'bg-white/15',
              )}
            />
          ))}
        </div>
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight text-white">{copy.title}</h2>
          <p className="text-sm leading-relaxed text-teal-100/80">{copy.hint}</p>
        </div>
      </div>

      <div key={step} className="animate-slide-up">
        {step === 'discover' && (
          <Discovery cards={module.discovery} onDone={() => setStep('build')} />
        )}
        {step === 'build' && (
          <BlockBuilder
            questions={module.builder}
            onMistake={onMistake}
            onResolve={onResolve}
            onDone={() => setStep('sprint')}
          />
        )}
        {step === 'sprint' && (
          <SpeedSprint
            items={module.sprint}
            onMistake={onMistake}
            onResolve={onResolve}
            onDone={onComplete}
          />
        )}
      </div>
    </div>
  )
}

function Discovery({ cards, onDone }: { cards: DiscoveryCard[]; onDone: () => void }) {
  const [heard, setHeard] = useState<Set<string>>(new Set())
  const [activeId, setActiveId] = useState<string | null>(null)
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({})

  useEffect(() => {
    const pending = timers.current
    return () => {
      Object.values(pending).forEach((timer) => clearTimeout(timer))
    }
  }, [])

  function tapCard(card: DiscoveryCard) {
    speak(card.audioText)
    setHeard((previous) => new Set(previous).add(card.id))
    setActiveId(card.id)
    if (timers.current[card.id]) clearTimeout(timers.current[card.id])
    timers.current[card.id] = setTimeout(() => {
      setActiveId((current) => (current === card.id ? null : current))
    }, estimateSpeechMs(card.audioText))
  }

  const allHeard = heard.size >= cards.length

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        {cards.map((card) => {
          const isActive = activeId === card.id
          const isHeard = heard.has(card.id)
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => tapCard(card)}
              aria-label={`Listen to ${card.word}`}
              className={cn(
                'group relative select-none overflow-hidden rounded-3xl border border-white/20 border-b-[6px] bg-slate-950/40 text-left shadow-xl transition-all duration-100 active:translate-y-[5px] active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60',
                isHeard ? 'border-b-teal-700' : 'border-b-slate-950/70',
                isActive && 'ring-4 ring-emerald-300/80',
              )}
            >
              <SceneArt scene={card.scene} className="aspect-[4/3]" />
              {isActive && (
                <span className="absolute left-2.5 top-2.5 rounded-full border border-emerald-300/50 bg-slate-950/80 px-2 py-1.5 backdrop-blur-sm">
                  <SoundWave active />
                </span>
              )}
              <span className="flex items-center justify-between gap-2 bg-slate-950/55 px-3 py-2.5 backdrop-blur-sm">
                <span className="font-display text-lg font-bold text-white">{card.word}</span>
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-b-[3px] border-t border-t-white/40 transition-colors',
                    isActive
                      ? 'border-b-emerald-800 bg-emerald-400 text-emerald-950'
                      : 'border-b-sky-800 bg-sky-400 text-sky-950',
                  )}
                >
                  <Volume2 className="h-4 w-4" aria-hidden />
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <GameButton
        variant={allHeard ? 'emerald' : 'slate'}
        size="lg"
        disabled={!allHeard}
        className="w-full"
        onClick={onDone}
      >
        {allHeard ? (
          <>
            Continue
            <ArrowRight className="h-5 w-5" aria-hidden />
          </>
        ) : (
          `Listen to all cards (${heard.size}/${cards.length})`
        )}
      </GameButton>
    </div>
  )
}
