import { Markdown } from "@/registry/atlas/learning/markdown"
import type { DefinitionItem } from "@/registry/atlas/learning/unit-types"

import { Eyebrow } from "@/registry/atlas/learning/items/learning-eyebrow"

/** `definition`: a ruled box, double rule above, hairline below. */
export function LearningDefinition({ item }: { item: DefinitionItem }) {
  return (
    <aside className="border-t-[3px] border-b border-double border-foreground py-6">
      <Eyebrow>Definition</Eyebrow>
      <p className="mt-3 font-display text-title-2">{item.term}</p>
      <Markdown text={item.body} className="mt-3 max-w-measure text-body-l" />
    </aside>
  )
}
