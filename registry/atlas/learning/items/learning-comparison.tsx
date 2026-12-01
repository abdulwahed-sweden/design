import { Markdown } from "@/registry/atlas/learning/markdown"
import type { ComparisonItem } from "@/registry/atlas/learning/unit-types"

import { Eyebrow } from "@/registry/atlas/learning/items/learning-eyebrow"

/** `comparison`: an editorial table; the first column reads as row labels. */
export function LearningComparison({ item }: { item: ComparisonItem }) {
  return (
    <div>
      <Eyebrow>Jämförelse</Eyebrow>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[32rem] border-collapse">
          <thead>
            <tr className="border-b-2 border-foreground">
              {item.columns.map((column, i) => (
                <th
                  key={i}
                  scope="col"
                  className="px-3 py-3 text-start align-bottom font-display text-title-3 font-normal first:ps-0"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {item.rows.map((row, r) => (
              <tr key={r} className="border-b border-rule">
                {row.map((cell, c) =>
                  c === 0 ? (
                    <th
                      key={c}
                      scope="row"
                      className="px-3 py-3 text-start align-top text-body font-bold first:ps-0"
                    >
                      <Markdown text={cell} inline />
                    </th>
                  ) : (
                    <td key={c} className="px-3 py-3 align-top text-body">
                      <Markdown text={cell} />
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
