import { Markdown } from "@/registry/atlas/learning/markdown"
import type { TextItem } from "@/registry/atlas/learning/unit-types"

/** `text`: learning prose at learning size, within the reading measure. */
export function LearningText({ item }: { item: TextItem }) {
  return <Markdown text={item.body} className="max-w-measure text-body-l" />
}
