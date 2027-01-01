'use client'

import { useState, type FormEvent, type KeyboardEvent } from 'react'
import { Check, Rocket, Sparkles } from 'lucide-react'
import { COMMANDERS, type CommanderId } from '@/data/modules'
import { cn } from '@/lib/utils'
import { CommanderArt, MentorArt } from './AvatarArt'
import { GameButton } from './GameButton'

export function Onboarding({
  onStart,
}: {
  onStart: (avatar: CommanderId, nickname: string) => void
}) {
  const [selected, setSelected] = useState<CommanderId | null>(null)
  const [nickname, setNickname] = useState('')

  const trimmed = nickname.trim()
  const ready = selected !== null && trimmed.length > 0
  const selectedMeta = COMMANDERS.find((commander) => commander.id === selected)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selected || !trimmed) return
    onStart(selected, trimmed.slice(0, 16))
  }

  function handleNicknameKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' && (event.nativeEvent.isComposing || event.keyCode === 229)) {
      event.preventDefault()
    }
  }

  return (
    <div className="space-y-5">
      <header className="pt-2 text-center">
        <div className="relative mx-auto mb-3 h-28 w-28">
          <div className="absolute inset-0 animate-glow-pulse rounded-full bg-emerald-400/25 blur-2xl" />
          <MentorArt id="robot-pip" decorative className="relative mx-auto h-28 w-28 animate-float drop-shadow-[0_14px_18px_rgba(0,0,0,0.45)]" />
        </div>
        <p className="font-display text-xs font-bold uppercase tracking-[0.32em] text-emerald-300">
          Direct Method ESL
        </p>
        <h1 className="mt-1 text-balance font-display text-4xl font-bold tracking-tight text-white drop-shadow-[0_3px_0_rgba(6,78,59,0.9)]">
          Star Academy
        </h1>
        <p className="mx-auto mt-2 max-w-[19rem] text-pretty text-sm leading-relaxed text-teal-100/85">
          A scout robot is lost in a glowing forest. Choose your Commander, then answer his call.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-5">
        <fieldset>
          <legend className="flex items-center gap-2 px-1 font-display text-sm font-bold uppercase tracking-[0.18em] text-teal-200">
            <Sparkles className="h-4 w-4" aria-hidden />
            Choose your Commander
          </legend>
          <div className="mt-3 grid grid-cols-3 gap-2.5" role="radiogroup" aria-label="Commander avatars">
            {COMMANDERS.map((commander) => {
              const isSelected = selected === commander.id
              return (
                <button
                  key={commander.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={commander.name}
                  onClick={() => setSelected(commander.id)}
                  className={cn(
                    'group relative flex select-none flex-col items-center rounded-2xl border-b-[5px] px-1.5 pb-2 pt-1.5 transition-all duration-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60 active:translate-y-[5px] active:border-b-0',
                    isSelected
                      ? 'border-b-emerald-700 bg-emerald-400/25 shadow-[inset_0_2px_0_rgba(255,255,255,0.35),0_0_0_2px_rgba(110,231,183,0.9)]'
                      : 'border-b-slate-950/60 bg-white/10 shadow-[inset_0_2px_0_rgba(255,255,255,0.2)] hover:bg-white/15',
                  )}
                >
                  {isSelected && (
                    <span className="absolute right-1.5 top-1.5 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400 text-emerald-950 shadow">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                    </span>
                  )}
                  <CommanderArt id={commander.id} className="h-auto w-full max-w-[84px]" decorative />
                  <span className="mt-0.5 text-center font-display text-[11.5px] font-bold leading-tight text-white">
                    {commander.shortName}
                  </span>
                </button>
              )
            })}
          </div>
          {selectedMeta && (
            <p className="mt-2.5 animate-pop text-center text-sm text-teal-100/85" role="status">
              <span className="font-display font-semibold text-white">{selectedMeta.name}</span>
              <span className="mx-1.5 text-teal-300/60">·</span>
              {selectedMeta.tagline}
            </p>
          )}
        </fieldset>

        <div className="space-y-2">
          <label
            htmlFor="commander-nickname"
            className="block px-1 font-display text-sm font-bold uppercase tracking-[0.18em] text-teal-200"
          >
            Commander nickname
          </label>
          <input
            id="commander-nickname"
            name="nickname"
            type="text"
            value={nickname}
            onChange={(event) => setNickname(event.target.value.slice(0, 16))}
            onKeyDown={handleNicknameKeyDown}
            maxLength={16}
            autoComplete="off"
            autoCapitalize="words"
            spellCheck={false}
            placeholder="Type your name"
            className="min-h-[52px] w-full rounded-2xl border-2 border-white/25 bg-slate-950/45 px-4 font-display text-lg font-semibold text-white placeholder:text-white/35 focus:border-emerald-300 focus:outline-none focus:ring-4 focus:ring-emerald-400/25"
          />
        </div>

        <GameButton type="submit" variant="gold" size="lg" disabled={!ready} className="w-full">
          <Rocket className="h-5 w-5" aria-hidden />
          Start Mission
        </GameButton>
      </form>
    </div>
  )
}
