'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle2, ChevronLeft } from 'lucide-react'
import {
  STAGE_LABELS,
  type CEFR,
  type CommanderId,
  type ModuleData,
  type StageId,
} from '@/data/modules'
import { GameButton } from './GameButton'
import { StarRating } from './Stars'
import { DuelStage } from './stages/DuelStage'
import { ExamStage } from './stages/ExamStage'
import { MicroLesson } from './stages/MicroLesson'
import { WalkieMission } from './stages/WalkieMission'

const STAGE_SEQUENCE: StageId[] = ['lesson', 'walkie', 'duel', 'exam']

export function ModulePlayer({
  module,
  level,
  startStage,
  commander,
  onExit,
  onStageComplete,
  onExamPass,
  onMistake,
  onResolve,
}: {
  module: ModuleData
  level: CEFR
  startStage: StageId
  commander: { avatar: CommanderId; nickname: string }
  onExit: () => void
  onStageComplete: (nodeId: string) => void
  onExamPass: () => void
  onMistake: (id: string) => void
  onResolve: (id: string) => void
}) {
  const [stage, setStage] = useState<StageId>(startStage)
  const [clearedStage, setClearedStage] = useState<'lesson' | 'walkie' | 'duel' | null>(null)
  const [attemptKey, setAttemptKey] = useState(0)

  const stageNumber = STAGE_SEQUENCE.indexOf(clearedStage ?? stage) + 1

  function handleStageComplete(completed: 'lesson' | 'walkie' | 'duel') {
    onStageComplete(`${module.id}:${completed}`)
    setClearedStage(completed)
  }

  function goToNextStage(completed: 'lesson' | 'walkie' | 'duel') {
    const next = STAGE_SEQUENCE[STAGE_SEQUENCE.indexOf(completed) + 1]
    setClearedStage(null)
    setStage(next)
    setAttemptKey((value) => value + 1)
  }

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExit}
          aria-label="Back to map"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-b-[4px] border-b-slate-950 border-t border-t-white/25 bg-slate-700 text-white transition-all active:translate-y-[4px] active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
        >
          <ChevronLeft className="h-6 w-6" aria-hidden />
        </button>
        <div className="min-w-0 text-center">
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-300">
            {level} · {module.title}
          </p>
          <h1 className="font-display text-xl font-bold tracking-tight text-white">
            {STAGE_LABELS[clearedStage ?? stage]}
          </h1>
        </div>
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 font-display text-sm font-bold text-white"
          aria-label={`Stage ${stageNumber} of 4`}
        >
          {stageNumber}/4
        </div>
      </header>

      {clearedStage ? (
        <div className="animate-pop space-y-4 rounded-3xl border border-white/20 border-b-[6px] border-b-slate-950/70 bg-white/10 p-5 text-center backdrop-blur-md">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-b-[5px] border-emerald-800 bg-gradient-to-b from-emerald-300 to-emerald-500">
            <CheckCircle2 className="h-8 w-8 text-emerald-950" aria-hidden />
          </div>
          <h3 className="font-display text-2xl font-bold text-white">
            {STAGE_LABELS[clearedStage]} cleared!
          </h3>
          <StarRating filled={3} />
          <p className="text-sm leading-relaxed text-teal-50/90">
            {clearedStage === 'lesson' && 'Words unlocked. Pip can hear you loud and clear.'}
            {clearedStage === 'walkie' && 'Mission logged. The radio channel stays open.'}
            {clearedStage === 'duel' && 'You out-lasted your mentor. One more challenge waits.'}
          </p>
          <div className="flex flex-col gap-2.5">
            <GameButton
              variant="emerald"
              size="lg"
              className="w-full"
              onClick={() => goToNextStage(clearedStage)}
            >
              {clearedStage === 'duel' ? 'Face the Final Exam' : `Next: ${STAGE_LABELS[STAGE_SEQUENCE[STAGE_SEQUENCE.indexOf(clearedStage) + 1]]}`}
              <ArrowRight className="h-5 w-5" aria-hidden />
            </GameButton>
            <GameButton variant="slate" size="md" className="w-full" onClick={onExit}>
              Back to map
            </GameButton>
          </div>
        </div>
      ) : (
        <div key={`${stage}-${attemptKey}`} className="animate-slide-up">
          {stage === 'lesson' && (
            <MicroLesson
              module={module}
              onMistake={onMistake}
              onResolve={onResolve}
              onComplete={() => handleStageComplete('lesson')}
            />
          )}
          {stage === 'walkie' && (
            <WalkieMission
              mission={module.walkie}
              mentorId={module.mentor}
              onComplete={() => handleStageComplete('walkie')}
            />
          )}
          {stage === 'duel' && (
            <DuelStage
              module={module}
              commander={commander}
              onMistake={onMistake}
              onResolve={onResolve}
              onComplete={() => handleStageComplete('duel')}
            />
          )}
          {stage === 'exam' && (
            <ExamStage
              exam={module.exam}
              mentorId={module.mentor}
              levelTitle={level}
              onMistake={onMistake}
              onResolve={onResolve}
              onPass={onExamPass}
              onExit={onExit}
            />
          )}
        </div>
      )}
    </div>
  )
}
