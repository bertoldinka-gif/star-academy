import {
  LEVEL_ORDER,
  MODULES,
  STAGE_LABELS,
  type CEFR,
  type ModuleData,
  type Question,
  type StageId,
} from '@/data/modules'

export function shuffle<T>(input: readonly T[]): T[] {
  const items = [...input]
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

function hashString(value: string) {
  let hash = 2166136261
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

export function seededShuffle<T>(input: readonly T[], seed: string): T[] {
  let state = hashString(seed) || 1
  const next = () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const items = [...input]
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1))
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

export interface StageNode {
  id: string
  moduleId: string
  moduleTitle: string
  stage: Exclude<StageId, 'exam'>
  title: string
}

export function stageNodeId(moduleId: string, stage: StageId) {
  return `${moduleId}:${stage}`
}

export function getModulesForLevel(level: CEFR): ModuleData[] {
  return MODULES.filter((module) => module.level === level).sort((a, b) => a.chapter - b.chapter)
}

const MODULE_STAGES: Exclude<StageId, 'exam'>[] = ['lesson', 'walkie', 'duel']

export function getStagesForLevel(level: CEFR): StageNode[] {
  return getModulesForLevel(level).flatMap((module) =>
    MODULE_STAGES.map((stage) => ({
      id: stageNodeId(module.id, stage),
      moduleId: module.id,
      moduleTitle: module.title,
      stage,
      title: STAGE_LABELS[stage],
    })),
  )
}

export function getExamModule(level: CEFR): ModuleData | null {
  const modules = getModulesForLevel(level)
  return modules.length > 0 ? modules[modules.length - 1] : null
}

export function nextLevel(level: CEFR): CEFR | null {
  const index = LEVEL_ORDER.indexOf(level)
  return index >= 0 && index < LEVEL_ORDER.length - 1 ? LEVEL_ORDER[index + 1] : null
}

export function previousLevel(level: CEFR): CEFR | null {
  const index = LEVEL_ORDER.indexOf(level)
  return index > 0 ? LEVEL_ORDER[index - 1] : null
}

export function findQuestion(id: string): { question: Question; module: ModuleData } | null {
  for (const module of MODULES) {
    const pools: Question[][] = [module.builder, module.sprint, module.duel, module.exam.questions]
    for (const pool of pools) {
      const question = pool.find((item) => item.id === id)
      if (question) return { question, module }
    }
  }
  return null
}

export const KIND_LABELS: Record<Question['kind'], string> = {
  quick_match: 'Quick Match',
  fix_bug: "Fix the Bug",
  dialogue_reply: 'Dialogue Reply',
  build: 'Block Builder',
}

export function buildTrailPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return ''
  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 1; i < points.length; i += 1) {
    const from = points[i - 1]
    const to = points[i]
    const delta = to.y - from.y
    d += ` C ${from.x} ${from.y + delta * 0.5}, ${to.x} ${to.y - delta * 0.5}, ${to.x} ${to.y}`
  }
  return d
}
