'use client'

import { useState } from 'react'
import {
  Backpack,
  BatteryCharging,
  BookOpenText,
  CheckCircle2,
  Crown,
  Lock,
  Map,
  Radio,
  RotateCcw,
  Star,
  Swords,
  Volume2,
} from 'lucide-react'
import {
  LEVEL_CONFIGS,
  LEVEL_ORDER,
  MENTORS,
  type CEFR,
  type MentorId,
  type StageId,
} from '@/data/modules'
import { speak } from '@/lib/audio'
import {
  buildTrailPath,
  getExamModule,
  getStagesForLevel,
  type StageNode,
} from '@/lib/game'
import type { GameProgress } from '@/lib/progress'
import { cn } from '@/lib/utils'
import { CommanderArt, MentorArt } from './AvatarArt'

const NODE_X = [24, 76, 25, 75]
const STAGE_GAP = 118
const TRAIL_TOP = 96

const STAGE_ICONS = {
  lesson: BookOpenText,
  walkie: Radio,
  duel: Swords,
} as const

type NodeStatus = 'done' | 'active' | 'locked'

const MEDALLION_STATE: Record<NodeStatus, string> = {
  done: 'border-b-teal-900 bg-gradient-to-b from-emerald-300 via-emerald-400 to-teal-600',
  active: 'border-b-blue-900 bg-gradient-to-b from-sky-300 via-sky-400 to-blue-600',
  locked: 'border-b-slate-950 bg-gradient-to-b from-slate-600 to-slate-800',
}

const CRYSTALS = [
  { left: '6%', top: '24%', tone: 'violet', size: 34 },
  { left: '85%', top: '38%', tone: 'emerald', size: 30 },
  { left: '7%', top: '66%', tone: 'emerald', size: 28 },
  { left: '83%', top: '80%', tone: 'amber', size: 34 },
  { left: '70%', top: '9%', tone: 'violet', size: 24 },
] as const

function Crystal({
  tone,
  size,
  left,
  top,
}: {
  tone: 'emerald' | 'violet' | 'amber'
  size: number
  left: string
  top: string
}) {
  const palette = {
    emerald: { light: '#6ee7b7', mid: '#10b981', dark: '#065f46' },
    violet: { light: '#c4b5fd', mid: '#8b5cf6', dark: '#4c1d95' },
    amber: { light: '#fde68a', mid: '#fbbf24', dark: '#b45309' },
  }[tone]

  return (
    <svg
      viewBox="0 0 40 44"
      width={size}
      height={size * 1.1}
      className="pointer-events-none absolute opacity-80 drop-shadow-[0_6px_8px_rgba(0,0,0,0.45)]"
      style={{ left, top }}
      aria-hidden
    >
      <path d="M4 42 L11 20 L17 12 L22 22 L20 42 Z" fill={palette.mid} />
      <path d="M17 12 L22 22 L20 42 L14 42 Z" fill={palette.dark} />
      <path d="M9 24 L13 19 L14 30 Z" fill={palette.light} opacity="0.85" />
      <path d="M23 42 L28 26 L34 18 L37 30 L33 42 Z" fill={palette.mid} />
      <path d="M34 18 L37 30 L33 42 L31 42 Z" fill={palette.dark} />
      <path d="M30 27 L32 24 L33 33 Z" fill={palette.light} opacity="0.8" />
    </svg>
  )
}

function BatteryMeter({ percent }: { percent: number }) {
  return (
    <div
      className="flex w-[128px] shrink-0 flex-col justify-center gap-1.5 rounded-3xl border border-white/20 bg-white/10 px-3 py-2 backdrop-blur-md"
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      aria-label="Pip's battery charge"
    >
      <div className="flex items-center justify-between gap-1">
        <BatteryCharging className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden />
        <span className="font-display text-[9px] font-bold uppercase tracking-[0.14em] text-teal-200">
          Charging
        </span>
        <span className="font-display text-base font-bold leading-none text-white">{percent}%</span>
      </div>
      <div className="flex items-center" aria-hidden>
        <div className="relative h-5 flex-1 overflow-hidden rounded-md border-2 border-emerald-200/70 bg-slate-950/60">
          <div
            className="relative h-full rounded-sm bg-gradient-to-r from-emerald-500 via-emerald-300 to-lime-300 transition-[width] duration-700 ease-out"
            style={{ width: `${percent}%` }}
          >
            <span className="charge-shimmer absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
          </div>
        </div>
        <span className="ml-0.5 h-3 w-1.5 rounded-r-sm bg-emerald-200/70" />
      </div>
    </div>
  )
}

function MentorCard({ mentorId }: { mentorId: MentorId }) {
  const mentor = MENTORS[mentorId]
  const [bounceKey, setBounceKey] = useState(0)

  function greet() {
    speak("Let's go, Commander!")
    setBounceKey((value) => value + 1)
  }

  return (
    <button
      type="button"
      onClick={greet}
      aria-label={`${mentor.name}, ${mentor.role}. Tap to say hello.`}
      className="flex w-full items-center gap-3 rounded-3xl border border-white/20 border-b-[5px] border-b-teal-950/80 bg-gradient-to-r from-emerald-500/25 via-teal-500/15 to-transparent p-3 text-left backdrop-blur-md transition-all active:translate-y-[4px] active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
    >
      <div key={bounceKey} className="relative h-16 w-16 shrink-0">
        <div className="absolute inset-0 rounded-full bg-emerald-400/25 blur-lg" aria-hidden />
        <MentorArt
          id={mentorId}
          decorative
          className={cn(
            'relative h-16 w-16 drop-shadow-[0_8px_10px_rgba(0,0,0,0.45)]',
            bounceKey > 0 && 'animate-mentor-bounce',
          )}
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-display text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-300">
          Your mentor
        </p>
        <p className="font-display text-lg font-bold leading-tight text-white">{mentor.name}</p>
        <p className="truncate text-xs text-teal-100/80">{mentor.role}</p>
      </div>
      <span className="flex shrink-0 items-center gap-1 rounded-full bg-white/10 px-2.5 py-1.5 font-display text-[10px] font-bold uppercase tracking-wider text-teal-100">
        <Volume2 className="h-3.5 w-3.5" aria-hidden />
        Tap
      </span>
    </button>
  )
}

export function WorldMap({
  progress,
  viewLevel,
  onChangeLevel,
  onStartStage,
  onOpenGrammar,
  onOpenBackpack,
  onToast,
}: {
  progress: GameProgress
  viewLevel: CEFR
  onChangeLevel: (level: CEFR) => void
  onStartStage: (level: CEFR, moduleId: string, stage: StageId) => void
  onOpenGrammar: () => void
  onOpenBackpack: () => void
  onToast: (message: string) => void
}) {
  const level = LEVEL_CONFIGS[viewLevel]
  const stages = getStagesForLevel(viewLevel)
  const examModule = getExamModule(viewLevel)
  const completedSet = new Set(progress.completedNodes)
  const avatar = progress.avatar ?? 'astronaut'
  const battery = Math.min(100, 10 + progress.completedNodes.length * 16)

  const activeIndex = stages.findIndex((stage) => !completedSet.has(stage.id))
  const allStagesDone = stages.length > 0 && activeIndex === -1
  const examPassed = examModule ? completedSet.has(`${examModule.id}:exam`) : false

  const positions = stages.map((_, index) => ({
    x: NODE_X[index % NODE_X.length],
    y: TRAIL_TOP + index * STAGE_GAP,
  }))
  const trailHeight = (positions.length > 0 ? positions[positions.length - 1].y : TRAIL_TOP) + 104
  const trailPath = buildTrailPath([...positions, { x: 50, y: trailHeight }])

  function statusFor(node: StageNode, index: number): NodeStatus {
    if (completedSet.has(node.id)) return 'done'
    if (index === activeIndex) return 'active'
    return 'locked'
  }

  function handleNode(node: StageNode, status: NodeStatus) {
    if (status === 'locked') {
      onToast('Finish the glowing stage first, Commander!')
      return
    }
    onStartStage(viewLevel, node.moduleId, node.stage)
  }

  function levelComplete(levelId: CEFR) {
    const exam = getExamModule(levelId)
    return exam ? completedSet.has(`${exam.id}:exam`) : false
  }

  return (
    <div className="space-y-3.5 pb-36">
      <div className="flex items-stretch gap-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-3xl border border-white/20 bg-white/10 p-2.5 backdrop-blur-md">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-emerald-300/50 bg-gradient-to-b from-emerald-400/40 to-teal-600/30 shadow-inner">
            <CommanderArt id={avatar} decorative className="h-14 w-14 translate-y-2" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-300">
              Commander
            </p>
            <p className="truncate font-display text-lg font-bold leading-tight text-white">
              {progress.nickname || 'Commander'}
            </p>
          </div>
        </div>
        <BatteryMeter percent={battery} />
      </div>

      <MentorCard key={level.mentor} mentorId={level.mentor} />

      <div
        className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1"
        role="tablist"
        aria-label="CEFR levels"
      >
        {LEVEL_ORDER.map((levelId) => {
          const unlocked = progress.unlockedLevels.includes(levelId)
          const active = levelId === viewLevel
          const complete = levelComplete(levelId)
          return (
            <button
              key={levelId}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeLevel(levelId)}
              className={cn(
                'flex shrink-0 items-center gap-1 rounded-full border-b-[4px] px-3 py-2 font-display text-[13px] font-bold transition-all active:translate-y-[3px] active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60',
                active
                  ? 'border-b-amber-700 border-t border-t-white/50 bg-gradient-to-b from-amber-300 to-amber-400 text-amber-950 shadow-lg'
                  : unlocked
                    ? 'border-b-emerald-800 bg-emerald-500/25 text-white hover:bg-emerald-500/35'
                    : 'border-b-slate-900 bg-slate-800/70 text-white/50',
              )}
            >
              {!unlocked && <Lock className="h-3 w-3" aria-hidden />}
              {levelId}
              {complete && (
                <CheckCircle2
                  className={cn('h-3.5 w-3.5', active ? 'text-emerald-900' : 'text-emerald-300')}
                  aria-hidden
                />
              )}
            </button>
          )
        })}
      </div>

      {stages.length === 0 || !examModule ? (
        <div className="space-y-3 rounded-3xl border border-white/20 bg-white/10 p-5 text-center backdrop-blur-md">
          <div className="relative mx-auto h-32 w-32">
            <div className="absolute inset-0 animate-glow-pulse rounded-full bg-emerald-400/20 blur-2xl" aria-hidden />
            <MentorArt id={level.mentor} className="relative mx-auto h-32 w-32 animate-float" />
          </div>
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.24em] text-emerald-300">
            Sector {viewLevel}
          </p>
          <h2 className="font-display text-2xl font-bold text-white">{level.title}</h2>
          <p className="text-sm leading-relaxed text-teal-100/85">{level.blurb}</p>
          <p className="rounded-2xl border border-dashed border-white/25 bg-slate-950/30 p-3 text-sm leading-relaxed text-teal-100/75">
            Missions for this sector are still being charted. {MENTORS[level.mentor].name} is waiting for
            you — replay earlier sectors to keep charging Pip&apos;s battery.
          </p>
        </div>
      ) : (
        <>
          <section aria-label={`${level.title} adventure trail`}>
            <div className="mb-1 flex items-center justify-between px-1">
              <div>
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.24em] text-emerald-300">
                  Sector {viewLevel}
                </p>
                <h1 className="font-display text-[26px] font-bold leading-tight tracking-tight text-white drop-shadow-[0_2px_0_rgba(6,78,59,0.9)]">
                  {level.title}
                </h1>
              </div>
            </div>

            <div className="relative" style={{ height: trailHeight }}>
              <svg
                viewBox={`0 0 100 ${trailHeight}`}
                preserveAspectRatio="none"
                className="absolute inset-x-0 top-0 w-full"
                style={{ height: trailHeight }}
                aria-hidden
              >
                <defs>
                  <linearGradient id="trail-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5eead4" />
                    <stop offset="100%" stopColor="#818cf8" />
                  </linearGradient>
                </defs>
                <path
                  d={trailPath}
                  fill="none"
                  stroke="#0b3b36"
                  strokeWidth={16}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  opacity={0.55}
                />
                <path
                  d={trailPath}
                  fill="none"
                  stroke="url(#trail-grad)"
                  strokeWidth={7}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  opacity={0.4}
                />
                <path
                  d={trailPath}
                  fill="none"
                  stroke="#a7f3d0"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  strokeDasharray="0.1 11"
                  vectorEffect="non-scaling-stroke"
                  className="trail-dash"
                  opacity={0.95}
                />
              </svg>

              {CRYSTALS.map((crystal, index) => (
                <Crystal key={index} {...crystal} />
              ))}

              <span className="pointer-events-none absolute left-[58%] top-[16%] h-1.5 w-1.5 rounded-full bg-emerald-200 shadow-[0_0_10px_3px_rgba(110,231,183,0.6)]" aria-hidden />
              <span className="pointer-events-none absolute left-[34%] top-[44%] h-1 w-1 rounded-full bg-sky-200 shadow-[0_0_8px_2px_rgba(125,211,252,0.6)]" aria-hidden />
              <span className="pointer-events-none absolute left-[62%] top-[62%] h-1.5 w-1.5 rounded-full bg-amber-200 shadow-[0_0_10px_3px_rgba(253,230,138,0.6)]" aria-hidden />

              {stages.map((node, index) => {
                const position = positions[index]
                const status = statusFor(node, index)
                const Icon = STAGE_ICONS[node.stage]
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => handleNode(node, status)}
                    aria-label={`${node.title} in ${node.moduleTitle}: ${
                      status === 'done' ? 'completed' : status === 'active' ? 'start here' : 'locked'
                    }`}
                    className="group absolute flex -translate-x-1/2 flex-col items-center focus-visible:outline-none"
                    style={{ left: `${position.x}%`, top: position.y - 34 }}
                  >
                    <span className="relative flex flex-col items-center">
                      {status === 'active' && (
                        <span className="pointer-events-none absolute -top-11 left-1/2 z-10 -translate-x-1/2 animate-start-bob">
                          <span className="relative block whitespace-nowrap rounded-xl border-b-[4px] border-amber-700 border-t border-t-white/60 bg-gradient-to-b from-amber-300 to-amber-400 px-3 py-1 font-display text-sm font-extrabold tracking-wider text-amber-950 shadow-lg">
                            START
                            <span className="absolute -bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 rounded-[2px] bg-amber-400" aria-hidden />
                          </span>
                        </span>
                      )}

                      <span
                        className={cn(
                          'relative flex h-[68px] w-[68px] items-center justify-center rounded-full border-t-2 border-t-white/50 border-b-[6px] shadow-[0_14px_20px_-8px_rgba(0,0,0,0.8)] transition-transform duration-100 group-active:translate-y-[4px] group-focus-visible:ring-4 group-focus-visible:ring-white/70',
                          MEDALLION_STATE[status],
                          status === 'active' && 'animate-pulse-node scale-105',
                          status === 'done' && 'group-hover:-translate-y-0.5',
                        )}
                      >
                        <span className="pointer-events-none absolute left-3 top-2 h-4 w-7 -rotate-12 rounded-full bg-white/35 blur-[1px]" aria-hidden />
                        <Icon
                          className={cn(
                            'h-8 w-8 drop-shadow-[0_2px_0_rgba(0,0,0,0.25)]',
                            status === 'locked' ? 'text-white/50' : 'text-white',
                          )}
                          strokeWidth={2.4}
                          aria-hidden
                        />
                        {status === 'locked' && (
                          <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-slate-950 bg-slate-700 text-white shadow">
                            <Lock className="h-3.5 w-3.5" aria-hidden />
                          </span>
                        )}
                        {status === 'done' && (
                          <span className="absolute -right-1.5 -top-1.5 flex h-7 w-7 animate-pop items-center justify-center rounded-full border-2 border-amber-700 bg-gradient-to-b from-amber-200 to-amber-400 shadow-lg">
                            <Star className="h-4 w-4 fill-amber-700 text-amber-700" aria-hidden />
                          </span>
                        )}
                      </span>

                      <span
                        className={cn(
                          'mt-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-bold',
                          status === 'locked'
                            ? 'bg-slate-950/45 text-white/50'
                            : 'bg-slate-950/60 text-white',
                        )}
                      >
                        {node.title}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          <section
            aria-label="Final level exam"
            className={cn(
              'relative mt-4 rounded-[1.9rem] border p-5 pt-10 text-center transition',
              allStagesDone
                ? 'border-amber-200/70 border-b-[8px] border-b-amber-800 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 text-amber-950 shadow-[0_20px_40px_-14px_rgba(251,191,36,0.55)]'
                : 'border-white/15 border-b-[8px] border-b-slate-950 bg-slate-800/70 text-white',
            )}
          >
            <div
              className={cn(
                'absolute -top-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border-b-[5px] shadow-lg',
                allStagesDone
                  ? 'border-t border-t-white/60 border-b-amber-700 bg-gradient-to-b from-amber-200 to-amber-400'
                  : 'border-b-slate-950 bg-gradient-to-b from-slate-600 to-slate-800',
              )}
              aria-hidden
            >
              {allStagesDone ? (
                <Crown className="h-7 w-7 text-amber-900" />
              ) : (
                <Lock className="h-6 w-6 text-white/60" />
              )}
            </div>

            <p className="font-display text-[11px] font-bold uppercase tracking-[0.28em] opacity-80">
              {examPassed ? 'Exam cleared' : 'Final Level Exam'}
            </p>
            <h2 className="mt-0.5 text-balance font-display text-2xl font-extrabold tracking-tight">
              {level.title} Boss
            </h2>
            <p
              className={cn(
                'mt-1 text-sm font-semibold',
                allStagesDone ? 'text-amber-900/90' : 'text-white/65',
              )}
            >
              {examModule.exam.questions.length} questions · {examModule.exam.hearts} hearts ·{' '}
              {examModule.exam.passCount} to pass
            </p>

            {examPassed && (
              <div className="mt-2.5 flex items-center justify-center gap-1.5" role="img" aria-label="Exam passed with three stars">
                {[0, 1, 2].map((star) => (
                  <Star key={star} className="h-6 w-6 fill-amber-950 text-amber-950" aria-hidden />
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                if (!allStagesDone) {
                  onToast('Clear every stage to unlock the Final Exam!')
                  return
                }
                onStartStage(viewLevel, examModule.id, 'exam')
              }}
              className={cn(
                'mt-3.5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-b-[5px] px-5 font-display text-lg font-bold transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70',
                allStagesDone
                  ? 'border-b-amber-900 border-t border-t-white/30 bg-amber-950 text-amber-50 shadow-[inset_0_2px_0_rgba(255,255,255,0.2)] hover:bg-amber-900 active:translate-y-[5px] active:border-b-0'
                  : 'border-b-slate-950 bg-slate-900/70 text-white/65 active:translate-y-[4px]',
              )}
            >
              {allStagesDone ? (
                examPassed ? (
                  <>
                    <RotateCcw className="h-5 w-5" aria-hidden />
                    Play Again
                  </>
                ) : (
                  <>
                    <Swords className="h-5 w-5" aria-hidden />
                    Start Exam
                  </>
                )
              ) : (
                <>
                  <Lock className="h-5 w-5" aria-hidden />
                  Clear all stages first
                </>
              )}
            </button>
          </section>
        </>
      )}

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-[max(0.9rem,env(safe-area-inset-bottom))]">
        <div className="pointer-events-auto flex w-full max-w-[408px] gap-2 rounded-3xl border border-white/20 bg-slate-950/75 p-2.5 shadow-2xl backdrop-blur-xl">
          <button
            type="button"
            onClick={onOpenGrammar}
            className="relative flex h-12 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-2xl border-b-[5px] border-t border-t-white/35 border-b-violet-800 bg-violet-500 px-2 font-display text-[13px] font-bold tracking-wide text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_18px_-10px_rgba(0,0,0,0.7)] transition-all duration-75 hover:bg-violet-400 active:translate-y-[5px] active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
          >
            <Map className="h-4 w-4 shrink-0" aria-hidden />
            <span className="min-w-0 truncate">Grammar Map</span>
          </button>
          <button
            type="button"
            onClick={onOpenBackpack}
            aria-label={`Mistake Backpack, ${progress.mistakeIds.length} ${
              progress.mistakeIds.length === 1 ? 'item' : 'items'
            }`}
            className="relative flex h-12 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-2xl border-b-[5px] border-t border-t-white/35 border-b-amber-700 bg-amber-400 px-2 font-display text-[13px] font-bold tracking-wide text-amber-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_18px_-10px_rgba(0,0,0,0.7)] transition-all duration-75 hover:bg-amber-300 active:translate-y-[5px] active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
          >
            <Backpack className="h-4 w-4 shrink-0" aria-hidden />
            <span className="min-w-0 truncate">Mistake Backpack</span>
            <span className="absolute -right-1 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-slate-950 bg-amber-950 px-1.5 font-display text-[11px] font-bold leading-none text-amber-200 shadow-lg">
              {progress.mistakeIds.length}
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
