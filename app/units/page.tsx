import type { Metadata } from "next"
import Link from "next/link"

import { getUnits } from "@/lib/units"
import { getSubject } from "@/registry/atlas/subject/subjects"
import { SubjectCover } from "@/registry/atlas/subject/subject-cover"

export const metadata: Metadata = { title: "Enheter" }

export default function UnitsPage() {
  const units = getUnits()
  return (
    <>
      <section className="material-paper border-b border-foreground">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-12 sm:px-8">
          <p className="font-ui text-caption font-medium tracking-[0.18em] text-muted-foreground uppercase">
            LearningUnit · {units.length} referensenheter
          </p>
          <h1 className="mt-4 max-w-[14ch] text-display-xl">
            Ett kontrakt. <em className="italic">Fem</em> ämnen.
          </h1>
          <p className="mt-6 max-w-measure text-body-l text-muted-foreground">
            Varje enhet är ren data: ett mål, sju steg och tolv sorters
            innehåll. Samma komponenter visar matematik, fysik, historia,
            svenska och bild, i fyra lägen och som Markdown.
          </p>
        </div>
      </section>
      <section aria-label="Enheter" className="material-chalk">
        <ol className="mx-auto grid max-w-6xl gap-x-5 gap-y-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {units.map((unit, i) => {
            const subject = getSubject(unit.subject)
            return (
              <li key={unit.id}>
                <Link
                  href={`/units/${unit.id}/`}
                  className="block rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <SubjectCover
                    subject={unit.subject}
                    name={unit.title}
                    code={subject?.code}
                    mark={`${unit.area} · åk ${unit.grade_span}`}
                    numeral={String(i + 1).padStart(2, "0")}
                    headingLevel={2}
                  />
                </Link>
                <p className="mt-3 flex justify-between gap-4 font-formula text-caption text-muted-foreground">
                  <span>{unit.id}</span>
                  <span>
                    {unit.status === "draft" ? "utkast" : unit.status}
                  </span>
                </p>
              </li>
            )
          })}
        </ol>
      </section>
    </>
  )
}
