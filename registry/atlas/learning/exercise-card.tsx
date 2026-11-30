"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Feedback } from "@/registry/atlas/learning/feedback"
import { Button } from "@/registry/atlas/ui/button"

export type ExerciseStatus = "idle" | "correct" | "incorrect"

export type ExerciseCardProps = Omit<
  React.ComponentProps<"form">,
  "onSubmit"
> & {
  /** Position in the set, printed in the margin. */
  number: number
  prompt: React.ReactNode
  /** Controlled by the caller: Atlas never decides what is correct. */
  status: ExerciseStatus
  /** Called when the learner checks the answer. */
  onCheck: () => void
  hint?: React.ReactNode
  /** Shown with status "correct". */
  correct?: React.ReactNode
  /** Shown with status "incorrect": explain the misconception. */
  incorrect?: React.ReactNode
  checkLabel?: string
  hintLabel?: string
}

/**
 * One exercise: prompt, the caller's answer controls (children), a hint the
 * learner can open, and feedback. Presentation only: correctness comes in
 * through `status`.
 */
export function ExerciseCard({
  number,
  prompt,
  status,
  onCheck,
  hint,
  correct,
  incorrect,
  checkLabel = "Kontrollera",
  hintLabel = "Ledtråd",
  className,
  children,
  ...props
}: ExerciseCardProps) {
  const [showHint, setShowHint] = React.useState(false)
  const hintId = React.useId()
  return (
    <form
      data-slot="exercise-card"
      data-status={status}
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        onCheck()
      }}
      className={cn(
        "edge-top relative grid gap-x-6 gap-y-5 rounded-xs border bg-card p-6 sm:grid-cols-[3.5rem_1fr] sm:p-8",
        status === "correct" && "border-foreground",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "font-display text-display-l leading-[0.8]",
          status === "correct" ? "" : "numeral-outline"
        )}
      >
        {number}
      </span>
      <div className="min-w-0 space-y-5">
        <div className="max-w-measure text-body-l">{prompt}</div>
        <div>{children}</div>
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit">{checkLabel}</Button>
          {hint ? (
            <Button
              type="button"
              variant="ghost"
              aria-expanded={showHint}
              aria-controls={hintId}
              onClick={() => setShowHint((v) => !v)}
            >
              {hintLabel}
            </Button>
          ) : null}
        </div>
        <div id={hintId} hidden={!showHint || !hint}>
          {hint ? <Feedback kind="hint">{hint}</Feedback> : null}
        </div>
        {status === "correct" ? (
          <Feedback kind="correct">{correct}</Feedback>
        ) : null}
        {status === "incorrect" ? (
          <Feedback kind="incorrect">{incorrect}</Feedback>
        ) : null}
      </div>
    </form>
  )
}
