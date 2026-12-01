import { Markdown } from "@/registry/atlas/learning/markdown"
import type { ExperimentItem } from "@/registry/atlas/learning/unit-types"

import { Eyebrow } from "@/registry/atlas/learning/items/learning-eyebrow"

/** `experiment`: materials, numbered steps, a safety note (dashed), what to observe (inverted). */
export function LearningExperiment({ item }: { item: ExperimentItem }) {
  return (
    <article className="edge-top rounded-xs border bg-card p-6 sm:p-9">
      <Eyebrow>Experiment</Eyebrow>
      <div className="mt-6 grid gap-10 lg:grid-cols-[16rem_1fr]">
        <div>
          <h4 className="font-ui text-ui font-semibold">Material</h4>
          <ul className="mt-3">
            {item.materials.map((m) => (
              <li
                key={m}
                className="flex gap-3 border-t border-rule py-2 text-body"
              >
                <span aria-hidden="true" className="font-formula">
                  □
                </span>
                {m}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-ui text-ui font-semibold">Gör så här</h4>
          <ol className="mt-3">
            {item.steps.map((step, i) => (
              <li
                key={i}
                className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-rule py-3"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-title-2 leading-none text-muted-foreground"
                >
                  {i + 1}
                </span>
                <Markdown text={step} className="text-body-l" />
              </li>
            ))}
          </ol>
        </div>
      </div>
      {item.safety ? (
        <div
          role="note"
          className="mt-8 flex gap-4 rounded-xs border-2 border-dashed border-foreground p-4"
        >
          <span
            aria-hidden="true"
            className="font-display text-title-2 leading-none"
          >
            !
          </span>
          <div>
            <p className="font-ui text-ui font-semibold">Säkerhet</p>
            <Markdown text={item.safety} className="mt-1 text-body" />
          </div>
        </div>
      ) : null}
      <div className="mt-4 rounded-xs bg-primary p-5 text-primary-foreground">
        <p className="font-ui text-ui font-semibold">Titta efter</p>
        <Markdown text={item.observe} className="mt-1 text-body-l" />
      </div>
    </article>
  )
}
