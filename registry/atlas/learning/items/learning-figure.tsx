import { Markdown } from "@/registry/atlas/learning/markdown"
import type { FigureItem } from "@/registry/atlas/learning/unit-types"

import { Eyebrow } from "@/registry/atlas/learning/items/learning-eyebrow"

/**
 * `figure`: the text description is the figure. An optional asset is shown
 * in grayscale above it; without one, the description stands on an
 * engraved plate.
 */
export function LearningFigure({
  item,
  label = "Bild",
}: {
  item: FigureItem
  label?: string
}) {
  return (
    <figure className="material-graphite relative rounded-xs p-7 sm:p-9">
      <span
        aria-hidden="true"
        className="absolute inset-3 border border-current opacity-20"
      />
      <Eyebrow>{label}</Eyebrow>
      {item.asset ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.asset} alt="" className="mt-4 w-full rounded-xs" />
      ) : null}
      <figcaption className="mt-4">
        <Markdown
          text={item.description}
          className="max-w-measure text-body-l"
        />
      </figcaption>
    </figure>
  )
}
