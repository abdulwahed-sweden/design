import { Markdown } from "@/registry/atlas/learning/markdown"
import type { WorkedExampleItem } from "@/registry/atlas/learning/unit-types"

import { Eyebrow } from "@/registry/atlas/learning/items/learning-eyebrow"

/** `worked_example`: problem, steps numbered in the margin, answer under a double rule. */
export function LearningWorkedExample({ item }: { item: WorkedExampleItem }) {
  return (
    <div className="max-w-3xl">
      <Eyebrow>Exempel</Eyebrow>
      <Markdown
        text={item.problem}
        className="mt-3 font-text text-title-3 font-bold"
      />
      <ol className="mt-8">
        {item.steps.map((step, i) => (
          <li
            key={i}
            className="grid grid-cols-[3rem_1fr] gap-4 border-t border-rule py-5 sm:grid-cols-[4.5rem_1fr]"
          >
            <span
              aria-hidden="true"
              className="font-display text-title-1 leading-none text-muted-foreground tabular-nums"
            >
              {i + 1}
            </span>
            <Markdown text={step} className="min-w-0 text-body-l" />
          </li>
        ))}
      </ol>
      <div className="grid grid-cols-[3rem_1fr] gap-4 border-t-[3px] border-double border-foreground pt-5 sm:grid-cols-[4.5rem_1fr]">
        <span className="pt-1.5 font-ui text-caption font-semibold tracking-[0.18em] uppercase">
          Svar
        </span>
        <Markdown text={item.answer} className="text-body-l font-bold" />
      </div>
    </div>
  )
}
