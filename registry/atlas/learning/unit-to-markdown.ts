import {
  sessionModes,
  showsHints,
  type SessionMode,
} from "@/registry/atlas/learning/session-modes"
import {
  stageLabels,
  stageNumber,
  stageQuestions,
} from "@/registry/atlas/learning/stages"
import type {
  LearningItem,
  LearningUnit,
  Response,
} from "@/registry/atlas/learning/unit-types"

/**
 * Renders a LearningUnit as clean Markdown for chats and print: the same
 * unit, no components. Formulas stay LaTeX (with their spoken form), figures
 * and maps become their text descriptions, answers go to a "Facit" at the
 * end. The session-mode table applies: hidden stages are left out, optional
 * and on-demand stages are marked, and assess mode has no hints or facit.
 */
export function unitToMarkdown(
  unit: LearningUnit,
  mode: SessionMode = "learn"
): string {
  const table = sessionModes[mode]
  const hints = showsHints(mode)
  const out: string[] = []
  const facit: string[] = []
  const letter = (i: number) => String.fromCharCode(65 + i)
  const criterion = (id: string) =>
    unit.success_criteria.find((c) => c.id === id)

  const response = (r: Response): string[] => {
    switch (r.kind) {
      case "choice":
        return [
          r.correct.length > 1
            ? "*Välj alla som stämmer.*"
            : "*Välj ett svar.*",
          "",
          ...r.options.map((o, i) => `- **${letter(i)}.** ${o}`),
        ]
      case "number":
        return [`*Svara med ett tal${r.unit ? ` (${r.unit})` : ""}.*`]
      case "short_text":
        return ["*Svara med ett kort svar.*"]
      case "long_text":
        return ["*Svara med en förklaring.*"]
      case "upload":
        return [r.instructions]
    }
  }

  const answerKey = (r: Response): string | null => {
    switch (r.kind) {
      case "choice":
        return r.correct.map((i) => `${letter(i)}. ${r.options[i]}`).join("; ")
      case "number":
        return `${String(r.value).replace(".", ",")}${r.unit ? ` ${r.unit}` : ""}${r.tolerance ? ` (± ${r.tolerance})` : ""}`
      case "short_text":
        return r.accepted.join(" / ")
      case "long_text":
        return `bedömningsstöd:\n${r.rubric.map((row) => `  - ${row}`).join("\n")}`
      case "upload":
        return null
    }
  }

  const item = (
    it: LearningItem,
    n: { exercise: number; check: number }
  ): string[] => {
    switch (it.kind) {
      case "text":
        return [it.body]
      case "definition":
        return [`**Definition: ${it.term}.** ${it.body}`]
      case "formula":
        return [
          `$$${it.latex}$$`,
          "",
          `*Uttal: ${it.spoken}.*`,
          ...(it.legend ? ["", it.legend] : []),
        ]
      case "figure":
        return [`**Bild.** ${it.description}`]
      case "map":
        return [
          `**Karta.** ${it.description}`,
          ...(it.places.length
            ? ["", `*Platser:* ${it.places.join(", ")}`]
            : []),
        ]
      case "timeline":
        return [
          "**Tidslinje**",
          "",
          ...it.events.map((e) => `- **${e.date}:** ${e.label}`),
        ]
      case "comparison":
        return [
          `| ${it.columns.join(" | ")} |`,
          `| ${it.columns.map(() => "---").join(" | ")} |`,
          ...it.rows.map(
            (row) => `| ${row.map((c) => c.replace(/\n+/g, " ")).join(" | ")} |`
          ),
        ]
      case "worked_example":
        return [
          `**Exempel.** ${it.problem}`,
          "",
          ...it.steps.map((s, i) => `${i + 1}. ${s}`),
          "",
          `**Svar:** ${it.answer}`,
        ]
      case "experiment":
        return [
          "**Experiment**",
          "",
          "*Material:*",
          "",
          ...it.materials.map((m) => `- ${m}`),
          "",
          "*Gör så här:*",
          "",
          ...it.steps.map((s, i) => `${i + 1}. ${s}`),
          ...(it.safety ? ["", `**Säkerhet:** ${it.safety}`] : []),
          "",
          `**Titta efter:** ${it.observe}`,
        ]
      case "exercise": {
        const number = ++n.exercise
        const key = answerKey(it.response)
        if (key) facit.push(`- Övning ${number}: ${key}`)
        return [
          `**Övning ${number}.** ${it.prompt}`,
          "",
          ...response(it.response),
          ...(hints && it.hints.length
            ? ["", ...it.hints.map((h, i) => `*Ledtråd ${i + 1}:* ${h}`)]
            : []),
        ]
      }
      case "check": {
        const number = ++n.check
        const key = answerKey(it.response)
        if (key) facit.push(`- Uppgift ${number}: ${key}`)
        const shows = it.criteria.map((id) =>
          `${id.toUpperCase()} ${criterion(id)?.statement ?? ""}`.trim()
        )
        return [
          `**Uppgift ${number}.** ${it.prompt}`,
          "",
          ...response(it.response),
          "",
          `*Visar: ${shows.join("; ")}.*`,
        ]
      }
      case "key_point":
        return [`**Kom ihåg:** ${it.body}`]
    }
  }

  out.push(`# ${unit.title}`, "")
  out.push(
    `*${unit.area} · åk ${unit.grade_span}${unit.estimated_minutes ? ` · ca ${unit.estimated_minutes} min` : ""}*`,
    ""
  )
  out.push(`**Mål:** ${unit.objective.statement}`, "")
  out.push("**Tecken på förståelse:**", "")
  for (const c of unit.success_criteria)
    out.push(`- **${c.id.toUpperCase()}** ${c.statement}`)
  out.push("")

  const after: string[] = []
  for (const stage of unit.stages) {
    const visibility = table[stage.kind]
    if (visibility === "hidden") continue
    const target = visibility === "after-answer" ? after : out
    const note =
      visibility === "optional"
        ? " (valfritt)"
        : visibility === "on-demand"
          ? " (vid behov)"
          : ""
    target.push(
      `## ${stageNumber(stage.kind)} · ${stageLabels[stage.kind]}${note}`,
      ""
    )
    target.push(`*${stageQuestions[stage.kind]}*`, "")
    const n = { exercise: 0, check: 0 }
    for (const it of stage.items) target.push(...item(it, n), "")
  }
  if (after.length)
    out.push("---", "", "*Visas efter att du har svarat:*", "", ...after)

  if (mode !== "assess" && facit.length)
    out.push("---", "", "## Facit", "", ...facit, "")
  out.push("---", "", "**Läroplanen (Lgr22):**", "")
  for (const ref of unit.curriculum_refs)
    out.push(`- ”${ref.text}” (Skolverket, ${ref.subject})`)
  out.push("")
  return out.join("\n").replace(/\n{3,}/g, "\n\n")
}
