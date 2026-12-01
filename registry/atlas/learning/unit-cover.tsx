import * as React from "react"

import { cn } from "@/lib/utils"
import { SubjectIcon } from "@/registry/atlas/icons/subject-icon"
import type { LearningUnit } from "@/registry/atlas/learning/unit-types"
import { CropMarks } from "@/registry/atlas/subject/crop-marks"
import { getSubject } from "@/registry/atlas/subject/subjects"

/** The title page of a LearningUnit: full-bleed ink slab, subject pattern, crop marks. */
export function UnitCover({
  unit,
  className,
}: {
  unit: LearningUnit
  className?: string
}) {
  const subject = getSubject(unit.subject)
  const words = unit.title.split(" ")
  const last = words.pop()
  const meta = [
    `åk ${unit.grade_span}`,
    unit.estimated_minutes ? `ca ${unit.estimated_minutes} min` : null,
    `${unit.stages.length} delar`,
    unit.status === "draft"
      ? "utkast"
      : unit.status === "deprecated"
        ? "utgått"
        : null,
  ].filter(Boolean)

  return (
    <section
      data-subject={unit.subject}
      aria-labelledby={`${unit.id}-title`}
      className={cn("material-ink relative isolate overflow-hidden", className)}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 mask-b-from-20% mask-b-to-95%"
      >
        <div className="subject-pattern absolute inset-0 [--pattern:var(--gray-800)]" />
      </div>
      {subject ? (
        <span
          aria-hidden="true"
          className="numeral-outline pointer-events-none absolute -end-[0.06em] -bottom-[0.22em] -z-10 text-[clamp(12rem,30vw,28rem)] leading-none tracking-[-0.04em] text-gray-700 select-none"
        >
          {subject.code}
        </span>
      ) : null}
      <CropMarks registration className="inset-4 sm:inset-6" />
      <div className="mx-auto flex min-h-[min(88svh,50rem)] max-w-6xl flex-col px-5 pt-14 pb-16 sm:px-8 sm:pt-20">
        <div className="flex items-center gap-4 font-ui text-caption font-medium tracking-[0.18em] uppercase">
          <SubjectIcon subject={unit.subject} size={40} label={subject?.name} />
          {subject ? (
            <span className="border-s border-rule ps-4">{subject.code}</span>
          ) : null}
          <span className="text-muted-foreground">
            {subject?.name} → {unit.area}
          </span>
        </div>
        <div className="mt-auto pt-24">
          <p className="mb-6 font-ui text-caption font-medium tracking-[0.18em] text-muted-foreground uppercase">
            {meta.join(" · ")}
          </p>
          <h1 id={`${unit.id}-title`} className="max-w-[12ch] text-display-2xl">
            {words.join(" ")} {last ? <em className="italic">{last}</em> : null}
          </h1>
          <div
            aria-hidden="true"
            className="ink-draw mt-10 h-px bg-foreground"
          />
          <div
            aria-hidden="true"
            className="mt-1 h-px bg-foreground opacity-40"
          />
          <p className="mt-3 font-formula text-caption text-muted-foreground">
            {unit.id} · v{unit.version}
          </p>
        </div>
      </div>
    </section>
  )
}
