"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Feedback } from "@/registry/atlas/learning/feedback"
import { Markdown } from "@/registry/atlas/learning/markdown"
import type {
  ExerciseItem,
  LearningUnit,
} from "@/registry/atlas/learning/unit-types"
import { Button } from "@/registry/atlas/ui/button"

import {
  evaluate,
  isAnswered,
  ResponseInput,
  type Answer,
  type Verdict,
} from "@/registry/atlas/learning/items/learning-response"

type Misconception = LearningUnit["misconceptions"][number]

/**
 * `exercise`: real interaction with hints and feedback. Correct = inverted
 * slab + ✓ + "Rätt"; wrong = dashed border + ✕ + "Inte riktigt" + the
 * unit's misconception text. Answers live in memory only.
 */
export function LearningExercise({
  item,
  number,
  misconceptions = [],
  hints = true,
  id,
}: {
  item: ExerciseItem
  number: number
  misconceptions?: Misconception[]
  /** False in modes where nothing explanatory may appear before an answer. */
  hints?: boolean
  id: string
}) {
  const [answer, setAnswer] = React.useState<Answer>({})
  const [verdict, setVerdict] = React.useState<Verdict | null>(null)
  const [hintsShown, setHintsShown] = React.useState(0)
  const related = misconceptions.filter((m) =>
    item.feedback.misconception_ids?.includes(m.id)
  )
  const promptId = `${id}-prompt`

  return (
    <form
      noValidate
      aria-labelledby={promptId}
      data-verdict={verdict ?? undefined}
      onSubmit={(e) => {
        e.preventDefault()
        if (isAnswered(item.response, answer))
          setVerdict(evaluate(item.response, answer))
      }}
      className={cn(
        "edge-top grid gap-x-6 gap-y-5 rounded-xs border bg-card p-6 sm:grid-cols-[3.5rem_1fr] sm:p-8",
        verdict === "correct" && "border-foreground"
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "font-display text-display-l leading-[0.8]",
          verdict === "correct" ? "" : "numeral-outline"
        )}
      >
        {number}
      </span>
      <div className="min-w-0 space-y-5">
        <div id={promptId}>
          <Markdown text={item.prompt} className="max-w-measure text-body-l" />
        </div>
        <ResponseInput
          id={id}
          response={item.response}
          answer={answer}
          onChange={(next) => {
            setAnswer(next)
            setVerdict(null)
          }}
        />
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit">Kontrollera</Button>
          {hints && item.hints.length > hintsShown ? (
            <Button
              type="button"
              variant="ghost"
              onClick={() => setHintsShown((n) => n + 1)}
            >
              {item.hints.length > 1
                ? `Ledtråd ${hintsShown + 1} av ${item.hints.length}`
                : "Ledtråd"}
            </Button>
          ) : null}
        </div>
        {hints
          ? item.hints.slice(0, hintsShown).map((hint, i) => (
              <Feedback
                key={i}
                kind="hint"
                label={item.hints.length > 1 ? `Ledtråd ${i + 1}` : undefined}
              >
                <Markdown text={hint} />
              </Feedback>
            ))
          : null}
        {verdict === "correct" ? (
          <Feedback kind="correct">
            <Markdown text={item.feedback.correct} />
          </Feedback>
        ) : null}
        {verdict === "incorrect" ? (
          <Feedback kind="incorrect">
            <Markdown text={item.feedback.incorrect} />
            {related.map((m) => (
              <div key={m.id} className="mt-4 border-t border-rule pt-3">
                <p className="font-ui text-caption font-semibold tracking-[0.18em] uppercase">
                  Vanlig missuppfattning
                </p>
                <Markdown
                  text={m.belief}
                  className="mt-1 text-muted-foreground italic"
                />
                <Markdown text={m.correction} className="mt-2" />
              </div>
            ))}
          </Feedback>
        ) : null}
      </div>
    </form>
  )
}
