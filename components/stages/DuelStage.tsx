'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Flame, HeartCrack, RotateCcw, Trophy } from 'lucide-react'
import { MENTORS, type CommanderId, type ModuleData } from '@/data/modules'
import { KIND_LABELS, seededShuffle } from '@/lib/game'
import { cn } from '@/lib/utils'
import { CommanderArt, MentorArt } from '../AvatarArt'
import { GameButton } from '../GameButton'
import { QuestionCard } from '../QuestionCard'

const MATCH_SECONDS = 90
const CELLS = 5
const START_MS = 4500
const STEP_UP_MS = 1500
const STEP_DOWN_MS = 500
const MIN_MS = 2200
const MAX_MS = 6500

function formatClock(seconds: number) {
  const total = Math.max(0, Math.ceil(seconds))
  const minutes = Math.floor(total / 60)
  const rest = total % 60
  return `${minutes}:${String(rest).padStart(2, '0')}`
}

function EnergyCells({
  value,
  tone,
  label,
}: {
  value: number
  tone: 'emerald' | 'rose'
  label: string
}) {
  return (
    <div className="flex gap-[3px]" role="img" aria-label={label}>
      {Array.from({ length: CELLS }, (_, index) => {
        const filled = index < value
        return (
          <span
            key={index}
            className={cn(
              'h-2.5 w-2.5 rounded-[3px] transition-colors duration-300',
              filled
                ? tone === 'emerald'
                  ? 'bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.7)]'
                  : 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.7)]'
                : 'bg-white/10',
            )}
          />
        )
      })}
    </div>
  )
}

export function DuelStage({
  module,
  commander,
  onMistake,
  onResolve,
  onComplete,
}: {
  module: ModuleData
  commander: { avatar: CommanderId; nickname: string }
  onMistake: (id: string) => void
  onResolve: (id: string) => void
  onComplete: () => void
}) {
  const questions = module.duel
  const mentorId = module.mentor
  const mentor = MENTORS[mentorId]

  const [attempt, setAttempt] = useState(0)
  const [round, setRound] = useState(0)
  const [energy, setEnergy] = useState({ player: CELLS, mentor: CELLS })
  const [mentorMs, setMentorMs] = useState(START_MS)
  const [timeLeft, setTimeLeft] = useState(MATCH_SECONDS)
  const [streak, setStreak] = useState(0)
  const [locked, setLocked] = useState(false)
  const [failNonce, setFailNonce] = useState(0)
  const [matchResult, setMatchResult] = useState<'win' | 'lose' | null>(null)

  const energyRef = useRef(energy)
  energyRef.current = energy
  const lockedRef = useRef(false)

  const cycle = Math.floor(round / questions.length)
  const order = useMemo(
    () =>
      seededShuffle(
        questions.map((_, index) => index),
        `duel-${module.id}-${attempt}-${cycle}`,
      ),
    [questions, module.id, attempt, cycle],
  )
  const question = questions[order[round % questions.length]]
  const questionKey = `${question.id}-${round}-${attempt}`

  function finishMatch(reason: 'ko' | 'time') {
    setMatchResult((current) => {
      if (current) return current
      const { player, mentor: mentorEnergy } = energyRef.current
      if (player <= 0) return 'lose'
      if (mentorEnergy <= 0) return 'win'
      if (reason === 'time') return player > mentorEnergy ? 'win' : 'lose'
      return player > mentorEnergy ? 'win' : 'lose'
    })
  }

  // Whole-match clock
  useEffect(() => {
    if (matchResult) return
    const endAt = Date.now() + MATCH_SECONDS * 1000
    setTimeLeft(MATCH_SECONDS)
    const interval = setInterval(() => {
      const remaining = Math.max(0, endAt - Date.now())
      setTimeLeft(remaining / 1000)
      if (remaining <= 0) {
        clearInterval(interval)
        finishMatch('time')
      }
    }, 200)
    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matchResult, attempt])

  // Adaptive mentor focus timer for the current round
  useEffect(() => {
    if (matchResult || locked) return
    const timeout = setTimeout(() => {
      if (lockedRef.current) return
      setFailNonce((value) => value + 1)
    }, mentorMs)
    return () => clearTimeout(timeout)
  }, [questionKey, locked, matchResult, mentorMs])

  function handleResult(correct: boolean) {
    if (lockedRef.current) return
    lockedRef.current = true
    setLocked(true)
    const next = { ...energyRef.current }
    if (correct) {
      next.mentor = Math.max(0, next.mentor - 1)
      setStreak((value) => value + 1)
      setMentorMs((value) => Math.max(MIN_MS, value - STEP_DOWN_MS))
      onResolve(question.id)
    } else {
      next.player = Math.max(0, next.player - 1)
      setStreak(0)
      setMentorMs((value) => Math.min(MAX_MS, value + STEP_UP_MS))
      onMistake(question.id)
    }
    energyRef.current = next
    setEnergy(next)
  }

  function handleNext() {
    const { player, mentor: mentorEnergy } = energyRef.current
    if (player <= 0 || mentorEnergy <= 0) {
      finishMatch('ko')
      return
    }
    lockedRef.current = false
    setLocked(false)
    setFailNonce(0)
    setRound((value) => value + 1)
  }

  function retry() {
    const fresh = { player: CELLS, mentor: CELLS }
    energyRef.current = fresh
    lockedRef.current = false
    setEnergy(fresh)
    setMentorMs(START_MS)
    setStreak(0)
    setRound(0)
    setTimeLeft(MATCH_SECONDS)
    setLocked(false)
    setFailNonce(0)
    setMatchResult(null)
    setAttempt((value) => value + 1)
  }

  if (matchResult) {
    const won = matchResult === 'win'
    return (
      <div className="animate-pop space-y-4 rounded-3xl border border-white/20 border-b-[6px] border-b-slate-950/70 bg-white/10 p-5 text-center backdrop-blur-md">
        <div
          className={cn(
            'mx-auto flex h-16 w-16 items-center justify-center rounded-full border-b-[5px]',
            won
              ? 'border-amber-700 bg-gradient-to-b from-amber-300 to-amber-500 text-amber-950'
              : 'border-rose-800 bg-gradient-to-b from-rose-500 to-rose-700 text-white',
          )}
        >
          {won ? <Trophy className="h-8 w-8" aria-hidden /> : <HeartCrack className="h-8 w-8" aria-hidden />}
        </div>
        <h3 className="font-display text-2xl font-bold text-white">
          {won ? 'Duel won!' : 'So close!'}
        </h3>
        <p className="text-sm leading-relaxed text-teal-50/90">
          {won
            ? `${mentor.name} is out of energy. Sharp ears, Commander!`
            : `${mentor.name} held on this time. Every round makes your ear faster — try again!`}
        </p>
        <div className="flex items-center justify-center gap-5 font-display text-sm font-bold">
          <span className="flex items-center gap-2 text-emerald-200">
            You <EnergyCells value={energy.player} tone="emerald" label={`Your energy ${energy.player} of ${CELLS}`} />
          </span>
          <span className="flex items-center gap-2 text-rose-200">
            {mentor.name}
            <EnergyCells value={energy.mentor} tone="rose" label={`${mentor.name} energy ${energy.mentor} of ${CELLS}`} />
          </span>
        </div>
        {won ? (
          <GameButton variant="emerald" size="lg" className="w-full" onClick={onComplete}>
            Claim the win
            <ArrowRight className="h-5 w-5" aria-hidden />
          </GameButton>
        ) : (
          <GameButton variant="amber" size="lg" className="w-full" onClick={retry}>
            <RotateCcw className="h-5 w-5" aria-hidden />
            Duel again
          </GameButton>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="flex items-stretch gap-2">
        <div className="min-w-0 flex-1 rounded-2xl border border-white/15 bg-slate-950/45 p-2">
          <div className="flex items-center gap-1.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-emerald-300/70 bg-emerald-400/15">
              <CommanderArt id={commander.avatar} decorative className="h-11 w-11 translate-y-1.5" />
            </div>
            <div className="min-w-0">
              <p className="break-words font-display text-[13px] font-bold leading-tight text-white">
                {commander.nickname}
              </p>
              <div className="mt-1.5">
                <EnergyCells value={energy.player} tone="emerald" label={`Your energy ${energy.player} of ${CELLS}`} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex w-[66px] shrink-0 flex-col items-center justify-center rounded-2xl border border-white/15 bg-slate-950/55 px-1 py-1.5">
          <span className="font-display text-[9px] font-bold uppercase tracking-[0.2em] text-teal-200/80">
            Clock
          </span>
          <span
            className={cn(
              'font-display text-[22px] font-bold tabular-nums leading-tight',
              timeLeft <= 15 ? 'animate-pulse text-rose-300' : 'text-white',
            )}
          >
            {formatClock(timeLeft)}
          </span>
        </div>

        <div className="min-w-0 flex-1 rounded-2xl border border-white/15 bg-slate-950/45 p-2">
          <div className="flex items-center justify-end gap-1.5 text-right">
            <div className="min-w-0">
              <p className="break-words font-display text-[13px] font-bold leading-tight text-white">
                {mentor.name}
              </p>
              <div className="mt-1.5 flex justify-end">
                <EnergyCells value={energy.mentor} tone="rose" label={`${mentor.name} energy ${energy.mentor} of ${CELLS}`} />
              </div>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-rose-300/70 bg-rose-400/15">
              <MentorArt id={mentorId} decorative className="h-11 w-11 translate-y-1" />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-teal-200/80">
          <span>
            {mentor.name} focus timer · {(mentorMs / 1000).toFixed(1)}s
          </span>
          {streak > 0 && (
            <span className="flex items-center gap-1 text-amber-300">
              <Flame className="h-3.5 w-3.5" aria-hidden />
              Streak x{streak}
            </span>
          )}
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <div
            key={questionKey}
            className="animate-think-bar h-full rounded-full bg-gradient-to-r from-rose-400 via-amber-300 to-emerald-300"
            style={{
              animationDuration: `${mentorMs}ms`,
              animationPlayState: locked ? 'paused' : 'running',
            }}
          />
        </div>
      </div>

      <div
        key={questionKey}
        className="animate-slide-up space-y-3 rounded-3xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-sm"
      >
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-white/10 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-widest text-teal-100/90">
            {KIND_LABELS[question.kind]}
          </span>
          <span className="font-display text-xs font-bold text-teal-200/70">Round {round + 1}</span>
        </div>
        <QuestionCard
          question={question}
          mentorId={mentorId}
          failSignal={failNonce}
          onResult={handleResult}
          onNext={handleNext}
          nextLabel="Next round"
        />
      </div>

      <p className="text-center text-xs leading-relaxed text-teal-100/65">
        Answer before {mentor.name}&apos;s focus timer runs out to drain one energy cell.
      </p>
    </div>
  )
}
