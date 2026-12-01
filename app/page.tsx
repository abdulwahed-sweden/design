import Link from "next/link"

import { getUnit } from "@/lib/units"
import { UnitCover } from "@/registry/atlas/learning/unit-cover"
import { UnitRenderer } from "@/registry/atlas/learning/unit-renderer"

const UNIT = "ma.brak.likvardiga"

/** The homepage is one LearningUnit, rendered from fixtures/units — no lesson markup here. */
export default function LessonPage() {
  const unit = getUnit(UNIT)!
  return (
    <>
      <UnitCover unit={unit} />
      <UnitRenderer unit={unit} mode="learn" />
      <section className="material-chalk border-t border-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-6 px-5 py-14 sm:px-8 lg:ps-28">
          <p className="max-w-[24ch] font-display text-title-1 italic">
            Samma kontrakt, fem ämnen. Lektionen ovan är bara data.
          </p>
          <Link
            href={`/units/${UNIT}/`}
            className="rounded-xs border border-foreground px-4 py-2.5 font-ui text-ui font-medium transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Alla enheter och lägen →
          </Link>
        </div>
      </section>
    </>
  )
}
