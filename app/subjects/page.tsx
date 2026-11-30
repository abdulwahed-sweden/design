import type { Metadata } from "next"

import { subjects } from "@/lib/subjects"
import { SubjectCover } from "@/registry/atlas/subject/subject-cover"

export const metadata: Metadata = { title: "Ämnen" }

export default function SubjectsPage() {
  return (
    <>
      <section className="material-paper border-b border-foreground">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-12 sm:px-8">
          <p className="font-ui text-caption font-medium tracking-[0.18em] text-muted-foreground uppercase">
            Sexton ämnen · en serie
          </p>
          <h1 className="mt-4 max-w-[12ch] text-display-xl">
            Ingen färg. <em className="italic">Ändå</em> omisskännliga.
          </h1>
          <p className="mt-6 max-w-measure text-body-l text-muted-foreground">
            Varje ämne känns igen på tre saker: ett mönster, en ikon och ett
            typografiskt märke. Mönstren är genererade, går att upprepa och
            trycks ton i ton.
          </p>
        </div>
      </section>
      <section aria-label="Ämnesomslag" className="material-chalk">
        <ol className="mx-auto grid max-w-6xl gap-x-5 gap-y-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {subjects.map((s, i) => (
            <li key={s.id}>
              <SubjectCover
                subject={s.id}
                name={s.name}
                code={s.code}
                mark={s.mark}
                numeral={String(i + 1).padStart(2, "0")}
                headingLevel={2}
              />
              <p className="mt-3 flex justify-between font-formula text-caption text-muted-foreground">
                <span>{s.id}</span>
                <span>Vol. {String(i + 1).padStart(2, "0")}</span>
              </p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
