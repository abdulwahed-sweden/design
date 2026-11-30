import * as React from "react"

import { cn } from "@/lib/utils"
import type { SubjectIconName } from "@/registry/atlas/icons/subject-icon"
import { CropMarks } from "@/registry/atlas/subject/crop-marks"

/**
 * "Kom ihåg": the summary of a LearningUnit on an ink slab, designed to be
 * worth a screenshot. The subject pattern sits only in the top band.
 */
export function SummaryCard({
  subject,
  title = "Kom ihåg",
  eyebrow,
  feature,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"article">, "title"> & {
  subject?: SubjectIconName
  title?: React.ReactNode
  eyebrow?: React.ReactNode
  /** One large statement or formula, set like a poster. */
  feature?: React.ReactNode
}) {
  return (
    <article
      data-slot="summary-card"
      data-subject={subject}
      className={cn(
        "material-ink relative isolate overflow-hidden rounded-xs",
        className
      )}
      {...props}
    >
      {subject ? (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-56 mask-b-from-10%"
        >
          <div className="subject-pattern absolute inset-0" />
        </div>
      ) : null}
      <CropMarks registration />
      <div className="relative px-7 pt-14 pb-10 sm:px-12 sm:pt-20 sm:pb-14">
        {eyebrow ? (
          <p className="font-ui text-caption font-medium tracking-[0.18em] text-muted-foreground uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h3 className="mt-3 font-display text-display-l italic">{title}</h3>
        {feature ? (
          <div className="mt-8 border-y border-rule py-8 text-center">
            {feature}
          </div>
        ) : null}
        <div className="mt-8 [&_li]:border-t [&_li]:border-rule [&_li]:py-4 [&_li]:text-body-l [&_li:first-child]:border-t-0">
          {children}
        </div>
      </div>
    </article>
  )
}
