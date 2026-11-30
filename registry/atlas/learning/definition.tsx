import * as React from "react"

import { cn } from "@/lib/utils"

/** A definition in a ruled box: double rule above, hairline below. */
export function Definition({
  term,
  label = "Definition",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"aside">, "title"> & {
  term: React.ReactNode
  label?: string
}) {
  return (
    <aside
      data-slot="definition"
      className={cn(
        "border-t-[3px] border-b border-double border-foreground py-6",
        className
      )}
      {...props}
    >
      <p className="font-ui text-caption font-medium tracking-[0.18em] text-muted-foreground uppercase">
        {label}
      </p>
      <p className="mt-3 font-display text-title-2 font-normal">{term}</p>
      <div className="mt-3 max-w-measure text-body-l">{children}</div>
    </aside>
  )
}
