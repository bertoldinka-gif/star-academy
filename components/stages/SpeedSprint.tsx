'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Star, Timer, Volume2, Zap } from 'lucide-react'
import type { QuickMatchQuestion } from '@/data/modules'
import { estimateSpeechMs, speak } from '@/lib/audio'
import { seededShuffle } from '@/lib/game'
import { cn } from '@/lib/utils'
import { GameButton, ChoiceButton, type ChoiceState } from '../GameButton'
import { SceneArt } from '../SceneArt'
import { SoundWave } from '../SoundWave'
import { StarRating } from '../Stars'

const SPRINT_MS = 30_000

export function SpeedSprint({
  items,
  onMistake,
  onResolve,
  onDone,
}: {
  items: QuickMatchQuestion[]
  onMistake: (id: string) => void
  onResolve: (id: string) => void
  onDone: () => void
}) {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const [timeLeft, setTimeLeft] = useState(SPRINT_MS)
  const [speaking, setSpeaking] = useState(false)
  const deadline = useRef(Date.now() + SPRINT_MS)
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const speakTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const doneRef = useRef(false)

  const current = items[Math.min(index, items.length - 1)]
  const options = useMemo(
    () => seededShuffle(current.options, `sprint-${current.id}`),
    [current],
  )

  function finish() {
    if (doneRef.current) return
    doneRef.current = true
    setDone(true)
  }

  useEffect(() => {
    if (done) return
    const tick = setInterval(() => {
      const remaining = Math.max(0, deadline.current - Date.now())
      setTimeLeft(remaining)
      if (remaining <= 0) finish()
    }, 100)
    return () => clearInterval(tick)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done])

  useEffect(() => {
    return () => {
      if (advanceTimer.current) clearTimeout(advanceTimer.current)
      if (speakTimer.current) clearTimeout(speakTimer.current)
    }
  }, [])

  function playAudio(text: string) {
    speak(text)
    setSpeaking(true)
    if (speakTimer.current) clearTimeout(speakTimer.current)
    speakTimer.current = setTimeout(() => setSpeaking(false), estimateSpeechMs(text))
  }

  function pick(optionId: string) {
    if (picked !== null || doneRef.current) return
    const item = items[index]
    const correct = optionId === item.answerId
    setPicked(optionId)
    if (correct) {
      setScore((value) => value + 1)
      onResolve(item.id)
    } else {
      onMistake(item.id)
    }
    advanceTimer.current = setTimeout(() => {
      if (doneRef.current) return
      if (index >= items.length - 1) {
        finish()
        return
      }
      setIndex((value) => value + 1)
      setPicked(null)
    }, 850)
  }

  function stateFor(optionId: string): ChoiceState {
    if (picked === null) return 'idle'
    if (optionId === current.answerId) return 'correct'
    if (optionId === picked) return 'wrong'
    return 'dim'
  }

  if (done) {
    const ratio = score / items.length
    const stars = ratio >= 1 ? 3 : ratio >= 0.6 ? 2 : ratio > 0 ? 1 : 0
    return (
      <div className="animate-pop space-y-4 rounded-3xl border border-white/20 border-b-[6px] border-b-slate-950/70 bg-white/10 p-5 text-center backdrop-blur-md">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-b-[5px] border-amber-700 bg-gradient-to-b from-amber-300 to-amber-500">
          <Zap className="h-8 w-8 text-amber-950" aria-hidden />
        </div>
        <h3 className="font-display text-2xl font-bold text-white">Sprint complete!</h3>
        <p className="text-teal-50/90">
          You matched <span className="font-display font-bold text-amber-200">{score}</span> of{' '}
          {items.length} sentences.
        </p>
        <StarRating filled={stars} />
        <GameButton variant="emerald" size="lg" className="w-full" onClick={onDone}>
          Continue
          <ArrowRight className="h-5 w-5" aria-hidden />
        </GameButton>
      </div>
    )
  }

  const ratio = Math.max(0, Math.min(1, timeLeft / SPRINT_MS))
  const seconds = Math.ceil(timeLeft / 1000)

  return (
    <div className="space-y-3.5">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between font-display text-sm font-bold">
          <span className="flex items-center gap-1.5 text-amber-200">
            <Timer className="h-4 w-4" aria-hidden />
            {seconds}s
          </span>
          <span className="text-teal-100/85">
            {Math.min(index + 1, items.length)} / {items.length}
          </span>
          <span className="flex items-center gap-1 text-emerald-300">
            <Star className="h-4 w-4 fill-amber-300 text-amber-300" aria-hidden />
            {score}
          </span>
        </div>
        <div
          className="h-3 overflow-hidden rounded-full border border-white/15 bg-slate-950/60"
          role="progressbar"
          aria-label="Time remaining"
          aria-valuemin={0}
          aria-valuemax={30}
          aria-valuenow={seconds}
        >
          <div
            className={cn(
              'h-full rounded-full transition-[width] duration-100 ease-linear',
              ratio > 0.5
                ? 'bg-gradient-to-r from-emerald-400 to-teal-300'
                : ratio > 0.25
                  ? 'bg-gradient-to-r from-amber-400 to-amber-300'
                  : 'bg-gradient-to-r from-rose-500 to-rose-400',
            )}
            style={{ width: `${ratio * 100}%` }}
          />
        </div>
      </div>

      <p className="text-center font-display text-base font-semibold text-teal-50">
        {current.prompt}
      </p>

      <div className="relative mx-auto w-full max-w-[290px] overflow-hidden rounded-3xl border border-white/25 border-b-[6px] border-b-slate-950/70 shadow-xl">
        <SceneArt scene={current.scene ?? 'star'} className="aspect-[16/10]" />
        <button
          type="button"
          onClick={() => playAudio(current.audioText)}
          aria-label="Listen to the sentence"
          className="absolute bottom-2.5 right-2.5 flex h-12 w-12 items-center justify-center rounded-full border-b-[4px] border-b-sky-800 border-t border-t-white/40 bg-sky-400 text-sky-950 shadow-lg transition-all active:translate-y-[4px] active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
        >
          {speaking ? <SoundWave active tone="sky" /> : <Volume2 className="h-5 w-5" aria-hidden />}
        </button>
      </div>

      <div className="space-y-2.5">
        {options.map((option) => (
          <ChoiceButton
            key={option.id}
            state={stateFor(option.id)}
            disabled={picked !== null}
            onClick={() => pick(option.id)}
          >
            {option.text}
          </ChoiceButton>
        ))}
      </div>
    </div>
  )
}
