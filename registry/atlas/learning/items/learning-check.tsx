"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Feedback } from "@/registry/atlas/learning/feedback"
import { Markdown } from "@/registry/atlas/learning/markdown"
import type {
  CheckItem,
  LearningUnit,
} from "@/registry/atlas/learning/unit-types"
import { Button } from "@/registry/atlas/ui/button"

import { Eyebrow } from "@/registry/atlas/learning/items/learning-eyebrow"
import {
  evaluate,
  expected,
  isAnswered,
  ResponseInput,
  type Answer,
  type Verdict,
} from "@/registry/atlas/learning/items/learning-response"

type Criterion = LearningUnit["success_criteria"][number]

const evidenceLabels: Record<CheckItem["evidence_kind"], string> = {
  response: "Svar",
  explanation: "Förklaring",
  artifact: "Arbete eller bild",
  observation: "Observation",
}

/**
 * `check`: assessment evidence for one or more success criteria. Nothing
 * explanatory appears before an answer; afterwards the verdict, the expected
 * answer or the rubric is shown. Nothing is stored or scored.
 */
export function LearningCheck({
  item,
  number,
  criteria = [],
  onAnswered,
  id,
}: {
  item: CheckItem
  number: number
  criteria?: Criterion[]
  onAnswered?: () => void
  id: string
}) {
  const [answer, setAnswer] = React.useState<Answer>({})
  const [verdict, setVerdict] = React.useState<Verdict | null>(null)
  const covered = criteria.filter((c) => item.criteria.includes(c.id))
  const promptId = `${id}-prompt`

  return (
    <form
      noValidate
      aria-labelledby={promptId}
      onSubmit={(e) => {
        e.preventDefault()
        if (!isAnswered(item.response, answer)) return
        setVerdict(evaluate(item.response, answer))
        onAnswered?.()
      }}
      className={cn(
        "grid gap-x-6 gap-y-5 border-t-2 border-foreground pt-6 sm:grid-cols-[3.5rem_1fr]",
        verdict && "opacity-100"
      )}
    >
      <span
        aria-hidden="true"
        className="numeral-outline font-display text-display-l leading-[0.8]"
      >
        {number}
      </span>
      <div className="min-w-0 space-y-5">
        <div className="flex flex-wrap gap-x-6 gap-y-1">
          <Eyebrow>
            Visar: {covered.map((c) => c.id.toUpperCase()).join(" · ")}
          </Eyebrow>
          <Eyebrow>Bevis: {evidenceLabels[item.evidence_kind]}</Eyebrow>
        </div>
        <div id={promptId}>
          <Markdown
            text={item.prompt}
            className="max-w-measure font-text text-title-3 font-bold"
          />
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
        <Button type="submit" size="lg">
          Lämna svar
        </Button>
        {verdict === "correct" ? <Feedback kind="correct" /> : null}
        {verdict === "incorrect" ? (
          <Feedback kind="incorrect">
            {expected(item.response) ? (
              <p>
                Rätt svar:{" "}
                <Markdown
                  text={expected(item.response)!}
                  inline
                  className="font-bold"
                />
              </p>
            ) : null}
          </Feedback>
        ) : null}
        {verdict === "submitted" ? (
          <Feedback kind="hint" label="Inlämnat. Jämför med bedömningsstödet">
            {item.response.kind === "long_text" ? (
              <ul className="list-[square] space-y-1.5 ps-6">
                {item.response.rubric.map((row, i) => (
                  <li key={i}>
                    <Markdown text={row} inline />
                  </li>
                ))}
              </ul>
            ) : (
              <p>Ditt arbete är valt. Inget laddas upp eller sparas.</p>
            )}
          </Feedback>
        ) : null}
        {covered.length ? (
          <ul className="space-y-1">
            {covered.map((c) => (
              <li
                key={c.id}
                className="font-ui text-caption text-muted-foreground"
              >
                <span className="font-semibold">{c.id.toUpperCase()}</span>{" "}
                {c.statement}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </form>
  )
}
