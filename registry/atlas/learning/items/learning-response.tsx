"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Markdown } from "@/registry/atlas/learning/markdown"
import type { Response } from "@/registry/atlas/learning/unit-types"

/** What the learner has entered. Held in memory only; never persisted. */
export type Answer = { choice?: number[]; text?: string; file?: string }

export type Verdict = "correct" | "incorrect" | "submitted"

const normalise = (s: string) =>
  s
    .trim()
    .toLocaleLowerCase("sv-SE")
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/, "")

/**
 * Compares an answer with the unit's own answer key. Long text and uploads
 * are not auto-assessed: they are "submitted" and shown with the rubric.
 */
export function evaluate(response: Response, answer: Answer): Verdict {
  switch (response.kind) {
    case "choice": {
      const chosen = [...(answer.choice ?? [])].sort().join(",")
      return chosen === [...response.correct].sort().join(",")
        ? "correct"
        : "incorrect"
    }
    case "number": {
      const value = Number(
        (answer.text ?? "").replace(",", ".").replace(/[^\d.+-]/g, "")
      )
      if (!Number.isFinite(value) || (answer.text ?? "").trim() === "")
        return "incorrect"
      return Math.abs(value - response.value) <=
        (response.tolerance ?? 0) + 1e-9
        ? "correct"
        : "incorrect"
    }
    case "short_text": {
      const given = normalise(answer.text ?? "")
      return response.accepted.some((a) => normalise(a) === given)
        ? "correct"
        : "incorrect"
    }
    default:
      return "submitted"
  }
}

export function isAnswered(response: Response, answer: Answer) {
  if (response.kind === "choice") return (answer.choice ?? []).length > 0
  if (response.kind === "upload") return Boolean(answer.file)
  return (answer.text ?? "").trim() !== ""
}

/** The expected answer, written out (shown after a wrong answer). */
export function expected(response: Response): string | null {
  switch (response.kind) {
    case "choice":
      return response.correct.map((i) => response.options[i]).join(" · ")
    case "number":
      return `${String(response.value).replace(".", ",")}${response.unit ? ` ${response.unit}` : ""}`
    case "short_text":
      return response.accepted[0] ?? null
    default:
      return null
  }
}

const field =
  "bg-background border-input focus-visible:outline-ring rounded-xs border-2 px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2"

export function ResponseInput({
  response,
  answer,
  onChange,
  id,
  label = "Ditt svar",
  disabled,
}: {
  response: Response
  answer: Answer
  onChange: (answer: Answer) => void
  id: string
  label?: string
  disabled?: boolean
}) {
  switch (response.kind) {
    case "choice": {
      const multiple = response.correct.length > 1
      const chosen = new Set(answer.choice ?? [])
      return (
        <fieldset disabled={disabled}>
          <legend className="mb-3 font-ui text-caption font-medium tracking-[0.18em] text-muted-foreground uppercase">
            {multiple ? "Välj alla som stämmer" : "Välj ett svar"}
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {response.options.map((option, i) => {
              const selected = chosen.has(i)
              return (
                <label
                  key={i}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-xs border-2 px-4 py-2.5 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
                    selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-input hover:border-foreground"
                  )}
                >
                  <input
                    type={multiple ? "checkbox" : "radio"}
                    name={id}
                    checked={selected}
                    onChange={() => {
                      const next = new Set(multiple ? chosen : [])
                      if (multiple && selected) next.delete(i)
                      else next.add(i)
                      onChange({ choice: [...next] })
                    }}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className="pt-1 font-formula text-caption opacity-70"
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                  <Markdown text={option} inline className="text-body-l" />
                </label>
              )
            })}
          </div>
        </fieldset>
      )
    }
    case "number":
      return (
        <div className="flex items-center gap-3">
          <label htmlFor={id} className="sr-only">
            {label}
          </label>
          <input
            id={id}
            inputMode="decimal"
            autoComplete="off"
            disabled={disabled}
            value={answer.text ?? ""}
            onChange={(e) => onChange({ text: e.target.value })}
            className={cn(
              field,
              "w-32 text-center font-formula text-formula tabular-nums"
            )}
          />
          {response.unit ? (
            <span className="font-formula text-formula">{response.unit}</span>
          ) : null}
        </div>
      )
    case "short_text":
      return (
        <div>
          <label htmlFor={id} className="sr-only">
            {label}
          </label>
          <input
            id={id}
            autoComplete="off"
            spellCheck={false}
            disabled={disabled}
            value={answer.text ?? ""}
            onChange={(e) => onChange({ text: e.target.value })}
            className={cn(field, "w-full max-w-sm text-body-l")}
          />
        </div>
      )
    case "long_text":
      return (
        <div>
          <label htmlFor={id} className="sr-only">
            {label}
          </label>
          <textarea
            id={id}
            rows={6}
            disabled={disabled}
            value={answer.text ?? ""}
            onChange={(e) => onChange({ text: e.target.value })}
            className={cn(field, "w-full p-4 font-text text-body-l")}
            placeholder="Skriv ditt svar och din förklaring här."
          />
        </div>
      )
    case "upload":
      return (
        <div className="space-y-3">
          <Markdown text={response.instructions} className="text-body-l" />
          <label
            htmlFor={id}
            className="inline-flex cursor-pointer items-center gap-3 rounded-xs border-2 border-dashed border-foreground px-4 py-3 font-ui text-ui font-medium hover:bg-accent"
          >
            <span
              aria-hidden="true"
              className="font-display text-title-3 leading-none"
            >
              ↑
            </span>
            {answer.file
              ? `Vald fil: ${answer.file}`
              : "Välj en bild eller fil"}
          </label>
          <input
            id={id}
            type="file"
            accept="image/*,application/pdf"
            disabled={disabled}
            className="sr-only"
            onChange={(e) => onChange({ file: e.target.files?.[0]?.name })}
          />
          <p className="font-ui text-caption text-muted-foreground">
            Filen stannar på din enhet. Inget laddas upp eller sparas.
          </p>
        </div>
      )
  }
}
