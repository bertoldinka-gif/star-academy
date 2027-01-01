'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  LEVEL_CONFIGS,
  LEVEL_ORDER,
  type CEFR,
  type CommanderId,
  type StageId,
} from '@/data/modules'
import { primeVoices, stopSpeaking } from '@/lib/audio'
import { getModulesForLevel, nextLevel } from '@/lib/game'
import {
  EMPTY_PROGRESS,
  loadProgress,
  saveProgress,
  type GameProgress,
} from '@/lib/progress'
import { MentorArt } from './AvatarArt'
import { ComicIntro } from './ComicIntro'
import { CosmicBackdrop } from './CosmicBackdrop'
import { GrammarMap } from './GrammarMap'
import { LevelUpModal } from './LevelUpModal'
import { MistakeBackpack } from './MistakeBackpack'
import { ModulePlayer } from './ModulePlayer'
import { Onboarding } from './Onboarding'
import { Sheet } from './Sheet'
import { WorldMap } from './WorldMap'

type Phase = 'setup' | 'comic' | 'map' | 'play'

interface PlaySession {
  level: CEFR
  moduleId: string
  stage: StageId
}

export default function StarAcademy() {
  const [progress, setProgress] = useState<GameProgress | null>(null)
  const [phase, setPhase] = useState<Phase>('setup')
  const [viewLevel, setViewLevel] = useState<CEFR>('Pre-A1')
  const [session, setSession] = useState<PlaySession | null>(null)
  const [grammarOpen, setGrammarOpen] = useState(false)
  const [backpackOpen, setBackpackOpen] = useState(false)
  const [celebration, setCelebration] = useState<{ newLevel: CEFR | null } | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    primeVoices()
    const loaded = loadProgress()
    setProgress(loaded)
    if (loaded.avatar && loaded.nickname) {
      setViewLevel(loaded.currentLevel)
      setPhase('map')
    } else {
      setPhase('setup')
    }
    return () => stopSpeaking()
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2200)
    return () => clearTimeout(timer)
  }, [toast])

  const updateProgress = useCallback(
    (updater: (current: GameProgress) => GameProgress) => {
      setProgress((current) => {
        if (!current) return current
        const next = updater(current)
        if (next === current) return current
        saveProgress(next)
        return next
      })
    },
    [],
  )

  const addMistake = useCallback(
    (id: string) => {
      updateProgress((current) =>
        current.mistakeIds.includes(id)
          ? current
          : { ...current, mistakeIds: [...current.mistakeIds, id] },
      )
    },
    [updateProgress],
  )

  const resolveMistake = useCallback(
    (id: string) => {
      updateProgress((current) =>
        current.mistakeIds.includes(id)
          ? { ...current, mistakeIds: current.mistakeIds.filter((item) => item !== id) }
          : current,
      )
    },
    [updateProgress],
  )

  function handleStart(avatar: CommanderId, nickname: string) {
    const next: GameProgress = {
      ...EMPTY_PROGRESS,
      avatar,
      nickname,
      currentLevel: 'Pre-A1',
      unlockedLevels: ['Pre-A1'],
    }
    saveProgress(next)
    setProgress(next)
    setViewLevel('Pre-A1')
    setPhase('comic')
    window.scrollTo({ top: 0 })
  }

  function handleChangeLevel(level: CEFR) {
    if (!progress) return
    if (!progress.unlockedLevels.includes(level)) {
      setToast(`Locked! Pass the ${LEVEL_ORDER[LEVEL_ORDER.indexOf(level) - 1]} exam to unlock ${level}.`)
      return
    }
    setViewLevel(level)
  }

  function handleStartStage(level: CEFR, moduleId: string, stage: StageId) {
    setViewLevel(level)
    setSession({ level, moduleId, stage })
    setPhase('play')
    window.scrollTo({ top: 0 })
  }

  function handleStageComplete(nodeId: string) {
    updateProgress((current) =>
      current.completedNodes.includes(nodeId)
        ? current
        : { ...current, completedNodes: [...current.completedNodes, nodeId] },
    )
  }

  function handleExamPass(level: CEFR, moduleId: string) {
    const examNodeId = `${moduleId}:exam`
    const next = nextLevel(level)
    updateProgress((current) => {
      const completedNodes = Array.from(new Set([...current.completedNodes, examNodeId]))
      if (!next) return { ...current, completedNodes }
      return {
        ...current,
        completedNodes,
        currentLevel: next,
        unlockedLevels: LEVEL_ORDER.filter(
          (item) => item === 'Pre-A1' || current.unlockedLevels.includes(item) || item === next,
        ),
      }
    })
    setSession(null)
    setPhase('map')
    if (next) setViewLevel(next)
    setCelebration({ newLevel: next })
  }

  function exitToMap() {
    if (session) setViewLevel(session.level)
    setSession(null)
    setPhase('map')
    window.scrollTo({ top: 0 })
  }

  if (!progress) {
    return (
      <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-gradient-to-b from-emerald-950 via-teal-900 to-indigo-950">
        <CosmicBackdrop />
        <div className="relative z-10 flex flex-col items-center gap-3 text-center">
          <MentorArt id="robot-pip" decorative className="h-24 w-24 animate-float" />
          <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-emerald-300">
            Waking up Pip
          </p>
        </div>
      </div>
    )
  }

  const sessionModule = session
    ? getModulesForLevel(session.level).find((module) => module.id === session.moduleId) ?? null
    : null
  const reward = celebration?.newLevel ? LEVEL_CONFIGS[celebration.newLevel].reward : undefined

  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-gradient-to-b from-emerald-950 via-teal-900 to-indigo-950 text-white">
      <CosmicBackdrop />
      <main className="relative z-10 mx-auto w-full max-w-[440px] px-4 pb-12 pt-4">
        {phase === 'setup' && <Onboarding onStart={handleStart} />}

        {phase === 'comic' && (
          <ComicIntro nickname={progress.nickname} onFinish={() => setPhase('map')} />
        )}

        {phase === 'map' && (
          <WorldMap
            progress={progress}
            viewLevel={viewLevel}
            onChangeLevel={handleChangeLevel}
            onStartStage={handleStartStage}
            onOpenGrammar={() => setGrammarOpen(true)}
            onOpenBackpack={() => setBackpackOpen(true)}
            onToast={setToast}
          />
        )}

        {phase === 'play' && session && sessionModule && (
          <ModulePlayer
            module={sessionModule}
            level={session.level}
            startStage={session.stage}
            commander={{ avatar: progress.avatar ?? 'astronaut', nickname: progress.nickname }}
            onExit={exitToMap}
            onStageComplete={handleStageComplete}
            onExamPass={() => handleExamPass(session.level, session.moduleId)}
            onMistake={addMistake}
            onResolve={resolveMistake}
          />
        )}
      </main>

      <Sheet
        open={grammarOpen}
        onClose={() => setGrammarOpen(false)}
        title="Grammar Map"
        eyebrow={`${viewLevel} sentence formulas`}
      >
        <GrammarMap level={viewLevel} />
      </Sheet>

      <Sheet
        open={backpackOpen}
        onClose={() => setBackpackOpen(false)}
        title="Mistake Backpack"
        eyebrow={`${progress.mistakeIds.length} to repair`}
      >
        <MistakeBackpack mistakeIds={progress.mistakeIds} onResolve={resolveMistake} />
      </Sheet>

      {celebration && (
        <LevelUpModal
          newLevel={celebration.newLevel}
          reward={reward}
          onClose={() => setCelebration(null)}
        />
      )}

      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-24 z-40 flex justify-center px-4"
      >
        {toast && (
          <p className="animate-pop rounded-2xl border border-white/25 bg-slate-950/90 px-4 py-2.5 text-center font-display text-sm font-bold text-white shadow-xl backdrop-blur">
            {toast}
          </p>
        )}
      </div>
    </div>
  )
}
