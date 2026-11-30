/** The seven stages of a LearningUnit, in order (LearningUnit spec). */
export const stages = [
  "intro",
  "prerequisites",
  "explanation",
  "example",
  "practice",
  "assessment",
  "summary",
] as const

export type Stage = (typeof stages)[number]

/** Default Swedish labels. Pass your own to StageShell/StageRail to translate. */
export const stageLabels: Record<Stage, string> = {
  intro: "Introduktion",
  prerequisites: "Förkunskaper",
  explanation: "Förklaring",
  example: "Exempel",
  practice: "Övning",
  assessment: "Bedömning",
  summary: "Sammanfattning",
}

export const stageNumber = (stage: Stage) =>
  String(stages.indexOf(stage) + 1).padStart(2, "0")
