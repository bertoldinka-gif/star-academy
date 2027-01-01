'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CheckCircle2, Eye, EyeOff, Radio, Signal } from 'lucide-react'
import type { MentorId, WalkieMission as WalkieMissionData } from '@/data/modules'
import { MENTORS } from '@/data/modules'
import { estimateSpeechMs, speak } from '@/lib/audio'
import { cn } from '@/lib/utils'
import { MentorArt } from '../AvatarArt'
import { GameButton } from '../GameButton'
import { SceneArt } from '../SceneArt'
import { StarRating } from '../Stars'

const GRILLE_BARS = [0, 1, 2, 3]
const WAVE_BARS = Array.from({ length: 18 }, (_, index) => index)

export function WalkieMission({
  mission,
  mentorId,
  onComplete,
}: {
  mission: WalkieMissionData
  mentorId: MentorId
  onComplete: () => void
}) {
  const [stepIndex, setStepIndex] = useState(0)
  const [solved, setSolved] = useState(false)
  const [wrongId, setWrongId] = useState<string | null>(null)
  const [listening, setListening] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [missionDone, setMissionDone] = useState(false)
  const [wrongCount, setWrongCount] = useState(0)

  const listenTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const wrongTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (listenTimer.current) clearTimeout(listenTimer.current)
      if (advanceTimer.current) clearTimeout(advanceTimer.current)
      if (wrongTimer.current) clearTimeout(wrongTimer.current)
    }
  }, [])

  const step = mission.steps[stepIndex]
  const mentor = MENTORS[mentorId]

  function pushToListen() {
    if (missionDone) return
    speak(step.audioText)
    setListening(true)
    if (listenTimer.current) clearTimeout(listenTimer.current)
    listenTimer.current = setTimeout(() => setListening(false), estimateSpeechMs(step.audioText))
  }

  function tapItem(itemId: string) {
    if (solved || missionDone) return
    if (itemId === step.targetItemId) {
      setSolved(true)
      setWrongId(null)
      if (advanceTimer.current) clearTimeout(advanceTimer.current)
      advanceTimer.current = setTimeout(() => {
        if (stepIndex >= mission.steps.length - 1) {
          setMissionDone(true)
        } else {
          setStepIndex((value) => value + 1)
          setSolved(false)
          setListening(false)
          setRevealed(false)
        }
      }, 800)
    } else {
      setWrongCount((value) => value + 1)
      setWrongId(itemId)
      if (wrongTimer.current) clearTimeout(wrongTimer.current)
      wrongTimer.current = setTimeout(
        () => setWrongId((current) => (current === itemId ? null : current)),
        600,
      )
    }
  }

  if (missionDone) {
    const stars = wrongCount === 0 ? 3 : wrongCount <= 2 ? 2 : 1
    return (
      <div className="animate-pop space-y-4 rounded-3xl border border-white/20 border-b-[6px] border-b-slate-950/70 bg-white/10 p-5 text-center backdrop-blur-md">
        <div className="relative mx-auto h-24 w-24">
          <div className="absolute inset-0 animate-glow-pulse rounded-full bg-emerald-400/25 blur-xl" />
          <MentorArt id={mentorId} className="relative mx-auto h-24 w-24 animate-float" />
        </div>
        <h3 className="font-display text-2xl font-bold text-white">Mission complete!</h3>
        <p className="text-sm leading-relaxed text-teal-50/90">
          {mission.title} — {mentor.name} heard you loud and clear, Commander.
        </p>
        <StarRating filled={stars} />
        <GameButton variant="emerald" size="lg" className="w-full" onClick={onComplete}>
          Continue
          <ArrowRight className="h-5 w-5" aria-hidden />
        </GameButton>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.24em] text-emerald-300">
            Audio Mission
          </p>
          <h2 className="font-display text-xl font-bold tracking-tight text-white">{mission.title}</h2>
        </div>
        <div className="flex items-center gap-1.5" aria-hidden>
          {mission.steps.map((item, index) => (
            <span
              key={item.id}
              className={cn(
                'h-2 rounded-full transition-all',
                index === stepIndex ? 'w-6 bg-amber-300' : index < stepIndex ? 'w-2 bg-emerald-300' : 'w-2 bg-white/20',
              )}
            />
          ))}
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[340px] pt-8">
        <div className="absolute right-14 top-2 h-9 w-2.5 rotate-12 rounded-full bg-gradient-to-b from-slate-200 to-slate-500" aria-hidden />
        <div className="absolute right-11 top-0 h-3.5 w-3.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" aria-hidden />

        <div className="rounded-[2rem] border-x-4 border-t-4 border-b-[10px] border-slate-500/50 border-b-slate-950 bg-gradient-to-b from-slate-700 to-slate-900 p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex flex-1 flex-col gap-1.5" aria-hidden>
              {GRILLE_BARS.map((bar) => (
                <span key={bar} className="h-1.5 rounded-full bg-slate-950/60" />
              ))}
            </div>
            <div className="flex items-center gap-1.5" aria-hidden>
              <span className={cn('h-2.5 w-2.5 rounded-full', listening ? 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.9)]' : 'bg-rose-900')} />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            </div>
          </div>

          <div className="rounded-2xl border-4 border-slate-950 bg-gradient-to-b from-teal-950 to-emerald-950 p-3">
            <div className="flex items-center justify-between font-display text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-300/90">
              <span>
                CH 01 · {mentor.name}
              </span>
              <Signal className="h-4 w-4" aria-hidden />
            </div>
            <div className="mt-2 flex items-center gap-3">
              <MentorArt
                id={mentorId}
                decorative
                className="h-14 w-14 shrink-0 drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)]"
              />
              <div className="flex h-12 flex-1 items-center justify-center gap-[3px] rounded-xl bg-black/30 px-2" aria-hidden>
                {WAVE_BARS.map((bar) => (
                  <span
                    key={bar}
                    className={cn('w-1.5 rounded-full bg-emerald-300', listening ? 'wave-bar' : 'opacity-40')}
                    style={{
                      height: listening ? 10 + ((bar * 7) % 26) : 5,
                      animationDelay: `${(bar % 6) * 90}ms`,
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="mt-2.5 min-h-[3.5rem] rounded-xl border border-emerald-400/20 bg-black/30 px-3 py-2">
              {revealed ? (
                <p className="text-pretty text-[13px] font-semibold leading-snug text-emerald-100" aria-live="polite">
                  {step.audioText}
                </p>
              ) : (
                <p className="select-none text-[13px] font-semibold tracking-[0.3em] text-emerald-200/40" aria-hidden>
                  • • • • • • • • • •
                </p>
              )}
              {!revealed && (
                <span className="sr-only">
                  Subtitles are hidden. Use the eye button to show {mentor.name}&apos;s words.
                </span>
              )}
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setRevealed((value) => !value)}
              aria-pressed={revealed}
              aria-label={revealed ? 'Hide subtitles' : 'Show subtitles'}
              className="flex h-12 w-12 items-center justify-center rounded-full border-b-[4px] border-b-slate-950 border-t border-t-white/25 bg-slate-700 text-slate-100 transition-all active:translate-y-[4px] active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
            >
              {revealed ? <EyeOff className="h-5 w-5" aria-hidden /> : <Eye className="h-5 w-5" aria-hidden />}
            </button>
            <span className="mx-0.5 h-10 w-10 rounded-full border-4 border-slate-950 bg-gradient-to-b from-slate-400 to-slate-600 shadow" aria-hidden />
            <span className="mx-0.5 h-10 w-10 rounded-full border-4 border-slate-950 bg-gradient-to-b from-slate-400 to-slate-600 shadow" aria-hidden />
            <span className="ml-auto font-display text-xs font-bold uppercase tracking-widest text-slate-300">
              Task {stepIndex + 1} / {mission.steps.length}
            </span>
          </div>

          <button
            type="button"
            onClick={pushToListen}
            className="mt-3 flex min-h-[60px] w-full items-center justify-center gap-2.5 rounded-2xl border-t border-t-red-300/60 border-b-[8px] border-b-red-900 bg-gradient-to-b from-red-500 to-red-600 px-4 font-display text-xl font-bold tracking-wide text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.35),0_12px_20px_-10px_rgba(0,0,0,0.8)] transition-all active:translate-y-[8px] active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
          >
            <Radio className={cn('h-6 w-6', listening && 'animate-pulse')} aria-hidden />
            {listening ? 'Listening…' : 'Push to Listen'}
          </button>
        </div>
      </div>

      <div className="space-y-2.5">
        <p className="text-center font-display text-sm font-bold uppercase tracking-[0.18em] text-teal-200">
          Tap the item {mentor.name} asks for
        </p>
        <div className="grid grid-cols-3 gap-2.5">
          {mission.items.map((item) => {
            const isTarget = solved && item.id === step.targetItemId
            const isWrong = wrongId === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => tapItem(item.id)}
                disabled={solved}
                aria-label={`Tap the ${item.label}`}
                className={cn(
                  'relative select-none overflow-hidden rounded-2xl border border-white/20 border-b-[5px] border-b-slate-950/70 bg-slate-950/40 text-left shadow-lg transition-all duration-100 active:translate-y-[4px] active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60 disabled:cursor-default',
                  isTarget && 'border-b-emerald-700 ring-4 ring-emerald-300',
                  isWrong && 'animate-shake ring-4 ring-rose-400',
                )}
              >
                <SceneArt scene={item.scene} className="aspect-square" />
                {isTarget && (
                  <span className="absolute right-1.5 top-1.5 flex h-6 w-6 animate-pop items-center justify-center rounded-full bg-emerald-400 text-emerald-950 shadow">
                    <CheckCircle2 className="h-4 w-4" aria-hidden />
                  </span>
                )}
                <span className="block bg-slate-950/60 px-1.5 py-1.5 text-center font-display text-[13px] font-bold leading-tight text-white">
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {solved
            ? 'Correct item. Loading the next task.'
            : listening
              ? `${mentor.name} is talking.`
              : ''}
        </p>
      </div>
    </div>
  )
}
