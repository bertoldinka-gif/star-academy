'use client'

import { GRAMMAR_FORMULAS, type CEFR } from '@/data/modules'
import { speak } from '@/lib/audio'
import { ROLE_ORDER, ROLE_STYLES } from '@/lib/grammar'
import { cn } from '@/lib/utils'

export function GrammarMap({ level }: { level: CEFR }) {
  const formulas = GRAMMAR_FORMULAS[level]

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-3.5">
        <p className="mb-2.5 font-display text-[11px] font-bold uppercase tracking-[0.24em] text-teal-200">
          The color code
        </p>
        <ul className="grid grid-cols-2 gap-2">
          {ROLE_ORDER.map((role) => (
            <li key={role} className="flex items-center gap-2">
              <span
                className={cn('h-6 w-6 shrink-0 rounded-lg border-b-[3px] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]', ROLE_STYLES[role].block)}
                aria-hidden
              />
              <span className="font-display text-sm font-bold text-white">{ROLE_STYLES[role].label}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-sm leading-relaxed text-teal-100/80">
        Every {level} sentence is built from color blocks. Tap a block to hear the whole sentence.
      </p>

      {formulas.length === 0 ? (
        <p className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 text-sm text-teal-100/80">
          New formulas for this sector are still being charted.
        </p>
      ) : (
        <ul className="space-y-3">
          {formulas.map((formula) => {
            const sentence = formula.blocks.map((block) => block.text).join(' ')
            return (
              <li
                key={formula.id}
                className="rounded-2xl border border-white/15 border-b-[5px] border-b-slate-950/60 bg-white/[0.07] p-3.5"
              >
                <p className="mb-3 text-sm font-semibold text-teal-100/85">{formula.caption}</p>
                <div className="flex flex-wrap items-start gap-x-1.5 gap-y-2.5">
                  {formula.blocks.map((block, index) => {
                    const style = ROLE_STYLES[block.role]
                    return (
                      <div key={`${block.text}-${index}`} className="flex flex-col items-center gap-1">
                        <button
                          type="button"
                          onClick={() => speak(sentence)}
                          aria-label={`${style.label} block: ${block.text}. Tap to hear the sentence.`}
                          className={cn(
                            'rounded-lg border-b-[4px] px-2.5 py-1.5 font-display text-base font-bold shadow-[inset_0_2px_0_rgba(255,255,255,0.35)] transition-all active:translate-y-[3px] active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60',
                            style.block,
                          )}
                        >
                          {block.text}
                        </button>
                        <span className="font-display text-[9px] font-bold uppercase tracking-widest text-teal-100/60">
                          {style.label}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
