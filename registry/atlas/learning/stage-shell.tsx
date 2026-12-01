import * as React from "react"

import { cn } from "@/lib/utils"
import {
  stageLabels,
  stageNumber,
  stageQuestions,
  type Stage,
} from "@/registry/atlas/learning/stages"

export type StageShellProps = Omit<React.ComponentProps<"section">, "title"> & {
  stage: Stage
  /** The stage heading. Default: the question the stage answers. */
  title?: React.ReactNode
  /** Override the stage label (default: Swedish). */
  label?: string
  /** Material of the whole stage band. */
  material?: "paper" | "chalk" | "graphite" | "ink"
}

/**
 * One Stage of a LearningUnit: a full-width band with its giant outlined
 * stage numeral, label, title and a ruled header that draws in.
 * Presentation only: it holds no progress or learner state.
 */
export function StageShell({
  stage,
  title,
  label,
  material = "paper",
  className,
  children,
  ...props
}: StageShellProps) {
  const number = stageNumber(stage)
  const headingId = `stage-${stage}-title`
  return (
    <section
      id={`stage-${stage}`}
      data-stage={stage}
      aria-labelledby={headingId}
      className={cn(`material-${material}`, "scroll-mt-20", className)}
      {...props}
    >
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-20 sm:px-8 lg:ps-28">
        <header className="relative">
          <span
            aria-hidden="true"
            className="numeral-outline pointer-events-none block text-display-2xl leading-[0.8] select-none"
          >
            {number}
          </span>
          <div className="mt-6 flex items-baseline gap-4">
            <span className="font-ui text-caption font-medium tracking-[0.18em] text-muted-foreground uppercase">
              {number} · {label ?? stageLabels[stage]}
            </span>
            <span
              aria-hidden="true"
              className="ink-draw h-px flex-1 bg-foreground"
            />
          </div>
          <h2 id={headingId} className="mt-5 max-w-[22ch] text-title-1">
            {title ?? stageQuestions[stage]}
          </h2>
        </header>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}
