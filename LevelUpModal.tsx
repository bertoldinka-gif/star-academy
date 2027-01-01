'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight, Crown, GraduationCap, Sparkles } from 'lucide-react'
import { LEVEL_CONFIGS, MENTORS, type CEFR, type LevelReward } from '@/data/modules'
import { Confetti } from './Confetti'
import { GameButton } from './GameButton'
import { MentorArt } from './AvatarArt'

export function LevelUpModal({
  newLevel,
  reward,
  onClose,
}: {
  newLevel: CEFR | null
  reward?: LevelReward
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    dialogRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeRef.current()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const config = newLevel ? LEVEL_CONFIGS[newLevel] : null
  const mentor = reward ? MENTORS[reward.mentor] : null
  const graduated = newLevel === null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 py-12 backdrop-blur-sm">
      <Confetti />
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="level-up-title"
        className="animate-pop relative z-10 w-full max-w-[400px] outline-none"
      >
        <div className="absolute -top-9 left-1/2 z-10 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full border-t border-white/50 border-b-[6px] border-b-amber-700 bg-gradient-to-b from-amber-200 via-amber-300 to-amber-500 shadow-[0_14px_28px_-10px_rgba(251,191,36,0.85)]">
          {graduated ? (
            <GraduationCap className="h-10 w-10 text-amber-900" aria-hidden />
          ) : (
            <Crown className="h-10 w-10 text-amber-900" aria-hidden />
          )}
        </div>

        <div className="max-h-[84dvh] overflow-y-auto rounded-[2rem] border border-amber-200/40 border-b-[7px] border-b-amber-900/70 bg-gradient-to-b from-teal-900 via-emerald-950 to-indigo-950 px-5 pb-5 pt-13 text-center shadow-2xl">
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.3em] text-amber-300">
            {graduated ? 'Academy complete' : 'Level up!'}
          </p>
          <h2
            id="level-up-title"
            className="text-balance font-display text-3xl font-bold tracking-tight text-white"
          >
            {graduated ? 'Galaxy Champion!' : `${newLevel} unlocked`}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-teal-100/85">
            {graduated
              ? 'You cleared every sector in Star Academy. The whole galaxy heard your signal.'
              : `${config?.title} — ${config?.blurb}`}
          </p>

          {reward && mentor && (
            <>
              <div className="mt-4 rounded-3xl border border-white/20 bg-white/10 p-4">
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.24em] text-emerald-300">
                  New Mentor
                </p>
                <div className="relative mx-auto mt-1 h-28 w-28">
                  <div className="absolute inset-0 animate-glow-pulse rounded-full bg-emerald-400/25 blur-xl" />
                  <MentorArt
                    id={reward.mentor}
                    className="relative mx-auto h-28 w-28 animate-mentor-bounce"
                  />
                </div>
                <p className="font-display text-xl font-bold text-white">{mentor.name}</p>
                <p className="text-sm text-teal-100/80">{mentor.role}</p>
              </div>

              <div className="mt-3 rounded-3xl border border-violet-300/30 border-b-[5px] border-b-violet-900/70 bg-gradient-to-b from-violet-500/25 to-violet-800/20 p-4 text-left">
                <p className="flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-violet-200">
                  <Sparkles className="h-4 w-4" aria-hidden />
                  New Exercise Mechanic
                </p>
                <p className="mt-1 font-display text-lg font-bold text-white">
                  {reward.mechanicName}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-teal-50/85">
                  {reward.mechanicDescription}
                </p>
              </div>
            </>
          )}

          <GameButton variant="gold" size="lg" className="mt-4 w-full" onClick={onClose}>
            {mentor ? `Meet ${mentor.name}` : 'Onward, Commander'}
            <ArrowRight className="h-5 w-5" aria-hidden />
          </GameButton>
        </div>
      </div>
    </div>
  )
}
