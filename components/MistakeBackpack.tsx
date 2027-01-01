'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle2, RotateCcw, Wrench } from 'lucide-react'
import type { Question } from '@/data/modules'
import { findQuestion, KIND_LABELS } from '@/lib/game'
import { MentorArt } from './AvatarArt'
import { GameButton } from './GameButton'
import { QuestionCard } from './QuestionCard'

interface DrillItem {
  id: string
  question: Question
  moduleTitle: string
}

function buildDrillItems(mistakeIds: string[]): DrillItem[] {
  const items: DrillItem[] = []
  for (const id of mistakeIds) {
    const found = findQuestion(id)
    if (found) items.push({ id, question: found.question, moduleTitle: found.module.title })
  }
  return items
}

function questionPreview(question: Question) {
  if (question.kind === 'dialogue_reply') return question.mentorLine
  if (question.kind === 'quick_match') {
    return question.options.find((option) => option.id === question.answerId)?.text ?? ''
  }
  return question.audioText
}

export function MistakeBackpack({
  mistakeIds,
  onResolve,
}: {
  mistakeIds: string[]
  onResolve: (id: string) => void
}) {
  const [drillItems, setDrillItems] = useState<DrillItem[] | null>(null)
  const [drillIndex, setDrillIndex] = useState(0)
  const [cleared, setCleared] = useState(0)
  const [finished, setFinished] = useState(false)

  const available = buildDrillItems(mistakeIds)

  function startDrill() {
    const items = buildDrillItems(mistakeIds)
    if (items.length === 0) return
    setDrillItems(items)
    setDrillIndex(0)
    setCleared(0)
    setFinished(false)
  }

  if (drillItems && finished) {
    const total = drillItems.length
    return (
      <div className="animate-pop space-y-4 rounded-3xl border border-white/15 bg-white/[0.07] p-5 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-b-[5px] border-emerald-800 bg-gradient-to-b from-emerald-300 to-emerald-500">
          <CheckCircle2 className="h-8 w-8 text-emerald-950" aria-hidden />
        </div>
        <h3 className="font-display text-2xl font-bold text-white">Drill complete!</h3>
        <p className="text-sm leading-relaxed text-teal-50/90">
          You repaired <span className="font-display font-bold text-emerald-300">{cleared}</span> of {total}{' '}
          questions. Repaired questions leave the backpack for good.
        </p>
        <div className="flex flex-col gap-2.5">
          {mistakeIds.length > 0 && (
            <GameButton variant="amber" size="lg" className="w-full" onClick={startDrill}>
              <RotateCcw className="h-5 w-5" aria-hidden />
              Keep drilling ({available.length} left)
            </GameButton>
          )}
          <GameButton
            variant="slate"
            size="md"
            className="w-full"
            onClick={() => {
              setDrillItems(null)
              setFinished(false)
            }}
          >
            Back to backpack
          </GameButton>
        </div>
      </div>
    )
  }

  if (drillItems) {
    const item = drillItems[drillIndex]
    const isLast = drillIndex >= drillItems.length - 1
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <p className="font-display text-sm font-bold text-teal-200">
            Drill {drillIndex + 1} / {drillItems.length}
          </p>
          <div className="flex gap-1.5" aria-hidden>
            {drillItems.map((drillItem, dot) => (
              <span
                key={drillItem.id}
                className={`h-1.5 w-6 rounded-full ${
                  dot < drillIndex ? 'bg-emerald-300' : dot === drillIndex ? 'bg-amber-300' : 'bg-white/15'
                }`}
              />
            ))}
          </div>
        </div>
        <div
          key={`${item.id}-${drillIndex}`}
          className="animate-slide-up space-y-3 rounded-3xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-amber-300/15 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-widest text-amber-200">
              {KIND_LABELS[item.question.kind]}
            </span>
            <span className="font-display text-xs font-bold text-teal-200/70">
              {item.moduleTitle}
            </span>
          </div>
          <QuestionCard
            key={`${item.id}-${drillIndex}`}
            question={item.question}
            onResult={(correct) => {
              if (correct) {
                setCleared((value) => value + 1)
                onResolve(item.id)
              }
            }}
            onNext={() => {
              if (isLast) {
                setFinished(true)
              } else {
                setDrillIndex((value) => value + 1)
              }
            }}
            nextLabel={isLast ? 'Finish drill' : 'Next question'}
          />
        </div>
      </div>
    )
  }

  if (available.length === 0) {
    return (
      <div className="space-y-4 rounded-3xl border border-white/15 bg-white/[0.07] p-6 text-center">
        <div className="relative mx-auto h-28 w-28">
          <div className="absolute inset-0 animate-glow-pulse rounded-full bg-emerald-400/20 blur-2xl" />
          <MentorArt id="robot-pip" decorative className="relative mx-auto h-28 w-28 animate-float" />
        </div>
        <h3 className="font-display text-xl font-bold text-white">Your backpack is empty!</h3>
        <p className="text-sm leading-relaxed text-teal-100/80">
          No broken sentences to fix. When a question trips you up in a duel or exam, Pip packs it in here
          for a quick drill.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <p className="text-sm leading-relaxed text-teal-100/80">
        These questions got away last time. Drill them to repair the sentences and clear your backpack.
      </p>
      <ul className="space-y-2.5">
        {available.map((item) => (
          <li
            key={item.id}
            className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/[0.07] p-3"
          >
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 text-amber-200">
              <Wrench className="h-4 w-4" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="font-display text-[10px] font-bold uppercase tracking-widest text-teal-200/80">
                {KIND_LABELS[item.question.kind]} · {item.moduleTitle}
              </p>
              <p className="truncate font-display text-base font-semibold text-white">
                {questionPreview(item.question)}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <GameButton variant="amber" size="lg" className="w-full" onClick={startDrill}>
        <Wrench className="h-5 w-5" aria-hidden />
        Start drill ({available.length})
        <ArrowRight className="h-5 w-5" aria-hidden />
      </GameButton>
    </div>
  )
}
