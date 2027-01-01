import type { BlockRole } from '@/data/modules'

export interface RoleStyle {
  label: string
  block: string
  slot: string
  dot: string
}

export const ROLE_ORDER: BlockRole[] = ['subject', 'modal', 'action', 'object']

export const ROLE_STYLES: Record<BlockRole, RoleStyle> = {
  subject: {
    label: 'Subject',
    block: 'bg-blue-500 border-b-blue-700 text-white',
    slot: 'border-blue-400/70 bg-blue-400/10 text-blue-100',
    dot: 'bg-blue-500',
  },
  modal: {
    label: 'Modal',
    block: 'bg-purple-500 border-b-purple-700 text-white',
    slot: 'border-purple-400/70 bg-purple-400/10 text-purple-100',
    dot: 'bg-purple-500',
  },
  action: {
    label: 'Action',
    block: 'bg-red-500 border-b-red-700 text-white',
    slot: 'border-red-400/70 bg-red-400/10 text-red-100',
    dot: 'bg-red-500',
  },
  object: {
    label: 'Object',
    block: 'bg-emerald-500 border-b-emerald-700 text-white',
    slot: 'border-emerald-400/70 bg-emerald-400/10 text-emerald-100',
    dot: 'bg-emerald-500',
  },
}
