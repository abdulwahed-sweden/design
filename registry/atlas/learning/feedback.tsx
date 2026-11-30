import * as React from "react"

import { cn } from "@/lib/utils"

export type FeedbackKind = "correct" | "incorrect" | "hint"

const defaults: Record<FeedbackKind, { glyph: string; label: string }> = {
  correct: { glyph: "✓", label: "Rätt" },
  incorrect: { glyph: "✕", label: "Inte riktigt" },
  hint: { glyph: "?", label: "Ledtråd" },
}

/**
 * Feedback without colour. Meaning is carried by shape, glyph AND words:
 * correct = inverted slab + ✓ + "Rätt"; incorrect = dashed 2px border + ✕ +
 * "Inte riktigt" + the explanation; hint = chalk surface + "Ledtråd".
 */
export function Feedback({
  kind,
  label,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { kind: FeedbackKind; label?: string }) {
  const { glyph, label: defaultLabel } = defaults[kind]
  return (
    <div
      data-slot="feedback"
      data-kind={kind}
      role={kind === "hint" ? undefined : "status"}
      className={cn(
        "flex gap-4 rounded-xs p-5",
        kind === "correct" && "ink-wipe bg-primary text-primary-foreground",
        kind === "incorrect" && "border-2 border-dashed border-foreground",
        kind === "hint" && "edge-top bg-muted text-foreground",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-11 shrink-0 items-center justify-center font-display text-[1.75rem] leading-none",
          kind === "incorrect" ? "rounded-full border-2 border-foreground" : "",
          kind === "hint" ? "rounded-full border border-foreground" : "",
          kind === "correct"
            ? "rounded-full border-2 border-primary-foreground"
            : ""
        )}
      >
        {glyph}
      </span>
      <div className="min-w-0 pt-1">
        <p className="font-ui text-ui font-semibold">{label ?? defaultLabel}</p>
        {children ? <div className="mt-1 text-body-l">{children}</div> : null}
      </div>
    </div>
  )
}
