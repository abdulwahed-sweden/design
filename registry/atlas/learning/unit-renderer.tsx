"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import {
  sessionModes,
  showsHints,
  type SessionMode,
  type StageVisibility,
} from "@/registry/atlas/learning/session-modes"
import { StageRail } from "@/registry/atlas/learning/stage-rail"
import { StageShell } from "@/registry/atlas/learning/stage-shell"
import { stageLabels } from "@/registry/atlas/learning/stages"
import { SummaryCard } from "@/registry/atlas/learning/summary-card"
import type {
  LearningItem,
  LearningUnit,
  Stage,
  StageKind,
} from "@/registry/atlas/learning/unit-types"
import { getSubject } from "@/registry/atlas/subject/subjects"

import { LearningCheck } from "@/registry/atlas/learning/items/learning-check"
import { LearningComparison } from "@/registry/atlas/learning/items/learning-comparison"
import { LearningDefinition } from "@/registry/atlas/learning/items/learning-definition"
import { LearningExercise } from "@/registry/atlas/learning/items/learning-exercise"
import { LearningExperiment } from "@/registry/atlas/learning/items/learning-experiment"
import { LearningFigure } from "@/registry/atlas/learning/items/learning-figure"
import { LearningFormula } from "@/registry/atlas/learning/items/learning-formula"
import { LearningKeyPoint } from "@/registry/atlas/learning/items/learning-key-point"
import { LearningMap } from "@/registry/atlas/learning/items/learning-map"
import { LearningText } from "@/registry/atlas/learning/items/learning-text"
import { LearningTimeline } from "@/registry/atlas/learning/items/learning-timeline"
import { LearningWorkedExample } from "@/registry/atlas/learning/items/learning-worked-example"

const materials: Record<StageKind, "paper" | "chalk" | "graphite"> = {
  intro: "paper",
  prerequisites: "chalk",
  explanation: "paper",
  example: "paper",
  practice: "chalk",
  assessment: "graphite",
  summary: "paper",
}

/** One LearningItem, rendered by its LearningComponent. */
export function LearningItemView({
  item,
  unit,
  number = 1,
  id,
  hints = true,
  onCheckAnswered,
}: {
  item: LearningItem
  unit: LearningUnit
  number?: number
  id: string
  hints?: boolean
  onCheckAnswered?: () => void
}) {
  switch (item.kind) {
    case "text":
      return <LearningText item={item} />
    case "definition":
      return <LearningDefinition item={item} />
    case "formula":
      return <LearningFormula item={item} />
    case "figure":
      return <LearningFigure item={item} />
    case "timeline":
      return <LearningTimeline item={item} />
    case "map":
      return <LearningMap item={item} />
    case "comparison":
      return <LearningComparison item={item} />
    case "worked_example":
      return <LearningWorkedExample item={item} />
    case "experiment":
      return <LearningExperiment item={item} />
    case "exercise":
      return (
        <LearningExercise
          item={item}
          number={number}
          misconceptions={unit.misconceptions}
          hints={hints}
          id={id}
        />
      )
    case "check":
      return (
        <LearningCheck
          item={item}
          number={number}
          criteria={unit.success_criteria}
          onAnswered={onCheckAnswered}
          id={id}
        />
      )
    case "key_point":
      return <LearningKeyPoint item={item} />
  }
}

function Disclosure({
  visibility,
  stage,
  children,
}: {
  visibility: StageVisibility
  stage: StageKind
  children: React.ReactNode
}) {
  if (visibility !== "optional" && visibility !== "on-demand")
    return <>{children}</>
  const label =
    visibility === "on-demand"
      ? `Visa ${stageLabels[stage].toLowerCase()} vid behov`
      : `Valfritt: visa ${stageLabels[stage].toLowerCase()}`
  return (
    <details className="group">
      <summary className="inline-flex cursor-pointer list-none items-center gap-3 rounded-xs border border-foreground px-4 py-2.5 font-ui text-ui font-medium hover:bg-accent">
        <span
          aria-hidden="true"
          className="font-formula transition-transform group-open:rotate-90"
        >
          ›
        </span>
        {label}
      </summary>
      <div className="mt-10">{children}</div>
    </details>
  )
}

function Intro({ unit }: { unit: LearningUnit }) {
  return (
    <div className="space-y-14">
      <p className="max-w-[20ch] font-display text-display-l italic">
        {unit.objective.statement}
      </p>
      <div className="grid gap-8 lg:grid-cols-[14rem_1fr]">
        <h3 className="font-ui text-caption font-semibold tracking-[0.18em] uppercase">
          Tecken på förståelse
        </h3>
        <ol className="border-t-[3px] border-double border-foreground">
          {unit.success_criteria.map((c) => (
            <li
              key={c.id}
              className="grid grid-cols-[3rem_1fr] border-b border-rule py-5 text-body-l"
            >
              <span className="pt-0.5 font-formula text-[0.9rem] text-muted-foreground">
                {c.id.toUpperCase()}
              </span>
              {c.statement}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

function Curriculum({ unit }: { unit: LearningUnit }) {
  return (
    <details className="mt-14 border-t border-rule pt-4">
      <summary className="cursor-pointer font-ui text-caption font-medium tracking-[0.18em] text-muted-foreground uppercase">
        Läroplanen (Lgr22) · {unit.curriculum_refs.length} citat
      </summary>
      <ul className="mt-4 space-y-4">
        {unit.curriculum_refs.map((ref, i) => (
          <li key={i} className="max-w-measure border-s-2 border-rule ps-4">
            <p className="font-display text-title-3 italic">”{ref.text}”</p>
            <p className="mt-1 font-ui text-caption text-muted-foreground">
              Skolverket · {ref.subject}
            </p>
          </li>
        ))}
      </ul>
    </details>
  )
}

/**
 * Renders a LearningUnit in a session mode (learn | practice | assess |
 * review), applying the session-mode table. Local UI state only: which
 * checks have an answer, in memory. Nothing is persisted.
 */
export function UnitRenderer({
  unit,
  mode = "learn",
}: {
  unit: LearningUnit
  mode?: SessionMode
}) {
  const table = sessionModes[mode]
  const checks = unit.stages
    .flatMap((s) => s.items)
    .filter((i) => i.kind === "check").length
  const [answered, setAnswered] = React.useState<Set<string>>(() => new Set())
  const allAnswered = answered.size >= checks
  const subject = getSubject(unit.subject)

  const rendered: [Stage, StageVisibility][] = unit.stages
    .map((s) => [s, table[s.kind]] as [Stage, StageVisibility])
    .filter(([, v]) => v !== "hidden" && (v !== "after-answer" || allAnswered))
  const pending =
    unit.stages.some((s) => table[s.kind] === "after-answer") && !allAnswered

  return (
    <div className="relative" data-mode-session={mode}>
      <div className="sticky top-14 z-30 border-b border-foreground bg-background/95 px-5 py-2 backdrop-blur-sm lg:hidden">
        <StageRail
          visible={rendered.map(([s]) => s.kind)}
          className="[scrollbar-width:none] overflow-x-auto"
        />
      </div>
      <div className="pointer-events-none absolute inset-y-0 start-5 z-30 hidden lg:block">
        <div className="material-paper pointer-events-auto sticky top-[calc(50vh-9rem)] rounded-xs border border-foreground p-1">
          <StageRail visible={rendered.map(([s]) => s.kind)} />
        </div>
      </div>

      {rendered.map(([stage, visibility]) => {
        let exercise = 0
        let check = 0
        const items = (
          <div
            className={cn(
              "space-y-12",
              stage.kind === "practice" && "space-y-6"
            )}
          >
            {stage.items.map((item, i) => {
              const id = `${unit.id}-${stage.kind}-${i}`.replace(/\./g, "-")
              const number =
                item.kind === "exercise"
                  ? ++exercise
                  : item.kind === "check"
                    ? ++check
                    : i + 1
              return (
                <LearningItemView
                  key={id}
                  item={item}
                  unit={unit}
                  number={number}
                  id={id}
                  hints={showsHints(mode)}
                  onCheckAnswered={() =>
                    setAnswered((prev) => new Set(prev).add(id))
                  }
                />
              )
            })}
          </div>
        )
        return (
          <StageShell
            key={stage.kind}
            stage={stage.kind}
            material={materials[stage.kind]}
          >
            {stage.kind === "intro" ? <Intro unit={unit} /> : null}
            {stage.kind === "summary" ? (
              <SummaryCard
                subject={unit.subject}
                eyebrow={`${subject?.name ?? ""} · ${unit.area}`}
              >
                <div className="space-y-8">{items}</div>
              </SummaryCard>
            ) : (
              <Disclosure visibility={visibility} stage={stage.kind}>
                <div className={stage.kind === "intro" ? "mt-14" : undefined}>
                  {items}
                </div>
              </Disclosure>
            )}
            {stage.kind === "intro" ? <Curriculum unit={unit} /> : null}
            {stage.kind === "assessment" && pending ? (
              <p className="mt-10 flex items-center gap-3 rounded-xs border-2 border-dashed border-foreground px-4 py-3 font-ui text-ui">
                <span aria-hidden="true" className="font-display text-title-3">
                  ⊘
                </span>
                Sammanfattningen visas när du har svarat på alla uppgifter (
                {answered.size}/{checks}).
              </p>
            ) : null}
          </StageShell>
        )
      })}
    </div>
  )
}
