import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Printer's crop marks in the four corners and an optional registration mark.
 * Decorative only. Place inside a positioned container.
 */
export function CropMarks({
  registration = false,
  className,
}: {
  registration?: boolean
  className?: string
}) {
  const corner = "absolute size-3.5 border-current"
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-3 opacity-60",
        className
      )}
    >
      <span className={cn(corner, "start-0 top-0 border-s border-t")} />
      <span className={cn(corner, "end-0 top-0 border-e border-t")} />
      <span className={cn(corner, "start-0 bottom-0 border-s border-b")} />
      <span className={cn(corner, "end-0 bottom-0 border-e border-b")} />
      {registration ? (
        <span className="absolute inset-x-0 top-0 mx-auto size-3.5 rounded-full border border-current">
          <span className="absolute start-1/2 top-[-3px] h-[calc(100%+6px)] border-s border-current" />
          <span className="absolute start-[-3px] top-1/2 w-[calc(100%+6px)] border-t border-current" />
        </span>
      ) : null}
    </div>
  )
}
