import type { Metadata } from "next"

import { formatRatio, contrast } from "@/lib/contrast"
import { subjects } from "@/lib/subjects"
import { readScale } from "@/lib/tokens"
import { Halftone } from "@/registry/atlas/graphics/halftone"
import { SubjectIcon } from "@/registry/atlas/icons/subject-icon"
import { Definition } from "@/registry/atlas/learning/definition"
import { Feedback } from "@/registry/atlas/learning/feedback"
import { Formula, Fraction } from "@/registry/atlas/learning/formula"
import { Button } from "@/registry/atlas/ui/button"
import { Input } from "@/registry/atlas/ui/input"
import { Label } from "@/registry/atlas/ui/label"

export const metadata: Metadata = { title: "System" }

const families = [
  {
    role: "Display",
    name: "Instrument Serif",
    className: "font-display",
    sample: "Rubriker som syns på håll",
    note: "Omslag, enhetstitlar, jättesiffror. Kursiv för betoning.",
  },
  {
    role: "Text",
    name: "Atkinson Hyperlegible Next",
    className: "font-text",
    sample: "Lärtext som går att läsa länge",
    note: "All lärtext, förklaringar och frågor. Minst 18 px.",
  },
  {
    role: "UI",
    name: "Geist",
    className: "font-ui",
    sample: "Knappar, etiketter, navigering",
    note: "Allt som styr gränssnittet. 15 px, metadata 13 px.",
  },
  {
    role: "Formel",
    name: "JetBrains Mono",
    className: "font-formula",
    sample: "3/4 = 9/12 · x² + 1",
    note: "Formler, tal i övningar, id:n. Minst 22 px i lärtext.",
  },
]

const scale = [
  ["display-2xl", "160 / 0.85", "text-display-2xl", "Bråk"],
  ["display-xl", "112 / 0.9", "text-display-xl", "Kapitel"],
  ["display-l", "72 / 0.95", "text-display-l", "Likvärdiga"],
  ["title-1", "48 / 1.05", "text-title-1", "Vad betyder likvärdig?"],
  [
    "title-2",
    "34 / 1.15",
    "text-title-2 font-text font-bold",
    "Två snabba kontroller",
  ],
  [
    "title-3",
    "24 / 1.25",
    "text-title-3 font-text font-bold",
    "Förläng 1/2 så att nämnaren blir 8",
  ],
  [
    "body-l",
    "19 / 1.6",
    "text-body-l",
    "Dela nu varje bit i tre mindre, lika stora bitar.",
  ],
  [
    "body",
    "17 / 1.6",
    "text-body",
    "Två bråk är likvärdiga om de beskriver lika stor del av samma helhet.",
  ],
  [
    "formula",
    "24 / 1.4",
    "text-formula font-formula font-medium",
    "2 · 4 / 3 · 4 = 8/12",
  ],
  [
    "ui",
    "15 / 1.4",
    "text-ui font-ui font-medium",
    "Kontrollera · Ledtråd · Lämna in",
  ],
  [
    "caption",
    "13 / 1.45",
    "text-caption font-ui font-medium",
    "FIG. 1 · MATEMATIK → BRÅK",
  ],
] as const

const materials = [
  {
    name: "Papper",
    token: "paper",
    className: "material-paper",
    text: "Sidan. Varm, nästan vit.",
  },
  {
    name: "Krita",
    token: "chalk",
    className: "material-chalk",
    text: "Ljus sten. Ledtrådar och kort.",
  },
  {
    name: "Grafit",
    token: "graphite",
    className: "material-graphite",
    text: "Mörkgrått. Plåtar och bedömning.",
  },
  {
    name: "Bläck",
    token: "ink",
    className: "material-ink",
    text: "Nästan svart. Omslag och betoning.",
  },
] as const

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-ui text-caption font-medium tracking-[0.18em] text-muted-foreground uppercase">
      {children}
    </p>
  )
}

function Chapter({
  number,
  title,
  children,
  className,
}: {
  number: string
  title: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section aria-labelledby={`ch-${number}`} className={className}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="flex items-baseline gap-6 border-b border-foreground pb-4">
          <span
            aria-hidden="true"
            className="numeral-outline text-display-l leading-none"
          >
            {number}
          </span>
          <h2 id={`ch-${number}`} className="text-title-1">
            {title}
          </h2>
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}

export default function SystemPage() {
  const grays = readScale()
  const paper = grays[0]![1]
  const ink = grays[grays.length - 1]![1]

  return (
    <>
      <section className="material-ink relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-16 pb-20 sm:px-8 lg:grid-cols-[1fr_auto]">
          <div>
            <Eyebrow>Atlas · Specimen · bläck &amp; papper</Eyebrow>
            <h1 className="mt-6 max-w-[10ch] text-display-xl">
              Allt utom <em className="italic">färg.</em>
            </h1>
            <p className="mt-8 max-w-measure text-body-l text-muted-foreground">
              Fjorton gråtoner med en aning värme, fyra material, papperskorn,
              mönster, raster, inversion och linjer. Typografin bär resten.
            </p>
          </div>
          <p
            aria-hidden="true"
            className="font-display text-[clamp(10rem,26vw,22rem)] leading-[0.75] tracking-[-0.04em] select-none"
          >
            A<span className="italic">a</span>
          </p>
        </div>
        <Halftone
          width={1440}
          height={56}
          step={9}
          tone={(u) => u * u}
          className="block h-14 w-full text-gray-700"
          preserveAspectRatio="none"
        />
      </section>

      <Chapter number="01" title="Typsnitt">
        <div className="grid gap-px bg-foreground md:grid-cols-2">
          {families.map((f) => (
            <article key={f.name} className="bg-background p-8">
              <Eyebrow>{f.role}</Eyebrow>
              <p
                className={`${f.className} mt-5 text-[clamp(2.5rem,5vw,4rem)] leading-[1.05]`}
              >
                {f.sample}
              </p>
              <p className="mt-8 font-ui text-ui font-semibold">{f.name}</p>
              <p className="mt-1 text-body text-muted-foreground">{f.note}</p>
            </article>
          ))}
        </div>
        <p
          lang="ar"
          dir="rtl"
          className="material-chalk mt-px p-8 text-title-2"
        >
          الكسور المتكافئة · IBM Plex Sans Arabic
        </p>
      </Chapter>

      <Chapter number="02" title="Typskala" className="material-chalk">
        <ol>
          {scale.map(([token, metric, className, sample]) => (
            <li
              key={token}
              className="grid items-baseline gap-x-8 gap-y-2 border-t border-rule py-6 md:grid-cols-[11rem_1fr]"
            >
              <span className="font-formula text-caption text-muted-foreground">
                {token}
                <br />
                {metric}
              </span>
              <span className={`${className} min-w-0 break-words`}>
                {sample}
              </span>
            </li>
          ))}
        </ol>
      </Chapter>

      <Chapter number="03" title="Gråskala">
        <ol className="grid grid-cols-7 overflow-hidden rounded-xs sm:grid-cols-14">
          {grays.map(([token, hex]) => {
            const onPaper = contrast(hex, paper)
            const onInk = contrast(hex, ink)
            const light = onInk > onPaper
            return (
              <li
                key={token}
                className="flex h-56 flex-col justify-end p-2 sm:h-80"
                style={{
                  backgroundColor: `var(${token})`,
                  color: light ? "var(--gray-1000)" : "var(--gray-0)",
                }}
              >
                <span className="font-formula text-[0.8125rem] leading-tight">
                  {token.replace("--gray-", "")}
                </span>
                <span className="hidden font-formula text-[0.8125rem] leading-tight opacity-80 md:block">
                  {hex.slice(1)}
                </span>
              </li>
            )
          })}
        </ol>
        <div className="mt-8 overflow-x-auto border-t border-rule">
          <table className="w-full font-formula text-caption">
            <caption className="sr-only">
              Kontrast för varje gråton mot papper och bläck
            </caption>
            <thead className="text-muted-foreground">
              <tr>
                <th scope="col" className="py-2 pe-4 text-start font-normal">
                  token
                </th>
                <th scope="col" className="py-2 pe-4 text-start font-normal">
                  hex
                </th>
                <th scope="col" className="py-2 pe-4 text-start font-normal">
                  mot papper
                </th>
                <th scope="col" className="py-2 text-start font-normal">
                  mot bläck
                </th>
              </tr>
            </thead>
            <tbody>
              {grays.map(([token, hex]) => (
                <tr key={token} className="border-t border-rule">
                  <th
                    scope="row"
                    className="py-1.5 pe-4 text-start font-normal"
                  >
                    {token}
                  </th>
                  <td className="py-1.5 pe-4">{hex}</td>
                  <td className="py-1.5 pe-4">
                    {formatRatio(contrast(hex, paper))}
                  </td>
                  <td className="py-1.5">{formatRatio(contrast(hex, ink))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Chapter>

      <Chapter number="04" title="Material" className="material-chalk">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {materials.map((m) => (
            <article
              key={m.token}
              data-subject="history"
              className={`${m.className} edge-top relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-xs border p-6`}
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 -z-10 h-1/2 mask-b-from-0%"
              >
                <div className="subject-pattern absolute inset-0" />
              </div>
              <h3 className="text-display-l italic">{m.name}</h3>
              <p className="mt-2 font-formula text-caption text-muted-foreground">
                --{m.token}
              </p>
              <p className="mt-3 text-body">{m.text}</p>
            </article>
          ))}
        </div>
      </Chapter>

      <Chapter number="05" title="Mönster">
        <ul className="grid grid-cols-2 gap-px bg-foreground sm:grid-cols-4">
          {subjects.map((s) => (
            <li
              key={s.id}
              data-subject={s.id}
              className="relative isolate aspect-square bg-background p-4"
            >
              <div
                aria-hidden="true"
                className="subject-pattern absolute inset-0 -z-10 [--pattern:var(--gray-400)]"
              />
              <span className="inline-flex items-center gap-2 bg-background px-2 py-1 font-ui text-caption font-medium">
                <SubjectIcon subject={s.id} size={16} />
                {s.name}
              </span>
            </li>
          ))}
        </ul>
      </Chapter>

      <Chapter
        number="06"
        title="Återkoppling utan färg"
        className="material-chalk"
      >
        <div className="grid gap-4 lg:grid-cols-3">
          <Feedback kind="correct">1 · 4 = 4 och 2 · 4 = 8.</Feedback>
          <Feedback kind="incorrect">
            Du har lagt till 6, men då ändras värdet. Multiplicera i stället.
          </Feedback>
          <Feedback kind="hint">
            Med vilket tal multiplicerar du 2 för att få 8?
          </Feedback>
        </div>
        <p className="mt-6 max-w-measure text-body text-muted-foreground">
          Betydelsen bärs alltid av form, tecken och ord tillsammans, aldrig av
          ton ensam.
        </p>
      </Chapter>

      <Chapter number="07" title="Komponenter">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div className="flex flex-wrap gap-3">
              <Button>Kontrollera</Button>
              <Button variant="outline">Ledtråd</Button>
              <Button variant="secondary">Spara</Button>
              <Button variant="ghost">Hoppa över</Button>
            </div>
            <div className="grid max-w-sm gap-2">
              <Label htmlFor="sys-name">Ditt namn</Label>
              <Input id="sys-name" placeholder="Förnamn" />
            </div>
            <Formula block className="text-[clamp(2rem,4vw,3rem)]">
              <Fraction numerator="2 · 4" denominator="3 · 4" /> ={" "}
              <Fraction numerator={8} denominator={12} />
            </Formula>
          </div>
          <Definition term="Likvärdiga bråk">
            Två bråk är likvärdiga om de beskriver lika stor del av samma
            helhet.
          </Definition>
        </div>
      </Chapter>
    </>
  )
}
