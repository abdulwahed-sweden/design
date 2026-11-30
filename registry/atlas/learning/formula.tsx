import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Mathematical notation in JetBrains Mono, at formula size (min 22px).
 * Always left-to-right, also inside right-to-left text.
 */
export function Formula({
  block = false,
  className,
  ...props
}: React.ComponentProps<"span"> & { block?: boolean }) {
  return (
    <span
      dir="ltr"
      data-slot="formula"
      className={cn(
        "font-formula text-formula font-medium tabular-nums [unicode-bidi:isolate]",
        block ? "block" : "inline-block",
        className
      )}
      {...props}
    />
  )
}

/** A stacked fraction. Screen readers get "n/d" (or `label`). */
export function Fraction({
  numerator,
  denominator,
  label,
  className,
}: {
  numerator: React.ReactNode
  denominator: React.ReactNode
  label?: string
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex flex-col items-center px-[0.15em] align-middle leading-none",
        className
      )}
    >
      <span className="sr-only">{label ?? `${numerator}/${denominator}`}</span>
      <span aria-hidden="true" className="px-[0.1em] pb-[0.12em]">
        {numerator}
      </span>
      <span
        aria-hidden="true"
        className="w-full border-t-[0.09em] border-current px-[0.1em] pt-[0.12em] text-center"
      >
        {denominator}
      </span>
    </span>
  )
}
