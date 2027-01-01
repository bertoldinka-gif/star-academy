'use client'

import { useRef, useState } from 'react'
import { ArrowRight, Heart, HeartCrack, RotateCcw } from 'lucide-react'
import type { ExamData, MentorId } from '@/data/modules'
import { KIND_LABELS } from '@/lib/game'
import { cn } from '@/lib/utils'
import { GameButton } from '../GameButton'
import { QuestionCard } from '../QuestionCard'

export function ExamStage({
  exam,
  mentorId,
  levelTitle,
  onMistake,
  onResolve,
  onPass,
  onExit,
}: {
  exam: ExamData
  mentorId: MentorId
  levelTitle: string
  onMistake: (id: string) => void
  onResolve: (id: string) => void
  onPass: () => void
  onExit: () => void
}) {
  const total = exam.questions.length
  const [attempt, setAttempt] = useState(0)
  const [index, setIndex] = useState(0)
  const [hearts, setHearts] = useState(exam.hearts)
  const [correct, setCorrect] = useState(0)
  const [failed, setFailed] = useState(false)

  const heartsRef = useRef(exam.hearts)
  const correctRef = useRef(0)
  const passCalledRef = useRef(false)

  const question = exam.questions[index]

  function handleResult(isCorrect: boolean) {
    if (isCorrect) {
      correctRef.current += 1
      setCorrect(correctRef.current)
      onResolve(question.id)
    } else {
      heartsRef.current = Math.max(0, heartsRef.current - 1)
      setHearts(heartsRef.current)
      onMistake(question.id)
    }
  }

  function handleNext() {
    if (heartsRef.current <= 0) {
      setFailed(true)
      return
    }
    if (index >= total - 1) {
      if (correctRef.current >= exam.passCount) {
        if (passCalledRef.current) return
        passCalledRef.current = true
        onPass()
      } else {
        setFailed(true)
      }
      return
    }
    setIndex((value) => value + 1)
  }

  function retry() {
    heartsRef.current = exam.hearts
    correctRef.current = 0
    passCalledRef.current = false
    setHearts(exam.hearts)
    setCorrect(0)
    setIndex(0)
    setFailed(false)
    setAttempt((value) => value + 1)
  }

  if (failed) {
    return (
      <div className="animate-pop space-y-4 rounded-3xl border border-white/20 border-b-[6px] border-b-slate-950/70 bg-white/10 p-5 text-center backdrop-blur-md">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-b-[5px] border-rose-800 bg-gradient-to-b from-rose-500 to-rose-700 text-white">
          <HeartCrack className="h-8 w-8" aria-hidden />
        </div>
        <h3 className="font-display text-2xl font-bold text-white">Not enough stars yet</h3>
        <p className="text-sm leading-relaxed text-teal-50/90">
          You answered <span className="font-display font-bold text-amber-200">{correct}</span> of{' '}
          {total} correctly. You need <span className="font-display font-bold text-white">{exam.passCount}</span>{' '}
          to pass the {levelTitle} exam.
        </p>
        <p className="text-xs leading-relaxed text-teal-100/70">
          Failed questions were packed into your Mistake Backpack. Drill them, then come back stronger.
        </p>
        <div className="flex flex-col gap-2.5">
          <GameButton variant="amber" size="lg" className="w-full" onClick={retry}>
            <RotateCcw className="h-5 w-5" aria-hidden />
            Try the exam again
          </GameButton>
          <GameButton variant="slate" size="md" className="w-full" onClick={onExit}>
            Back to map
          </GameButton>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2.5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.24em] text-amber-300">
              Final Level Exam
            </p>
            <h2 className="font-display text-xl font-bold tracking-tight text-white">{levelTitle}</h2>
          </div>
          <div className="flex items-center gap-1" role="img" aria-label={`${hearts} of ${exam.hearts} hearts left`}>
            {Array.from({ length: exam.hearts }, (_, heart) => (
              <Heart
                key={heart}
                aria-hidden
                className={cn(
                  'h-6 w-6 transition-all',
                  heart < hearts
                    ? 'fill-rose-400 text-rose-400 drop-shadow-[0_2px_0_rgba(127,29,29,0.8)]'
                    : 'fill-transparent text-white/25',
                )}
              />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between font-display text-xs font-bold text-teal-100/80">
          <span>
            Question {Math.min(index + 1, total)} of {total}
          </span>
          <span>Pass with {exam.passCount} correct</span>
        </div>
        <div className="flex gap-1.5" aria-hidden>
          {exam.questions.map((item, dot) => (
            <span
              key={item.id}
              className={cn(
                'h-1.5 flex-1 rounded-full transition-colors',
                dot < index ? 'bg-emerald-300' : dot === index ? 'bg-amber-300' : 'bg-white/15',
              )}
            />
          ))}
        </div>
      </div>

      <div
        key={`${question.id}-${attempt}`}
        className="animate-slide-up space-y-3 rounded-3xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-sm"
      >
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-amber-300/15 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-widest text-amber-200">
            {KIND_LABELS[question.kind]}
          </span>
          <span className="font-display text-xs font-bold text-teal-200/70">
            {correct} correct
          </span>
        </div>
        <QuestionCard
          question={question}
          mentorId={mentorId}
          onResult={handleResult}
          onNext={handleNext}
          nextLabel={index >= total - 1 ? 'Finish exam' : 'Next question'}
        />
      </div>

      {index >= total - 1 && (
        <p className="flex items-center justify-center gap-1.5 text-center text-xs text-teal-100/65">
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          Answer every question, then tap Finish exam.
        </p>
      )}
    </div>
  )
}
