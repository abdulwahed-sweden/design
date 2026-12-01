import { Markdown } from "@/registry/atlas/learning/markdown"
import type { MapItem } from "@/registry/atlas/learning/unit-types"

import { Eyebrow } from "@/registry/atlas/learning/items/learning-eyebrow"

/** `map`: the description carries the map; places are listed as a key. */
export function LearningMap({ item }: { item: MapItem }) {
  return (
    <figure
      data-subject="geography"
      className="material-chalk relative isolate overflow-hidden rounded-xs p-7 sm:p-9"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 mask-r-from-0% mask-r-to-60% opacity-60"
      >
        <div className="subject-pattern absolute inset-0" />
      </div>
      <Eyebrow>Karta</Eyebrow>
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
      {item.places.length ? (
        <ul aria-label="Platser" className="mt-6 flex flex-wrap gap-2">
          {item.places.map((place) => (
            <li
              key={place}
              className="rounded-xs border border-foreground px-2.5 py-1 font-ui text-caption font-medium"
            >
              <span aria-hidden="true">⌖ </span>
              {place}
            </li>
          ))}
        </ul>
      ) : null}
    </figure>
  )
}
