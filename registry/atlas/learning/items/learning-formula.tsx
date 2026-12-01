import katex from "katex"

import { Markdown } from "@/registry/atlas/learning/markdown"
import type { FormulaItem } from "@/registry/atlas/learning/unit-types"

/**
 * `formula`: LaTeX typeset by KaTeX in currentColor (monochrome). Screen
 * readers get the unit's `spoken` text; the typeset math is hidden from them.
 */
export function LearningFormula({ item }: { item: FormulaItem }) {
  const html = katex.renderToString(item.latex, {
    displayMode: true,
    output: "html",
    throwOnError: false,
    errorColor: "currentColor",
    strict: "ignore",
  })
  return (
    <figure className="space-y-3">
      <div
        role="math"
        aria-label={item.spoken}
        className="overflow-x-auto py-2 text-formula"
      >
        <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
      {item.legend ? (
        <figcaption className="max-w-measure border-s-2 border-rule ps-4 text-body">
          <Markdown text={item.legend} />
        </figcaption>
      ) : null}
    </figure>
  )
}
