/**
 * Validates every LearningUnit in fixtures/units against the contract:
 * the JSON Schema (contract/learning-unit.schema.json) and acceptance rules 1–9.
 *
 *   1 objective verb is observable (deny-list)
 *   2 all mandatory stages present, non-empty, in reference order
 *   3 coverage: every check references ≥1 criterion, every criterion is checked
 *   4 ≥1 curriculum_ref (schema)
 *   5 prerequisites exist
 *   6 prerequisite graph has no cycles
 *   7 no HTML, colours or component names in content; restricted Markdown only
 *   8 every figure/map has a full text description
 *   9 no student-state fields
 *
 * Usage: tsx scripts/validate-units.ts [dir | file.json ...]   (default fixtures/units)
 */
import { readdirSync, readFileSync } from "node:fs"
import { basename, join } from "node:path"
import { Ajv2020 } from "ajv/dist/2020.js"

import type { LearningItem, LearningUnit, StageKind } from "../contract/types"

const args = process.argv.slice(2)
const paths = args.some((a) => a.endsWith(".json"))
  ? args
  : (() => {
      const dir = args[0] ?? "fixtures/units"
      return readdirSync(dir)
        .filter((f) => f.endsWith(".json"))
        .sort()
        .map((f) => join(dir, f))
    })()
const schema = JSON.parse(
  readFileSync("contract/learning-unit.schema.json", "utf8")
)
const ajv = new Ajv2020({
  allErrors: true,
  strict: true,
  allowUnionTypes: true,
})
const validateSchema = ajv.compile(schema)

const STAGE_ORDER: StageKind[] = [
  "intro",
  "prerequisites",
  "explanation",
  "example",
  "practice",
  "assessment",
  "summary",
]
const MANDATORY = STAGE_ORDER.filter((s) => s !== "prerequisites")

// Rule 1: verbs that describe a state of mind, not something you can observe.
const VAGUE_VERBS = ["förstå", "känna till", "lära sig", "veta"]

// Rule 7: things presentation-neutral content must never contain.
const HTML = /<\/?[a-z][\w-]*(\s[^>]*)?\/?>|&(?:[a-z]+|#\d+);/i
const COLOUR =
  /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|oklch|oklab|lab|lch)\s*\(/i
const COMPONENT =
  /\b(?:StageShell|StageRail|ExerciseCard|SubjectCover|SubjectIcon|SummaryCard|UnitRenderer|Feedback|Halftone|LearningComponent|className|data-subject|data-mode)\b|<[A-Z][A-Za-z]+/
// Restricted Markdown: bold, italic, lists, inline code. Nothing else.
const FORBIDDEN_MARKDOWN: [RegExp, string][] = [
  [/^\s{0,3}#{1,6}\s/m, "heading"],
  [/!?\[[^\]]*\]\([^)]*\)/, "link or image"],
  [/^\s*```|~~~/m, "code fence"],
  [/^\s*>/m, "block quote"],
  [/^\s*\|.*\|\s*$/m, "table"],
  [/~~[^~]+~~/, "strikethrough"],
]

// Rule 9: a unit is stateless; no learner data anywhere.
const STUDENT_KEYS =
  /^(student|students|learner|learners|elev|elever|user|user_id|progress|score|scores|points|grade|grades|attempts|answered|answers_given|completed|completion|started_at|completed_at|mastery|result|results)$/i

type Problem = { unit: string; rule: string; where: string; message: string }
const problems: Problem[] = []
const report = (unit: string, rule: string, where: string, message: string) =>
  problems.push({ unit, rule, where, message })

/** Every string in the unit with its JSON path. Skips LaTeX, which is code, not text. */
function* strings(value: unknown, path: string): Generator<[string, string]> {
  if (typeof value === "string") yield [path, value]
  else if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i++)
      yield* strings(value[i], `${path}[${i}]`)
  } else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      if (k === "latex" || k === "id" || k === "kind") continue
      yield* strings(v, `${path}.${k}`)
    }
  }
}

function* keys(value: unknown, path: string): Generator<[string, string]> {
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i++)
      yield* keys(value[i], `${path}[${i}]`)
  } else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      yield [`${path}.${k}`, k]
      yield* keys(v, `${path}.${k}`)
    }
  }
}

const units = new Map<string, LearningUnit>()

for (const path of paths) {
  const file = basename(path)
  const raw = JSON.parse(readFileSync(path, "utf8"))
  const name = file
  // Rule 9 before the schema, so the message names the real problem.
  for (const [where, key] of keys(raw, "$")) {
    if (STUDENT_KEYS.test(key))
      report(name, "9", where, `student-state field "${key}" is not allowed`)
  }
  if (!validateSchema(raw)) {
    for (const e of validateSchema.errors ?? []) {
      report(
        name,
        "schema",
        e.instancePath || "/",
        `${e.message}${e.params ? ` ${JSON.stringify(e.params)}` : ""}`
      )
    }
    continue
  }
  const unit = raw as LearningUnit
  if (`${unit.id}.json` !== file)
    report(name, "schema", "$.id", `id "${unit.id}" must match the file name`)
  if (units.has(unit.id))
    report(name, "schema", "$.id", `duplicate unit id ${unit.id}`)
  units.set(unit.id, unit)
}

for (const unit of units.values()) {
  const u = unit.id

  // Rule 1
  const verb = unit.objective.verb.trim().toLowerCase()
  if (VAGUE_VERBS.some((v) => verb === v || verb.startsWith(`${v} `))) {
    report(
      u,
      "1",
      "$.objective.verb",
      `"${unit.objective.verb}" is not observable`
    )
  }
  if (!unit.objective.statement.toLowerCase().includes(verb)) {
    report(
      u,
      "1",
      "$.objective.statement",
      `statement should use the verb "${unit.objective.verb}"`
    )
  }

  // Rule 2
  const kinds = unit.stages.map((s) => s.kind)
  for (const kind of MANDATORY) {
    const stage = unit.stages.find((s) => s.kind === kind)
    if (!stage) report(u, "2", "$.stages", `missing mandatory stage "${kind}"`)
    else if (stage.items.length === 0)
      report(u, "2", `$.stages[${kind}]`, "stage is empty")
  }
  const prereq = unit.stages.find((s) => s.kind === "prerequisites")
  if (prereq && prereq.items.length === 0)
    report(u, "2", "$.stages[prerequisites]", "present but empty")
  if (new Set(kinds).size !== kinds.length)
    report(u, "2", "$.stages", "a stage kind appears twice")
  const order = kinds.map((k) => STAGE_ORDER.indexOf(k))
  if (order.some((v, i) => i > 0 && v < order[i - 1]!)) {
    report(u, "2", "$.stages", `stages must follow ${STAGE_ORDER.join(" → ")}`)
  }

  // Rule 3 (+ referential integrity of ids)
  const criteria = new Set(unit.success_criteria.map((c) => c.id))
  if (criteria.size !== unit.success_criteria.length)
    report(u, "3", "$.success_criteria", "duplicate criterion id")
  const misconceptions = new Set(unit.misconceptions.map((m) => m.id))
  if (misconceptions.size !== unit.misconceptions.length)
    report(u, "schema", "$.misconceptions", "duplicate id")
  const covered = new Set<string>()
  const items: [string, LearningItem][] = unit.stages.flatMap((s) =>
    s.items.map(
      (item, i) =>
        [`$.stages[${s.kind}].items[${i}]`, item] as [string, LearningItem]
    )
  )
  for (const [where, item] of items) {
    if (item.kind === "check") {
      if (item.criteria.length === 0)
        report(u, "3", where, "check references no criterion")
      for (const c of item.criteria) {
        if (!criteria.has(c)) report(u, "3", where, `unknown criterion "${c}"`)
        covered.add(c)
      }
    }
    if (item.kind === "exercise") {
      for (const m of item.feedback.misconception_ids ?? []) {
        if (!misconceptions.has(m))
          report(u, "schema", where, `unknown misconception "${m}"`)
      }
    }
    if (item.kind === "exercise" || item.kind === "check") {
      const r = item.response
      if (r.kind === "choice") {
        for (const i of r.correct) {
          if (i >= r.options.length)
            report(u, "schema", where, `correct index ${i} is out of range`)
        }
      }
    }
  }
  for (const c of criteria) {
    if (!covered.has(c))
      report(
        u,
        "3",
        "$.success_criteria",
        `criterion "${c}" is not covered by any check`
      )
  }

  // Rule 5
  for (const p of unit.prerequisites) {
    if (!units.has(p)) report(u, "5", "$.prerequisites", `unknown unit "${p}"`)
  }

  // Rule 7
  for (const [where, text] of strings(unit, "$")) {
    if (HTML.test(text)) report(u, "7", where, "contains HTML")
    if (COLOUR.test(text)) report(u, "7", where, "contains a colour value")
    if (COMPONENT.test(text))
      report(u, "7", where, "names a component or markup attribute")
    for (const [pattern, what] of FORBIDDEN_MARKDOWN) {
      if (pattern.test(text))
        report(
          u,
          "7",
          where,
          `Markdown ${what} is not allowed (bold, italic, lists, inline code only)`
        )
    }
  }

  // Rule 8
  for (const [where, item] of items) {
    if (
      (item.kind === "figure" || item.kind === "map") &&
      item.description.trim().length < 80
    ) {
      report(
        u,
        "8",
        `${where}.description`,
        "needs a full text description (at least 80 characters)"
      )
    }
  }
}

// Rule 6: no cycles in the prerequisite graph.
const state = new Map<string, "visiting" | "done">()
function visit(id: string, trail: string[]) {
  if (state.get(id) === "done") return
  if (state.get(id) === "visiting") {
    report(id, "6", "$.prerequisites", `cycle: ${[...trail, id].join(" → ")}`)
    return
  }
  state.set(id, "visiting")
  for (const p of units.get(id)?.prerequisites ?? [])
    if (units.has(p)) visit(p, [...trail, id])
  state.set(id, "done")
}
for (const id of units.keys()) visit(id, [])

if (problems.length) {
  for (const p of problems)
    console.error(`✕ ${p.unit}  rule ${p.rule}  ${p.where}  ${p.message}`)
  console.error(`\n${problems.length} problem(s) in ${paths.length} unit(s).`)
  process.exit(1)
}
console.log(`✓ ${paths.length} unit(s) valid: ${[...units.keys()].join(", ")}`)
