import * as React from "react"

import { cn } from "@/lib/utils"

/** The small uppercase label above an item ("Definition", "Experiment", …). */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <p
      className={cn(
        "font-ui text-caption font-medium tracking-[0.18em] text-muted-foreground uppercase",
        className
      )}
    >
      {children}
    </p>
  )
}
