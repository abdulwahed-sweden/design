/**
 * LearningUnit contract types. Generated from contract/learning-unit.schema.json
 * by scripts/build-contract.ts. Do not edit by hand.
 */

/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "PlainText".
 */
export type PlainText = string
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "SubjectId".
 */
export type SubjectId =
  | "mathematics"
  | "swedish"
  | "english"
  | "physics"
  | "chemistry"
  | "biology"
  | "geography"
  | "history"
  | "social-studies"
  | "religious-studies"
  | "technology"
  | "arts"
  | "music"
  | "physical-education"
  | "home-economics"
  | "crafts"
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "LocalId".
 */
export type LocalId = string
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "StageKind".
 */
export type StageKind =
  "intro" | "prerequisites" | "explanation" | "example" | "practice" | "assessment" | "summary"
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "LearningItem".
 */
export type LearningItem =
  | TextItem
  | DefinitionItem
  | FormulaItem
  | FigureItem
  | TimelineItem
  | MapItem
  | ComparisonItem
  | WorkedExampleItem
  | ExperimentItem
  | ExerciseItem
  | CheckItem
  | KeyPointItem
/**
 * Restricted Markdown: bold, italic, lists, inline code.
 *
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "RichText".
 */
export type RichText = string
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "Response".
 */
export type Response =
  ChoiceResponse | NumberResponse | ShortTextResponse | LongTextResponse | UploadResponse
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "EvidenceKind".
 */
export type EvidenceKind = "response" | "explanation" | "artifact" | "observation"

/**
 * The smallest complete learning unit: one observable objective, its explanation, practice and check. Stateless and presentation-neutral: no student data, HTML, colours or component names.
 */
export interface LearningUnit {
  /**
   * <subject>.<area>.<concept>, ascii lowercase.
   */
  id: string
  /**
   * Semantic version.
   */
  version: string
  locale: string
  title: PlainText
  subject: SubjectId
  area: PlainText
  objective: {
    /**
     * Observable verb only.
     */
    verb: string
    statement: PlainText
  }
  /**
   * @minItems 1
   * @maxItems 4
   */
  success_criteria: {
    id: LocalId
    statement: PlainText
  }[]
  /**
   * @minItems 1
   */
  curriculum_refs: {
    source: "skolverket"
    subject: string
    /**
     * Verbatim quote.
     */
    text: string
  }[]
  /**
   * Unit ids.
   */
  prerequisites: string[]
  grade_span: string
  /**
   * @minItems 1
   */
  stages: Stage[]
  misconceptions: {
    id: LocalId
    belief: RichText
    correction: RichText
  }[]
  estimated_minutes?: number
  status: "draft" | "approved" | "deprecated"
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "Stage".
 */
export interface Stage {
  kind: StageKind
  items: LearningItem[]
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "TextItem".
 */
export interface TextItem {
  kind: "text"
  body: RichText
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "DefinitionItem".
 */
export interface DefinitionItem {
  kind: "definition"
  term: PlainText
  body: RichText
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "FormulaItem".
 */
export interface FormulaItem {
  kind: "formula"
  latex: string
  /**
   * How the formula is read aloud.
   */
  spoken: string
  legend?: RichText
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "FigureItem".
 */
export interface FigureItem {
  kind: "figure"
  /**
   * Restricted Markdown: bold, italic, lists, inline code.
   */
  description: string
  asset?: string
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "TimelineItem".
 */
export interface TimelineItem {
  kind: "timeline"
  /**
   * @minItems 1
   */
  events: {
    date: PlainText
    label: RichText
  }[]
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "MapItem".
 */
export interface MapItem {
  kind: "map"
  description: RichText
  places: PlainText[]
  asset?: string
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "ComparisonItem".
 */
export interface ComparisonItem {
  kind: "comparison"
  /**
   * @minItems 2
   */
  columns: PlainText[]
  /**
   * @minItems 1
   */
  rows: RichText[][]
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "WorkedExampleItem".
 */
export interface WorkedExampleItem {
  kind: "worked_example"
  problem: RichText
  /**
   * @minItems 1
   */
  steps: RichText[]
  answer: RichText
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "ExperimentItem".
 */
export interface ExperimentItem {
  kind: "experiment"
  /**
   * @minItems 1
   */
  materials: PlainText[]
  /**
   * @minItems 1
   */
  steps: RichText[]
  safety?: RichText
  observe: RichText
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "ExerciseItem".
 */
export interface ExerciseItem {
  kind: "exercise"
  prompt: RichText
  response: Response
  hints: RichText[]
  feedback: {
    correct: RichText
    incorrect: RichText
    misconception_ids?: LocalId[]
  }
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "ChoiceResponse".
 */
export interface ChoiceResponse {
  kind: "choice"
  /**
   * @minItems 2
   */
  options: RichText[]
  /**
   * Indexes into options (0-based). More than one means select all.
   *
   * @minItems 1
   */
  correct: number[]
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "NumberResponse".
 */
export interface NumberResponse {
  kind: "number"
  value: number
  tolerance?: number
  unit?: string
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "ShortTextResponse".
 */
export interface ShortTextResponse {
  kind: "short_text"
  /**
   * @minItems 1
   */
  accepted: string[]
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "LongTextResponse".
 */
export interface LongTextResponse {
  kind: "long_text"
  /**
   * @minItems 1
   */
  rubric: RichText[]
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "UploadResponse".
 */
export interface UploadResponse {
  kind: "upload"
  instructions: RichText
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "CheckItem".
 */
export interface CheckItem {
  kind: "check"
  prompt: RichText
  response: Response
  /**
   * Success criterion ids.
   */
  criteria: LocalId[]
  evidence_kind: EvidenceKind
}
/**
 * This interface was referenced by `LearningUnit`'s JSON-Schema
 * via the `definition` "KeyPointItem".
 */
export interface KeyPointItem {
  kind: "key_point"
  body: RichText
}
