import { Markdown } from "@/registry/atlas/learning/markdown"
import type { KeyPointItem } from "@/registry/atlas/learning/unit-types"

/** `key_point`: one thing to remember, set large in the margin of a hairline rule. */
export function LearningKeyPoint({ item }: { item: KeyPointItem }) {
  return (
    <div className="flex gap-4 border-s-2 border-foreground ps-5">
      <Markdown
        text={item.body}
        className="max-w-[34ch] font-display text-title-2 italic [&_strong]:font-normal [&_strong]:not-italic"
      />
    </div>
  )
}
