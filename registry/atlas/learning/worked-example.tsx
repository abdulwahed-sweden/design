import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * A worked example: the problem, then steps numbered in the margin, then
 * the answer under a double rule.
 */
export function WorkedExample({
  problem,
  steps,
  answer,
  label = "Exempel",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  problem: React.ReactNode
  steps: React.ReactNode[]
  answer: React.ReactNode
  label?: string
}) {
  return (
    <div
      data-slot="worked-example"
      className={cn("max-w-3xl", className)}
      {...props}
    >
      <p className="font-ui text-caption font-medium tracking-[0.18em] text-muted-foreground uppercase">
        {label}
      </p>
      <div className="mt-3 text-title-3 font-bold">{problem}</div>
      <ol className="mt-8">
        {steps.map((step, index) => (
          <li
            key={index}
            className="grid grid-cols-[3rem_1fr] gap-4 border-t border-rule py-5 sm:grid-cols-[4.5rem_1fr]"
          >
            <span
              aria-hidden="true"
              className="font-display text-title-1 leading-none text-muted-foreground tabular-nums"
            >
              {index + 1}
            </span>
            <div className="min-w-0 text-body-l">{step}</div>
          </li>
        ))}
      </ol>
      <div className="grid grid-cols-[3rem_1fr] gap-4 border-t-[3px] border-double border-foreground pt-5 sm:grid-cols-[4.5rem_1fr]">
        <span className="pt-1.5 font-ui text-caption font-semibold tracking-[0.18em] uppercase">
          Svar
        </span>
        <div className="text-body-l font-bold">{answer}</div>
      </div>
    </div>
  )
}
