import { Markdown } from "@/registry/atlas/learning/markdown"
import type { TimelineItem } from "@/registry/atlas/learning/unit-types"

import { Eyebrow } from "@/registry/atlas/learning/items/learning-eyebrow"

/** `timeline`: dates in the margin, events on a ruled spine. */
export function LearningTimeline({ item }: { item: TimelineItem }) {
  return (
    <div>
      <Eyebrow>Tidslinje</Eyebrow>
      <ol className="relative ms-3 mt-5 border-s-2 border-foreground">
        {item.events.map((event, i) => (
          <li
            key={i}
            className="relative grid gap-1 ps-7 pb-7 last:pb-0 sm:grid-cols-[10rem_1fr] sm:gap-6"
          >
            <span
              aria-hidden="true"
              className="absolute -start-[7px] top-1.5 size-3 rounded-full border-2 border-foreground bg-background"
            />
            <span className="font-formula text-ui font-medium tabular-nums">
              {event.date}
            </span>
            <Markdown text={event.label} className="text-body-l" />
          </li>
        ))}
      </ol>
    </div>
  )
}
