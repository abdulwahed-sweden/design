import { Definition } from "@/registry/atlas/learning/definition"
import { Formula, Fraction } from "@/registry/atlas/learning/formula"
import { StageRail } from "@/registry/atlas/learning/stage-rail"
import { StageShell } from "@/registry/atlas/learning/stage-shell"
import { SummaryCard } from "@/registry/atlas/learning/summary-card"
import { WorkedExample } from "@/registry/atlas/learning/worked-example"
import { CropMarks } from "@/registry/atlas/subject/crop-marks"

import { Assessment } from "./_lesson/assessment"
import { FractionBar } from "./_lesson/fraction-bar"
import { LessonCover } from "./_lesson/hero"
import { Practice } from "./_lesson/practice"
import { LessonProgress } from "./_lesson/progress"

const signs = [
  "Du kan visa med en bild att två bråk täcker lika stor del av en helhet.",
  "Du kan förlänga och förkorta ett bråk.",
  "Du kan förklara varför täljare och nämnare måste ändras med samma tal.",
]

const checks = [
  {
    question: (
      <>
        Vad betyder nämnaren <Formula>4</Formula> i{" "}
        <Formula>
          <Fraction numerator={3} denominator={4} />
        </Formula>
        ?
      </>
    ),
    answer: "Att helheten är delad i fyra lika stora delar.",
  },
  {
    question: (
      <>
        Vilket är störst:{" "}
        <Formula>
          <Fraction numerator={1} denominator={2} />
        </Formula>{" "}
        eller{" "}
        <Formula>
          <Fraction numerator={1} denominator={4} />
        </Formula>
        ?
      </>
    ),
    answer: "1/2. Färre delar av samma helhet betyder större delar.",
  },
]

export default function LessonPage() {
  return (
    <LessonProgress>
      <LessonCover />

      <div className="relative">
        <div className="sticky top-14 z-30 border-b border-foreground bg-background/95 px-5 py-2 backdrop-blur-sm lg:hidden">
          <StageRail className="[scrollbar-width:none] overflow-x-auto" />
        </div>
        <div className="pointer-events-none absolute inset-y-0 start-5 z-30 hidden lg:block">
          <div className="material-paper pointer-events-auto sticky top-[calc(50vh-9rem)] rounded-xs border border-foreground p-1">
            <StageRail />
          </div>
        </div>

        <StageShell
          stage="intro"
          title={<>Vad ska du kunna efter lektionen?</>}
        >
          <p className="max-w-[18ch] font-display text-display-l italic">
            Förklara varför{" "}
            <Formula className="text-[0.8em] not-italic">3/4</Formula> och{" "}
            <Formula className="text-[0.8em] not-italic">9/12</Formula> är lika
            stora, och hitta fler bråk som är det.
          </p>
          <div className="mt-16 grid gap-8 lg:grid-cols-[14rem_1fr]">
            <h3 className="font-ui text-caption font-semibold tracking-[0.18em] uppercase">
              Tecken på förståelse
            </h3>
            <ol className="border-t-[3px] border-double border-foreground">
              {signs.map((sign, i) => (
                <li
                  key={sign}
                  className="grid grid-cols-[3rem_1fr] border-b border-rule py-5 text-body-l"
                >
                  <span className="pt-0.5 font-formula text-[0.9rem] text-muted-foreground">
                    0{i + 1}
                  </span>
                  {sign}
                </li>
              ))}
            </ol>
          </div>
        </StageShell>

        <StageShell
          stage="prerequisites"
          title="Två snabba kontroller först"
          material="chalk"
        >
          <div className="grid gap-5 md:grid-cols-2">
            {checks.map((check, i) => (
              <details
                key={i}
                className="material-paper edge-top group rounded-xs border p-7 open:border-foreground"
              >
                <summary className="cursor-pointer list-none">
                  <span className="font-ui text-caption font-medium tracking-[0.18em] text-muted-foreground uppercase">
                    Kontroll {i + 1}
                  </span>
                  <span className="mt-3 block text-title-3 font-bold">
                    {check.question}
                  </span>
                  <span className="mt-6 inline-flex items-center gap-2 font-ui text-ui font-medium underline decoration-1 underline-offset-4 group-open:hidden">
                    Visa svaret
                  </span>
                </summary>
                <p className="mt-6 border-t border-foreground pt-4 text-body-l">
                  {check.answer}
                </p>
              </details>
            ))}
          </div>
        </StageShell>

        <StageShell
          stage="explanation"
          title={<>Dela fjärdedelarna en gång till</>}
        >
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="max-w-measure space-y-5 text-body-l">
              <p>
                Tänk dig en chokladkaka som är delad i fyra lika stora bitar. Du
                äter tre av dem: du har ätit{" "}
                <Formula>
                  <Fraction numerator={3} denominator={4} />
                </Formula>{" "}
                av kakan.
              </p>
              <p>
                Dela nu varje bit i tre mindre, lika stora bitar. Kakan har då 4
                · 3 = 12 bitar, och det du har ätit är 3 · 3 = 9 av dem. Du har
                inte ätit mer eller mindre än förut, bara räknat i mindre bitar.
              </p>
              <p className="border-s-2 border-foreground ps-5 font-display text-title-2 italic">
                Samma mängd choklad, två namn: tre fjärdedelar och nio
                tolftedelar.
              </p>
            </div>
            <figure className="material-graphite relative rounded-xs p-8 sm:p-10">
              <CropMarks />
              <div className="space-y-8">
                <div>
                  <figcaption className="mb-3 flex justify-between font-ui text-caption font-medium tracking-[0.18em] text-muted-foreground uppercase">
                    <span>Fjärdedelar</span>
                    <Formula className="text-ui">3/4</Formula>
                  </figcaption>
                  <FractionBar
                    parts={4}
                    filled={3}
                    label="En kaka i fyra delar, tre skuggade"
                  />
                </div>
                <div>
                  <div className="mb-3 flex justify-between font-ui text-caption font-medium tracking-[0.18em] text-muted-foreground uppercase">
                    <span>Tolftedelar</span>
                    <Formula className="text-ui">9/12</Formula>
                  </div>
                  <FractionBar
                    parts={12}
                    filled={9}
                    label="Samma kaka i tolv delar, nio skuggade"
                  />
                </div>
                <p className="border-t border-rule pt-4 font-ui text-caption text-muted-foreground">
                  Fig. 1. Den skuggade delen är lika stor i båda raderna.
                </p>
              </div>
            </figure>
          </div>
          <Definition term="Likvärdiga bråk" className="mt-16">
            Två bråk är likvärdiga om de beskriver lika stor del av samma
            helhet. Du får ett likvärdigt bråk genom att multiplicera (förlänga)
            eller dividera (förkorta) täljaren och nämnaren med samma tal.
          </Definition>
        </StageShell>

        <StageShell stage="example" title="Är 2/3 och 8/12 likvärdiga?">
          <WorkedExample
            problem={
              <>
                Avgör om{" "}
                <Formula>
                  <Fraction numerator={2} denominator={3} />
                </Formula>{" "}
                och{" "}
                <Formula>
                  <Fraction numerator={8} denominator={12} />
                </Formula>{" "}
                är likvärdiga.
              </>
            }
            steps={[
              <>
                Jämför nämnarna. <Formula>3 · 4 = 12</Formula>, så nämnaren har
                multiplicerats med 4.
              </>,
              <>
                Förläng <Formula>2/3</Formula> med 4:{" "}
                <Formula>
                  <Fraction numerator="2 · 4" denominator="3 · 4" /> ={" "}
                  <Fraction numerator={8} denominator={12} />
                </Formula>
              </>,
              <>
                Täljarna blir också lika: 8 och 8. Bråken beskriver samma del.
              </>,
            ]}
            answer={
              <>
                Ja.{" "}
                <Formula>
                  <Fraction numerator={2} denominator={3} /> ={" "}
                  <Fraction numerator={8} denominator={12} />
                </Formula>
              </>
            }
          />
        </StageShell>

        <StageShell stage="practice" title="Nu är det din tur" material="chalk">
          <Practice />
        </StageShell>

        <StageShell
          stage="assessment"
          title="Visa vad du kan"
          material="graphite"
        >
          <Assessment />
        </StageShell>

        <StageShell stage="summary" title="Det viktigaste på ett kort">
          <div className="grid items-start gap-12 lg:grid-cols-[1.3fr_1fr]">
            <SummaryCard
              subject="mathematics"
              eyebrow="Matematik · Bråk"
              feature={
                <Formula className="text-[clamp(2.25rem,6vw,4.5rem)]">
                  <Fraction numerator={3} denominator={4} /> ={" "}
                  <Fraction numerator={9} denominator={12} />
                </Formula>
              }
            >
              <ul>
                <li>
                  Förläng: multiplicera täljaren och nämnaren med samma tal.
                </li>
                <li>Förkorta: dividera täljaren och nämnaren med samma tal.</li>
                <li>
                  Likvärdiga bråk beskriver lika stor del av samma helhet.
                </li>
                <li>
                  Addera aldrig samma tal till täljare och nämnare. Då ändras
                  värdet.
                </li>
              </ul>
            </SummaryCard>
            <aside className="space-y-6 lg:pt-10">
              <p className="font-display text-title-1 italic">
                Ta en skärmbild av kortet. Det är allt du behöver komma ihåg.
              </p>
              <p className="max-w-measure text-body-l text-muted-foreground">
                Nästa gång: jämföra bråk med olika nämnare, med samma idé. Gör
                nämnarna lika genom att förlänga.
              </p>
            </aside>
          </div>
        </StageShell>
      </div>

      <section
        aria-labelledby="rtl-title"
        className="material-chalk border-t border-foreground"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:ps-28">
          <h2
            id="rtl-title"
            className="font-ui text-caption font-medium tracking-[0.18em] text-muted-foreground uppercase"
          >
            Samma introduktion på arabiska · höger till vänster
          </h2>
          <div
            dir="rtl"
            lang="ar"
            className="material-paper edge-top mt-6 rounded-xs border p-8 sm:p-12"
          >
            <div className="flex items-baseline gap-4">
              <span className="font-ui text-caption font-medium text-muted-foreground">
                ٠١ · مقدمة
              </span>
              <span
                aria-hidden="true"
                className="ink-draw h-px flex-1 bg-foreground"
              />
            </div>
            <h3 className="mt-5 text-title-1 font-bold">الكسور المتكافئة</h3>
            <p className="mt-6 max-w-[30ch] text-title-2">
              أن تستطيع أن تشرح لماذا <Formula>3/4</Formula> و
              <Formula>9/12</Formula> متساويان، وأن تجد كسورًا أخرى مكافئة لهما.
            </p>
            <h4 className="mt-10 font-ui text-caption font-semibold">
              علامات الفهم
            </h4>
            <ol className="mt-3 border-t-[3px] border-double border-foreground">
              {[
                "تستطيع أن تُظهر برسم أن كسرين يغطيان الجزء نفسه من الكل.",
                "تستطيع توسيع الكسر واختصاره.",
                "تستطيع أن تشرح لماذا يجب تغيير البسط والمقام بالعدد نفسه.",
              ].map((sign, i) => (
                <li
                  key={sign}
                  className="grid grid-cols-[3rem_1fr] border-b border-rule py-4 text-body-l"
                >
                  <span className="font-formula text-[0.9rem] text-muted-foreground">
                    0{i + 1}
                  </span>
                  {sign}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </LessonProgress>
  )
}
