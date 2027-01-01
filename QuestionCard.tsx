'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Bug, CheckCircle2, MessageCircle, Volume2, XCircle } from 'lucide-react'
import type { BuildQuestion, FixBugQuestion, MentorId, Question, WordBlock } from '@/data/modules'
import { estimateSpeechMs, speak } from '@/lib/audio'
import { seededShuffle } from '@/lib/game'
import { ROLE_STYLES } from '@/lib/grammar'
import { cn } from '@/lib/utils'
import { MentorArt } from './AvatarArt'
import { ChoiceButton, GameButton, type ChoiceState } from './GameButton'
import { SceneArt } from './SceneArt'
import { SoundWave } from './SoundWave'

const SUCCESS_TEXT: Record<Question['kind'], string> = {
  build: 'Perfect!',
  fix_bug: 'Bug fixed!',
  quick_match: 'Yes! That is it.',
  dialogue_reply: 'Great reply!',
}

function correctedBlocks(question: Question): WordBlock[] | null {
  if (question.kind === 'build') return question.blocks
  if (question.kind === 'fix_bug') {
    const fix = question.fixOptions.find((option) => option.correct)?.text ?? ''
    return question.blocks.map((block) => ({
      text: block.id === question.brokenId ? fix : block.text,
      role: block.role,
    }))
  }
  return null
}

function answerSentence(question: Question): string {
  if (question.kind === 'quick_match' || question.kind === 'dialogue_reply') {
    return question.options.find((option) => option.id === question.answerId)?.text ?? ''
  }
  const blocks = correctedBlocks(question)
  return blocks ? blocks.map((block) => block.text).join(' ') : ''
}

function spokenTarget(question: Question): string {
  if (question.kind === 'dialogue_reply') {
    return question.options.find((option) => option.id === question.answerId)?.text ?? ''
  }
  return question.audioText
}

export interface QuestionCardProps {
  question: Question
  mentorId?: MentorId
  onResult?: (correct: boolean) => void
  onNext?: (correct: boolean) => void
  nextLabel?: string
  failSignal?: number
}

export function QuestionCard({
  question,
  mentorId = 'robot-pip',
  onResult,
  onNext,
  nextLabel,
  failSignal = 0,
}: QuestionCardProps) {
  const [result, setResult] = useState<boolean | null>(null)
  const [pickedId, setPickedId] = useState<string | null>(null)
  const [repairOpen, setRepairOpen] = useState(false)
  const [fixedText, setFixedText] = useState<string | null>(null)
  const [placed, setPlaced] = useState<number[]>([])
  const [speaking, setSpeaking] = useState(false)
  const resolvedRef = useRef(false)
  const failRef = useRef(failSignal)
  const speakTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    resolvedRef.current = false
    setResult(null)
    setPickedId(null)
    setRepairOpen(false)
    setFixedText(null)
    setPlaced([])
    setSpeaking(false)
  }, [question.id])

  useEffect(() => {
    return () => {
      if (speakTimer.current) clearTimeout(speakTimer.current)
    }
  }, [])

  useEffect(() => {
    if (failSignal > failRef.current) resolve(false)
    failRef.current = failSignal
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [failSignal])

  function resolve(correct: boolean) {
    if (resolvedRef.current) return
    resolvedRef.current = true
    setResult(correct)
    onResult?.(correct)
  }

  function playAudio(text: string) {
    speak(text)
    setSpeaking(true)
    if (speakTimer.current) clearTimeout(speakTimer.current)
    speakTimer.current = setTimeout(() => setSpeaking(false), estimateSpeechMs(text))
  }

  const choiceOptions = useMemo(() => {
    if (question.kind === 'quick_match' || question.kind === 'dialogue_reply') {
      return seededShuffle(question.options, `options-${question.id}`)
    }
    return []
  }, [question])

  const fixOptions = useMemo(() => {
    if (question.kind !== 'fix_bug') return []
    return seededShuffle(question.fixOptions, `fix-${question.id}`)
  }, [question])

  const bankOrder = useMemo(() => {
    if (question.kind !== 'build') return []
    const identity = question.blocks.map((_, index) => index)
    const order = seededShuffle(identity, `bank-${question.id}`)
    if (order.length > 1 && order.every((value, index) => value === index)) {
      return [...order.slice(1), order[0]]
    }
    return order
  }, [question])

  function choiceState(optionId: string, answerId: string): ChoiceState {
    if (result === null) return 'idle'
    if (optionId === answerId) return 'correct'
    if (optionId === pickedId) return 'wrong'
    return 'dim'
  }

  function pickOption(optionId: string, answerId: string) {
    if (result !== null) return
    setPickedId(optionId)
    resolve(optionId === answerId)
  }

  function chooseFix(option: FixBugQuestion['fixOptions'][number]) {
    if (result !== null) return
    setRepairOpen(false)
    if (option.correct) {
      setFixedText(option.text)
      resolve(true)
    } else {
      setPickedId(option.id)
      resolve(false)
    }
  }

  function placeBlock(blockIndex: number) {
    if (question.kind !== 'build') return
    if (result !== null || placed.includes(blockIndex)) return
    const next = [...placed, blockIndex]
    setPlaced(next)
    if (next.length === question.blocks.length) {
      resolve(next.every((value, slotIndex) => value === slotIndex))
    }
  }

  function removePlaced(slotIndex: number) {
    if (result !== null) return
    setPlaced((current) => current.filter((_, index) => index !== slotIndex))
  }

  const blocks = result !== null ? correctedBlocks(question) : null
  const hasOptionChoices =
    question.kind === 'quick_match' || question.kind === 'dialogue_reply'

  return (
    <div className="space-y-3.5">
      {question.kind === 'quick_match' && (
        <>
          <p className="text-center font-display text-base font-semibold text-teal-50">
            {question.prompt}
          </p>
          {question.scene && (
            <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-3xl border border-white/25 border-b-[6px] border-b-slate-950/70 shadow-xl">
              <SceneArt scene={question.scene} className="aspect-[16/10]" />
            </div>
          )}
          <div className="flex justify-center">
            <GameButton variant="sky" size="md" onClick={() => playAudio(question.audioText)}>
              <Volume2 className="h-5 w-5" aria-hidden />
              Listen
              <SoundWave active={speaking} tone="sky" />
            </GameButton>
          </div>
        </>
      )}

      {question.kind === 'dialogue_reply' && (
        <>
          <p className="text-center text-sm font-semibold leading-relaxed text-teal-100/85">
            {question.prompt}
          </p>
          <div className="flex items-end gap-3">
            <MentorArt
              id={mentorId}
              className="h-20 w-20 shrink-0 drop-shadow-[0_8px_10px_rgba(0,0,0,0.45)]"
            />
            <div className="relative flex-1 rounded-2xl rounded-bl-md border border-white/25 bg-white/12 p-3.5 backdrop-blur">
              <span className="absolute -left-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-b-2 border-violet-800 bg-violet-500 text-white shadow-lg">
                <MessageCircle className="h-4 w-4" aria-hidden />
              </span>
              <p className="text-pretty font-display text-lg font-semibold leading-snug text-white">
                {question.mentorLine}
              </p>
              <div className="mt-2.5">
                <GameButton variant="violet" size="sm" onClick={() => playAudio(question.mentorLine)}>
                  <Volume2 className="h-4 w-4" aria-hidden />
                  Listen again
                  <SoundWave active={speaking} />
                </GameButton>
              </div>
            </div>
          </div>
        </>
      )}

      {question.kind === 'fix_bug' && (
        <>
          <div className="flex items-center justify-center gap-2 text-center font-display text-lg font-bold text-amber-200">
            <Bug className="h-5 w-5" aria-hidden />
            {question.prompt}
          </div>
          <p className="text-center text-sm text-teal-100/85">
            Listen, tap the glowing block, then choose the fix.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 rounded-3xl border border-white/12 bg-slate-950/35 px-3 py-4">
            {question.blocks.map((block) => {
              const style = ROLE_STYLES[block.role]
              const isBroken = block.id === question.brokenId
              if (!isBroken) {
                return (
                  <span
                    key={block.id}
                    className={cn(
                      'inline-flex items-center rounded-xl border-b-[5px] px-3.5 py-2.5 font-display text-lg font-bold shadow-[inset_0_2px_0_rgba(255,255,255,0.35)]',
                      style.block,
                    )}
                  >
                    {block.text}
                  </span>
                )
              }
              const display = fixedText ?? block.text
              const showBug = result === null
              return (
                <button
                  key={block.id}
                  type="button"
                  onClick={() => {
                    if (result === null) setRepairOpen((open) => !open)
                  }}
                  disabled={result !== null}
                  aria-expanded={repairOpen}
                  aria-label={
                    result === null
                      ? `Broken block: ${block.text}. Tap to repair it.`
                      : `Block: ${display}`
                  }
                  className={cn(
                    'relative inline-flex items-center gap-1.5 rounded-xl border-b-[5px] px-3.5 py-2.5 font-display text-lg font-bold shadow-[inset_0_2px_0_rgba(255,255,255,0.35)] transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-200/80',
                    style.block,
                    showBug && 'animate-bug-glow ring-4 ring-amber-300',
                    showBug && repairOpen && 'translate-y-[3px]',
                    fixedText && 'animate-repair-pop ring-2 ring-emerald-200',
                  )}
                >
                  {showBug && <Bug className="h-4 w-4" aria-hidden />}
                  <span>{display}</span>
                </button>
              )
            })}
          </div>
          <div className="flex justify-center">
            <GameButton variant="sky" size="md" onClick={() => playAudio(question.audioText)}>
              <Volume2 className="h-5 w-5" aria-hidden />
              Listen
              <SoundWave active={speaking} tone="sky" />
            </GameButton>
          </div>
          {repairOpen && result === null && (
            <div className="animate-pop rounded-2xl border border-amber-300/50 bg-amber-400/10 p-3">
              <p className="mb-2 text-center font-display text-xs font-bold uppercase tracking-[0.22em] text-amber-200">
                Choose the fix
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {fixOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => chooseFix(option)}
                    className="min-h-[44px] rounded-xl border-b-[5px] border-b-white/25 bg-white/15 px-4 py-2 font-display text-lg font-bold text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.3)] transition-all active:translate-y-[5px] active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
                  >
                    {option.text}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {question.kind === 'build' && (
        <BuildBody
          question={question}
          result={result}
          placed={placed}
          bankOrder={bankOrder}
          speaking={speaking}
          onListen={() => playAudio(question.audioText)}
          onPlace={placeBlock}
          onRemove={removePlaced}
        />
      )}

      {hasOptionChoices && (
        <div className="space-y-2.5">
          {choiceOptions.map((option) => (
            <ChoiceButton
              key={option.id}
              state={choiceState(option.id, question.answerId)}
              disabled={result !== null}
              onClick={() => pickOption(option.id, question.answerId)}
            >
              {option.text}
            </ChoiceButton>
          ))}
        </div>
      )}

      {result !== null && (
        <div
          role="status"
          aria-live="polite"
          className={cn(
            'animate-pop space-y-2.5 rounded-2xl border p-3.5 text-center',
            result
              ? 'border-emerald-300/50 bg-emerald-500/15'
              : 'border-rose-300/45 bg-rose-500/15',
          )}
        >
          <p className="flex items-center justify-center gap-2 font-display text-lg font-bold text-white">
            {result ? (
              <CheckCircle2 className="h-6 w-6 text-emerald-300" aria-hidden />
            ) : (
              <XCircle className="h-6 w-6 text-rose-300" aria-hidden />
            )}
            {result ? SUCCESS_TEXT[question.kind] : 'Not quite yet!'}
          </p>
          {!result && !blocks && (
            <p className="text-sm text-teal-50/80">The answer is:</p>
          )}
          {blocks ? (
            <div className="flex flex-wrap justify-center gap-1.5">
              {blocks.map((block, index) => (
                <span
                  key={`${block.text}-${index}`}
                  className={cn(
                    'inline-flex items-center rounded-lg border-b-[4px] px-2.5 py-1.5 font-display text-base font-bold',
                    ROLE_STYLES[block.role].block,
                  )}
                >
                  {block.text}
                </span>
              ))}
            </div>
          ) : (
            <p className="font-display text-lg font-semibold text-white">
              {answerSentence(question)}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <GameButton
              variant="slate"
              size="sm"
              onClick={() => playAudio(spokenTarget(question))}
            >
              <Volume2 className="h-4 w-4" aria-hidden />
              Hear it
              <SoundWave active={speaking} />
            </GameButton>
            {onNext && (
              <GameButton
                variant={result ? 'emerald' : 'amber'}
                size="sm"
                onClick={() => onNext(result)}
              >
                {nextLabel ?? 'Continue'}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </GameButton>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function BuildBody({
  question,
  result,
  placed,
  bankOrder,
  speaking,
  onListen,
  onPlace,
  onRemove,
}: {
  question: BuildQuestion
  result: boolean | null
  placed: number[]
  bankOrder: number[]
  speaking: boolean
  onListen: () => void
  onPlace: (blockIndex: number) => void
  onRemove: (slotIndex: number) => void
}) {
  const bank = bankOrder.filter((blockIndex) => !placed.includes(blockIndex))

  return (
    <>
      <p className="text-center font-display text-base font-semibold text-teal-50">
        {question.prompt}
      </p>
      <div className="overflow-hidden rounded-3xl border border-white/25 border-b-[6px] border-b-slate-950/70 shadow-xl">
        <SceneArt scene={question.scene} className="aspect-[16/10]" />
      </div>
      <div className="flex justify-center">
        <GameButton variant="sky" size="lg" onClick={onListen}>
          <Volume2 className="h-5 w-5" aria-hidden />
          Listen
          <SoundWave active={speaking} tone="sky" />
        </GameButton>
      </div>

      <div className="rounded-3xl border border-white/15 bg-slate-950/35 p-3">
        <p className="mb-2 text-center font-display text-[11px] font-bold uppercase tracking-[0.22em] text-teal-200/80">
          Build the sentence
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {question.blocks.map((slot, slotIndex) => {
            const style = ROLE_STYLES[slot.role]
            const blockIndex = placed[slotIndex]
            if (blockIndex === undefined) {
              return (
                <div
                  key={slotIndex}
                  aria-label={`Empty slot for ${style.label}`}
                  className={cn(
                    'flex h-12 min-w-[4.75rem] items-center justify-center rounded-xl border-2 border-dashed px-3 font-display text-base font-bold shadow-[inset_0_0_16px_rgba(255,255,255,0.08)]',
                    style.slot,
                  )}
                >
                  ?
                </div>
              )
            }
            const block = question.blocks[blockIndex]
            return (
              <button
                key={slotIndex}
                type="button"
                onClick={() => onRemove(slotIndex)}
                disabled={result !== null}
                aria-label={`Slot ${slotIndex + 1}: ${block.text}. Tap to remove.`}
                className={cn(
                  'inline-flex h-12 animate-pop items-center rounded-xl border-b-[5px] px-3.5 font-display text-lg font-bold shadow-[inset_0_2px_0_rgba(255,255,255,0.35)] transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60 enabled:active:translate-y-[5px] enabled:active:border-b-0',
                  ROLE_STYLES[block.role].block,
                )}
              >
                {block.text}
              </button>
            )
          })}
        </div>
      </div>

      {result === null && (
        <div className="flex flex-wrap items-center justify-center gap-2" aria-label="Word blocks">
          {bank.map((blockIndex) => {
            const block = question.blocks[blockIndex]
            return (
              <button
                key={blockIndex}
                type="button"
                onClick={() => onPlace(blockIndex)}
                className={cn(
                  'inline-flex min-h-[48px] items-center rounded-xl border-b-[5px] px-4 font-display text-lg font-bold shadow-[inset_0_2px_0_rgba(255,255,255,0.35)] transition-all active:translate-y-[5px] active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60',
                  ROLE_STYLES[block.role].block,
                )}
              >
                {block.text}
              </button>
            )
          })}
        </div>
      )}
    </>
  )
}
