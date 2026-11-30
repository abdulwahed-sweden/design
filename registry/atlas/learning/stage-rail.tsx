"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import {
  stageLabels,
  stageNumber,
  stages,
  type Stage,
} from "@/registry/atlas/learning/stages"

/**
 * Sticky rail 01–07 showing where the reader is. The current stage is
 * inverted (an ink slab on paper, a paper slab on ink). Follows the
 * StageShell sections on the page by their ids.
 */
export function StageRail({
  labels = stageLabels,
  className,
  "aria-label": ariaLabel = "Lektionens delar",
}: {
  labels?: Record<Stage, string>
  className?: string
  "aria-label"?: string
}) {
  const [current, setCurrent] = React.useState<Stage>("intro")

  React.useEffect(() => {
    const sections = stages
      .map((s) => document.getElementById(`stage-${s}`))
      .filter((el): el is HTMLElement => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          )[0]
        const stage = visible?.target.getAttribute("data-stage") as Stage | null
        if (stage) setCurrent(stage)
      },
      { rootMargin: "-30% 0px -60% 0px" }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <nav aria-label={ariaLabel} className={cn("font-ui", className)}>
      <ol className="flex gap-1 lg:flex-col">
        {stages.map((stage) => {
          const active = stage === current
          return (
            <li key={stage}>
              <a
                href={`#stage-${stage}`}
                aria-current={active ? "step" : undefined}
                title={labels[stage]}
                className={cn(
                  "flex h-9 min-w-9 items-center justify-center gap-2 rounded-xs px-2 text-caption font-medium tabular-nums transition-colors",
                  "focus-visible:outline-2 focus-visible:outline-offset-2",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                {stageNumber(stage)}
                <span className="sr-only">{labels[stage]}</span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
