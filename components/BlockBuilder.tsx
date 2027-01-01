'use client'

import { useState } from 'react'
import type { BuildQuestion } from '@/data/modules'
import { QuestionCard } from '../QuestionCard'

export function BlockBuilder({
  questions,
  onMistake,
  onResolve,
  onDone,
}: {
  questions: BuildQuestion[]
  onMistake: (id: string) => void
  onResolve: (id: string) => void
  onDone: () => void
}) {
  const [index, setIndex] = useState(0)
  const question = questions[index]
  const isLast = index === questions.length - 1

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between gap-3">
        <p className="font-display text-sm font-bold text-teal-200">
          Sentence {index + 1} / {questions.length}
        </p>
        <div className="flex gap-1.5" aria-hidden>
          {questions.map((item, dot) => (
            <span
              key={item.id}
              className={`h-1.5 w-7 rounded-full ${dot <= index ? 'bg-emerald-300' : 'bg-white/15'}`}
            />
          ))}
        </div>
      </div>

      <QuestionCard
        key={question.id}
        question={question}
        onResult={(correct) => (correct ? onResolve(question.id) : onMistake(question.id))}
        onNext={() => {
          if (isLast) {
            onDone()
          } else {
            setIndex((value) => value + 1)
          }
        }}
        nextLabel={isLast ? 'Finish lesson' : 'Next sentence'}
      />
    </div>
  )
}
