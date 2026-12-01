import type { StageKind } from "@/registry/atlas/learning/unit-types"

/** Renderer rules, not unit fields: what each session mode shows. */
export type SessionMode = "learn" | "practice" | "assess" | "review"

/**
 * show: rendered · optional: rendered, collapsed (opt) · on-demand: collapsed
 * behind "show" · hidden: not rendered (—) · after-answer: rendered once every
 * check in the assessment has an answer.
 */
export type StageVisibility =
  "show" | "optional" | "on-demand" | "hidden" | "after-answer"

export const sessionModes: Record<
  SessionMode,
  Record<StageKind, StageVisibility>
> = {
  learn: {
    intro: "show",
    prerequisites: "optional",
    explanation: "show",
    example: "show",
    practice: "show",
    assessment: "show",
    summary: "show",
  },
  practice: {
    intro: "show",
    prerequisites: "optional",
    explanation: "on-demand",
    example: "on-demand",
    practice: "show",
    assessment: "optional",
    summary: "show",
  },
  assess: {
    intro: "show",
    prerequisites: "hidden",
    explanation: "hidden",
    example: "hidden",
    practice: "hidden",
    assessment: "show",
    summary: "after-answer",
  },
  review: {
    intro: "show",
    prerequisites: "hidden",
    explanation: "optional",
    example: "optional",
    practice: "optional",
    assessment: "show",
    summary: "show",
  },
}

export const sessionModeLabels: Record<SessionMode, string> = {
  learn: "Lär",
  practice: "Öva",
  assess: "Bedöm",
  review: "Repetera",
}

/** In assess mode nothing explanatory (hints, explanations) appears before an answer. */
export const showsHints = (mode: SessionMode) => mode !== "assess"
