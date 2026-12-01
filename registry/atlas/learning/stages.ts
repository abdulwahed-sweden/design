import type { StageKind } from "@/registry/atlas/learning/unit-types"

/** The seven stages of a LearningUnit, in reference order. */
export const stages: readonly StageKind[] = [
  "intro",
  "prerequisites",
  "explanation",
  "example",
  "practice",
  "assessment",
  "summary",
]

export type Stage = StageKind

/** Swedish stage names. */
export const stageLabels: Record<StageKind, string> = {
  intro: "Introduktion",
  prerequisites: "Förkunskaper",
  explanation: "Förklaring",
  example: "Exempel",
  practice: "Övning",
  assessment: "Bedömning",
  summary: "Sammanfattning",
}

/** The question each stage answers for the learner. */
export const stageQuestions: Record<StageKind, string> = {
  intro: "Vad ska jag kunna?",
  prerequisites: "Vad behöver jag redan kunna?",
  explanation: "Hur hänger det ihop?",
  example: "Hur ser det ut när någon gör det?",
  practice: "Kan jag göra det själv?",
  assessment: "Kan jag visa att jag kan?",
  summary: "Vad ska jag komma ihåg?",
}

export const stageNumber = (stage: StageKind) =>
  String(stages.indexOf(stage) + 1).padStart(2, "0")
