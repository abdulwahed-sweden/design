import { SubjectIcon } from "@/registry/atlas/icons/subject-icon"
import { CropMarks } from "@/registry/atlas/subject/crop-marks"

export function LessonCover() {
  return (
    <section
      data-subject="mathematics"
      aria-labelledby="unit-title"
      className="material-ink relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 mask-b-from-20% mask-b-to-95%"
      >
        <div className="subject-pattern absolute inset-0 [--pattern:var(--gray-800)]" />
      </div>
      <span
        aria-hidden="true"
        className="numeral-outline pointer-events-none absolute -end-[0.04em] -bottom-[0.18em] -z-10 text-[clamp(14rem,36vw,34rem)] leading-none tracking-[-0.06em] text-gray-700 select-none"
      >
        3/4
      </span>
      <CropMarks registration className="inset-4 sm:inset-6" />
      <div className="mx-auto flex min-h-[min(100svh,56rem)] max-w-6xl flex-col px-5 pt-14 pb-16 sm:px-8 sm:pt-20">
        <div className="flex items-center gap-4 font-ui text-caption font-medium tracking-[0.18em] uppercase">
          <SubjectIcon subject="mathematics" size={40} label="Matematik" />
          <span className="border-s border-rule ps-4">MA</span>
          <span className="text-muted-foreground">Matematik → Bråk</span>
        </div>

        <div className="mt-auto pt-24">
          <p className="mb-6 font-ui text-caption font-medium tracking-[0.18em] text-muted-foreground uppercase">
            En lektion i sju delar · åk 4–6
          </p>
          <h1 id="unit-title" className="max-w-[9ch] text-display-2xl">
            Likvärdiga <em className="italic">bråk</em>
          </h1>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
            <p className="max-w-[24ch] font-display text-title-2 italic">
              Samma del av helheten. Olika namn.
            </p>
            <p
              className="font-formula text-formula text-muted-foreground"
              dir="ltr"
            >
              3/4 = 6/8 = 9/12
            </p>
          </div>
          <div
            aria-hidden="true"
            className="ink-draw mt-10 h-px bg-foreground"
          />
          <div
            aria-hidden="true"
            className="mt-1 h-px bg-foreground opacity-40"
          />
        </div>
      </div>
    </section>
  )
}
