import { COMMANDERS, LEVEL_ORDER, type CEFR, type CommanderId } from '@/data/modules'

export const STORAGE_KEY = 'star_academy_v0'

export interface GameProgress {
  avatar: CommanderId | null
  nickname: string
  currentLevel: CEFR
  unlockedLevels: CEFR[]
  completedNodes: string[]
  mistakeIds: string[]
}

export const EMPTY_PROGRESS: GameProgress = {
  avatar: null,
  nickname: '',
  currentLevel: 'Pre-A1',
  unlockedLevels: ['Pre-A1'],
  completedNodes: [],
  mistakeIds: [],
}

const AVATAR_IDS = new Set<string>(COMMANDERS.map((commander) => commander.id))

function isLevel(value: unknown): value is CEFR {
  return typeof value === 'string' && (LEVEL_ORDER as string[]).includes(value)
}

export function loadProgress(): GameProgress {
  if (typeof window === 'undefined') return EMPTY_PROGRESS
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY_PROGRESS
    const parsed = JSON.parse(raw) as Partial<GameProgress>

    const currentLevel: CEFR = isLevel(parsed.currentLevel) ? parsed.currentLevel : 'Pre-A1'
    const unlocked = new Set<CEFR>(['Pre-A1'])
    if (Array.isArray(parsed.unlockedLevels)) {
      for (const level of parsed.unlockedLevels) {
        if (isLevel(level)) unlocked.add(level)
      }
    }
    unlocked.add(currentLevel)

    return {
      avatar:
        typeof parsed.avatar === 'string' && AVATAR_IDS.has(parsed.avatar)
          ? (parsed.avatar as CommanderId)
          : null,
      nickname: typeof parsed.nickname === 'string' ? parsed.nickname.slice(0, 16) : '',
      currentLevel,
      unlockedLevels: LEVEL_ORDER.filter((level) => unlocked.has(level)),
      completedNodes: Array.isArray(parsed.completedNodes)
        ? parsed.completedNodes.filter((node): node is string => typeof node === 'string')
        : [],
      mistakeIds: Array.isArray(parsed.mistakeIds)
        ? parsed.mistakeIds.filter((id): id is string => typeof id === 'string')
        : [],
    }
  } catch {
    return EMPTY_PROGRESS
  }
}

export function saveProgress(progress: GameProgress) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // Storage can be unavailable in private mode; the session still works in memory.
  }
}
