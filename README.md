# Atlas: Ink & Paper

Atlas is SweetLearn's design system, published as a
[shadcn registry](https://ui.shadcn.com/docs/registry) and as plain CSS. It
looks like a printed textbook that came alive on screen: Swiss editorial
layout, letterpress, engraved plates.

**Zero hue.** Only black, white and a 14-step warm-neutral scale. Richness
comes from tonal range, four materials, paper grain, generated patterns,
halftone, inversion, hairline rules and extreme scale contrast.

Atlas is presentation only. It knows nothing about students, accounts,
curricula, progress, databases or AI.

Showcase and registry: <https://abdulwahed-sweden.github.io/design/>

- `/`: one learning unit, designed end to end (Matematik → Bråk → Likvärdiga bråk)
- `/subjects/`: sixteen subject covers, distinguishable without colour
- `/units/`: five reference LearningUnits (mathematics, physics, history,
  Swedish, art) in four session modes and as Markdown
- `/system/`: the specimen (type, scale, materials, patterns, the twelve item kinds)

## Install (React, shadcn registry)

```bash
R=https://abdulwahed-sweden.github.io/design/r

# Foundation: tokens, both modes, materials, grain, type scale, the five fonts
npx shadcn add $R/atlas-theme.json

# Components (each pulls in what it needs, including the theme)
npx shadcn add $R/stage-shell.json $R/exercise-card.json $R/summary-card.json
```

| Item               | Contents                                                                                      | Pulls in                            |
| ------------------ | --------------------------------------------------------------------------------------------- | ----------------------------------- |
| `atlas-theme`      | Neutral scale, paper/ink modes, materials, grain, type scale, motion, shadcn variable mapping | the five `atlas-font-*`             |
| `atlas-font-*`     | Instrument Serif, Atkinson Hyperlegible Next, Geist, JetBrains Mono, IBM Plex Sans Arabic     | –                                   |
| `subject-patterns` | Sixteen generated SVG patterns as `[data-subject]` mask variables + `subject-pattern` utility | `atlas-theme`                       |
| `subject-icon`     | `<SubjectIcon subject size label? />`, monochrome Phosphor duotone                            | –                                   |
| `subject-cover`    | `<SubjectCover subject name code? mark? numeral? material? />`, `<CropMarks />`               | `subject-icon`, `subject-patterns`  |
| `halftone`         | `<Halftone width height tone step? angle? />`                                                 | –                                   |
| `formula`          | `<Formula>`, `<Fraction numerator denominator />`                                             | `atlas-theme`                       |
| `definition`       | `<Definition term>` in a ruled box                                                            | `atlas-theme`                       |
| `feedback`         | `<Feedback kind="correct" \| "incorrect" \| "hint">`                                          | `atlas-theme`                       |
| `exercise-card`    | `<ExerciseCard number prompt status onCheck hint? correct? incorrect?>`                       | `feedback`, shadcn `button`         |
| `worked-example`   | `<WorkedExample problem steps answer />`                                                      | `formula`                           |
| `stage-shell`      | `<StageShell stage title>`, `<StageRail />`, `stages`                                         | `atlas-theme`                       |
| `summary-card`     | `<SummaryCard subject? feature?>` ("Kom ihåg")                                                | `subject-cover`, `subject-patterns` |

Items reference each other by absolute URL on the Pages host (the shadcn CLI
resolves bare names against its own registry). `scripts/build-tokens.ts`
writes them from `lib/site.ts`.

### Modes and materials

```tsx
<html data-mode="paper">           {/* or "ink"; default follows the system */}
<section className="material-ink"> {/* paper | chalk | graphite | ink */}
  <Button>Kontrollera</Button>     {/* inverts automatically inside ink */}
</section>
```

Each material re-points every semantic token, so text, cards, rules, inputs
and inversion stay correct inside it. In ink mode, paper and chalk turn into
their dark equivalents; graphite and ink stay.

### Type scale

`text-display-2xl` (160) · `display-xl` (112) · `display-l` (72) · `title-1`
(48) · `title-2` (34) · `title-3` (24) · `body-l` (19, min 18) · `body` (17) ·
`formula` (24, min 22) · `ui` (15) · `caption` (13). Fluid from 390px to 1440px;
desktop maxima shown. Sizes are in rem, so they follow the reader's
browser font-size setting (a 20px default makes 19px read as about 24px). Fonts: `font-display`, `font-text`, `font-ui`,
`font-formula`.

## LearningUnits

`contract/learning-unit.schema.json` defines a `LearningUnit` (see
[`contract/README.md`](contract/README.md)). Atlas renders units with one
LearningComponent per item kind and applies the session-mode table:

```tsx
import { UnitRenderer } from "@/components/unit-renderer"
import { unitToMarkdown } from "@/lib/unit-to-markdown"

;<UnitRenderer unit={unit} mode="assess" /> // learn | practice | assess | review
unitToMarkdown(unit, "learn") // the same unit as Markdown
```

```bash
npx shadcn add $R/unit-renderer.json $R/unit-to-markdown.json
```

## Without React

`public/tokens/atlas.css` (also at
`https://abdulwahed-sweden.github.io/design/tokens/atlas.css`, 18 KB) contains
fonts, tokens, both modes, materials, grain, the `.subject-pattern` utility and
plain type helpers (`.text-display-xl`, `.font-formula`, …). No build step.

Subject patterns are optional: `tokens/atlas-patterns.css` (all sixteen) or
`tokens/patterns/<id>.css` (one subject, e.g. `patterns/mathematics.css`). Each
subject is a single custom property, `--pattern-<id>`. See
[`examples/plain-html/index.html`](examples/plain-html/index.html).

## Subjects

Identity = pattern + icon + typographic mark. No colours.

| id                   | Name                            | Pattern                        | Mark                     |
| -------------------- | ------------------------------- | ------------------------------ | ------------------------ |
| `mathematics`        | Matematik (MA)                  | dot grid with coordinate lines | a² + b² = c²             |
| `swedish`            | Svenska (SV)                    | Å ä Ö letterforms              | Å · Ä · Ö                |
| `english`            | Engelska (EN)                   | italic ampersand, letterforms  | Hello, world             |
| `physics`            | Fysik (FY)                      | interference waves             | F = m · a                |
| `chemistry`          | Kemi (KE)                       | hexagonal lattice with atoms   | 2H₂ + O₂ → 2H₂O          |
| `biology`            | Biologi (BI)                    | cellular voronoi               | Homo sapiens             |
| `geography`          | Geografi (GE)                   | topographic contours           | 59°20′N · 18°04′E        |
| `history`            | Historia (HI)                   | engraving cross-hatch          | MDXXIII                  |
| `social-studies`     | Samhällskunskap (SH)            | isotype figures                | § 1 · en person, en röst |
| `religious-studies`  | Religionskunskap (RE)           | geometric rosette              | Etik · Tro · Livsfrågor  |
| `technology`         | Teknik (TK)                     | circuit traces                 | 1 0 1 1 0 0 1 0          |
| `arts`               | Bild (BL)                       | halftone gradient              | Ars longa, vita brevis   |
| `music`              | Musik (MU)                      | staff lines with notes         | 4/4 · 120 bpm            |
| `physical-education` | Idrott och hälsa (IDH)          | track lanes                    | 100 m · 9,58 s           |
| `home-economics`     | Hem- och konsumentkunskap (HKK) | gingham                        | 1 dl = 100 ml            |
| `crafts`             | Slöjd (SL)                      | woven grid                     | 2 räta · 2 aviga         |

## Development

```bash
pnpm install
pnpm dev               # showcase at http://localhost:3000/design/
pnpm check             # lint + typecheck + contrast (learning text ≥ 7:1)
pnpm build             # static export to out/ (what Pages serves)
pnpm check:neutral     # zero hue in out/, public/ and sources
pnpm registry:build    # patterns + tokens + icons + shadcn build
```

To test the registry locally: `ATLAS_REGISTRY_URL=http://localhost:3000/design
pnpm registry:build && pnpm build`, serve `out/` under `/design`, add items
from a scratch app, then run `pnpm registry:build` again before committing.

| Path                                   | What                                                                               |
| -------------------------------------- | ---------------------------------------------------------------------------------- |
| `registry/atlas/tokens/foundation.css` | **Source of truth**: scale, materials, modes, type, motion                         |
| `registry/atlas/theme/`                | `base.css` (elements, materials, grain, motion), `tailwind.css` (mapping)          |
| `registry/atlas/patterns/`             | Generated subject patterns (CSS + SVG)                                             |
| `registry/atlas/icons/`                | `SubjectIcon`; SVGs and path data generated from Phosphor                          |
| `registry/atlas/subject/`              | `SubjectCover`, `CropMarks`                                                        |
| `registry/atlas/learning/`             | Stage, exercise, feedback, formula, definition, example, summary                   |
| `registry/atlas/graphics/`             | `Halftone`                                                                         |
| `app/`                                 | Showcase: the lesson, `/subjects`, `/system`                                       |
| `scripts/`                             | `build-patterns`, `build-tokens`, `build-icons`, `check-contrast`, `check-neutral` |

Deployment: `.github/workflows/pages.yml` on every push to `main`
(Settings → Pages → Source: GitHub Actions).

## Licenses

Atlas is MIT (see [LICENSE.md](LICENSE.md)); it started from shadcn/ui (see
[UPSTREAM.md](UPSTREAM.md)). Subject icons: [Phosphor Icons](https://phosphoricons.com)
(MIT, `registry/atlas/icons/subjects/LICENSE`). Fonts: SIL Open Font License
via Google Fonts. The Swedish and English patterns are drawn from Instrument
Serif glyph outlines (OFL).
