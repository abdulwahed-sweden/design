import * as React from "react"

import { cn } from "@/lib/utils"
import {
  SubjectIcon,
  type SubjectIconName,
} from "@/registry/atlas/icons/subject-icon"
import { CropMarks } from "@/registry/atlas/subject/crop-marks"

export type SubjectCoverProps = React.ComponentProps<"article"> & {
  /** Subject id. Sets data-subject, which selects the subject pattern. */
  subject: SubjectIconName
  /** Subject name, e.g. "Matematik". */
  name: string
  /** Skolverket subject code, e.g. "MA". */
  code?: string
  /** Typographic mark, e.g. "a² + b² = c²". */
  mark?: string
  /** Optional numeral printed as an outlined knockout (volume, chapter). */
  numeral?: string
  /** The cover's material. Patterns are tone-on-tone on any of them. */
  material?: "ink" | "graphite" | "chalk" | "paper"
  headingLevel?: 2 | 3 | 4
}

/**
 * A subject cover, printed-book style. Identity comes from pattern, icon and
 * typographic mark, never colour. The pattern fades out before the text band,
 * so no text sits on it.
 */
export function SubjectCover({
  subject,
  name,
  code,
  mark,
  numeral,
  material = "ink",
  headingLevel = 3,
  className,
  children,
  ...props
}: SubjectCoverProps) {
  const Heading = `h${headingLevel}` as const
  return (
    <article
      data-subject={subject}
      data-slot="subject-cover"
      className={cn(
        `material-${material}`,
        "relative isolate flex aspect-[3/4] flex-col overflow-hidden rounded-xs p-6",
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 mask-b-from-35% mask-b-to-70%"
      >
        <div className="subject-pattern absolute inset-0" />
      </div>
      <CropMarks />
      <div className="flex items-start justify-between gap-3 ps-2 pt-2">
        <SubjectIcon subject={subject} size={44} />
        {code ? (
          <span className="pe-2 font-ui text-caption font-semibold tracking-[0.18em]">
            {code}
          </span>
        ) : null}
      </div>
      {numeral ? (
        <span
          aria-hidden="true"
          className="numeral-outline pointer-events-none absolute end-6 top-16 text-display-l leading-none opacity-70"
        >
          {numeral}
        </span>
      ) : null}
      <div className="mt-auto space-y-2 px-2 pb-1">
        {mark ? (
          <p
            aria-hidden="true"
            className="border-t border-rule pt-2 font-formula text-caption text-muted-foreground"
          >
            {mark}
          </p>
        ) : null}
        <Heading
          className={cn(
            "font-display leading-none [overflow-wrap:anywhere] hyphens-auto",
            name.length > 16 ? "text-title-2" : "text-title-1"
          )}
        >
          {name}
        </Heading>
      </div>
      {children}
    </article>
  )
}
