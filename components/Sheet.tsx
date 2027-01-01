'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

export function Sheet({
  open,
  onClose,
  title,
  eyebrow,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  eyebrow?: string
  children: ReactNode
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    panelRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeRef.current()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      previous?.focus?.()
    }
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-center bg-slate-950/70 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div className="flex h-full w-full max-w-[460px] items-end">
        <div
          ref={panelRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={(event) => event.stopPropagation()}
          className="animate-sheet-up flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-[2rem] border-t border-white/25 bg-gradient-to-b from-teal-900 to-indigo-950 shadow-2xl outline-none"
        >
          <div className="mx-auto mt-2.5 h-1.5 w-12 shrink-0 rounded-full bg-white/25" aria-hidden />
          <header className="flex shrink-0 items-start justify-between gap-3 px-5 pb-3 pt-3">
            <div>
              {eyebrow && (
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.24em] text-emerald-300">
                  {eyebrow}
                </p>
              )}
              <h2 className="font-display text-2xl font-bold tracking-tight text-white">{title}</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-t border-t-white/25 border-b-[4px] border-b-slate-950 bg-slate-700 text-white transition-all active:translate-y-[4px] active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))]">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
