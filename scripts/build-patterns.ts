/**
 * Generates the 16 subject patterns: Atlas's subject identity, together with
 * the icon and the typographic mark. No colour: each pattern is an SVG drawn
 * in black and used as a CSS mask, so it is painted in the current tone
 * (`--pattern`: graphite on ink, chalk on paper).
 *
 * Outputs:
 *   registry/atlas/patterns/patterns.css    --pattern-<id> per subject, [data-subject]
 *                                           rules and the .subject-pattern utility
 *   registry/atlas/patterns/svg/<id>.svg    the same SVGs, for non-CSS consumers
 *   public/tokens/atlas-patterns.css        all subjects (optional import)
 *   public/tokens/patterns/<id>.css         one subject, to load only what you use
 *
 * Never edit the outputs by hand. Deterministic: same input, same bytes.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import opentype from "opentype.js"
import { optimize } from "svgo"

type Pattern = {
  id: string
  description: string
  width: number
  height: number
  body: string
  /** "repeat" tiles; "cover" fills the box once. */
  fit: "repeat" | "cover"
}

const r1 = (n: number) => Math.round(n * 10) / 10
const r2 = (n: number) => Math.round(n * 100) / 100

function rng(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const stroke = (w: number, extra = "") =>
  `fill="none" stroke="black" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}`

// --- mathematics: precise dot grid with coordinate lines ---------------------
function mathematics(): Pattern {
  const size = 96
  const step = 12
  let dots = ""
  for (let y = step; y < size; y += step)
    for (let x = step; x < size; x += step)
      dots += `<circle cx="${x}" cy="${y}" r="1.1"/>`
  const ticks = [24, 48, 72].map((t) => `M${t} 0v4M0 ${t}h4`).join("")
  return {
    id: "mathematics",
    description: "dot grid with coordinate lines",
    width: size,
    height: size,
    fit: "repeat",
    body: `<g fill="black">${dots}</g><path d="M0 .5H${size}M.5 0V${size}${ticks}" ${stroke(1)}/>`,
  }
}

// --- physics: interference (beating) waves -------------------------------------
function physics(): Pattern {
  const w = 120
  const h = 22
  const pts: string[] = []
  for (let x = 0; x <= w; x += 1) {
    const y =
      h / 2 +
      8 * Math.sin((2 * Math.PI * x) / 15) * Math.cos((2 * Math.PI * x) / 120)
    pts.push(`${x} ${r1(y)}`)
  }
  return {
    id: "physics",
    description: "interference waves",
    width: w,
    height: h,
    fit: "repeat",
    body: `<path d="M${pts.join("L")}" ${stroke(1.1)}/>`,
  }
}

// --- chemistry: hexagonal lattice with atoms at the vertices ------------------
function chemistry(): Pattern {
  const r = 14
  const h = Math.sqrt(3) * r
  const w = 3 * r
  const p = (x: number, y: number) => `${r2(x)} ${r2(y)}`
  const d = `M${p(0, h / 2)}L${p(r / 2, 0)}L${p((3 * r) / 2, 0)}L${p(2 * r, h / 2)}L${p((3 * r) / 2, h)}L${p(r / 2, h)}ZM${p(2 * r, h / 2)}L${p(w, h / 2)}`
  const atoms = [
    [0, h / 2],
    [r / 2, 0],
    [(3 * r) / 2, 0],
    [2 * r, h / 2],
    [(3 * r) / 2, h],
    [r / 2, h],
    [w, h / 2],
  ]
    .map(([x, y]) => `<circle cx="${r2(x!)}" cy="${r2(y!)}" r="2.2"/>`)
    .join("")
  return {
    id: "chemistry",
    description: "hexagonal lattice",
    width: w,
    height: r2(h),
    fit: "repeat",
    body: `<path d="${d}" ${stroke(1)}/><g fill="black">${atoms}</g>`,
  }
}

// --- biology: periodic voronoi cells with nuclei -------------------------------
function biology(): Pattern {
  const T = 168
  const random = rng(7)
  const seeds = Array.from(
    { length: 16 },
    () => [random() * T, random() * T] as const
  )
  const all: (readonly [number, number])[] = []
  for (const dx of [-T, 0, T])
    for (const dy of [-T, 0, T])
      for (const [x, y] of seeds) all.push([x + dx, y + dy])

  type Pt = [number, number]
  const clip = (poly: Pt[], p: Pt, q: Pt): Pt[] => {
    // keep points closer to p than to q
    const mx = (p[0] + q[0]) / 2
    const my = (p[1] + q[1]) / 2
    const nx = q[0] - p[0]
    const ny = q[1] - p[1]
    const side = (a: Pt) => (a[0] - mx) * nx + (a[1] - my) * ny
    const out: Pt[] = []
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i]!
      const b = poly[(i + 1) % poly.length]!
      const sa = side(a)
      const sb = side(b)
      if (sa <= 0) out.push(a)
      if (sa * sb < 0) {
        const t = sa / (sa - sb)
        out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])])
      }
    }
    return out
  }

  let cells = ""
  let nuclei = ""
  for (const s of all) {
    const [sx, sy] = s
    if (sx < -T / 3 || sx > T + T / 3 || sy < -T / 3 || sy > T + T / 3) continue
    let poly: Pt[] = [
      [sx - T, sy - T],
      [sx + T, sy - T],
      [sx + T, sy + T],
      [sx - T, sy + T],
    ]
    for (const q of all)
      if (q !== s && Math.hypot(q[0] - sx, q[1] - sy) < T)
        poly = clip(poly, [sx, sy], [q[0], q[1]])
    // Cell wall: shrink toward the centroid so neighbouring walls read as a double line.
    const cx = poly.reduce((a, p) => a + p[0], 0) / poly.length
    const cy = poly.reduce((a, p) => a + p[1], 0) / poly.length
    const inner = poly.map(([x, y]) => {
      const dx = x - cx
      const dy = y - cy
      const len = Math.hypot(dx, dy)
      const k = Math.max(0, (len - 2.6) / len)
      return `${r1(cx + dx * k)} ${r1(cy + dy * k)}`
    })
    cells += `M${inner.join("L")}Z`
    nuclei += `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="2.4"/>`
  }
  return {
    id: "biology",
    description: "cellular voronoi",
    width: T,
    height: T,
    fit: "repeat",
    body: `<path d="${cells}" ${stroke(1)}/><g fill="black">${nuclei}</g>`,
  }
}

/** Ramer–Douglas–Peucker: drop points that deviate less than `epsilon` px. */
function simplify(
  points: [number, number][],
  epsilon: number
): [number, number][] {
  if (points.length < 3) return points
  const [ax, ay] = points[0]!
  const [bx, by] = points[points.length - 1]!
  const length = Math.hypot(bx - ax, by - ay)
  let index = 0
  let max = 0
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i]!
    // A closed ring has coinciding ends: measure distance to that point instead.
    const d =
      length === 0
        ? Math.hypot(px - ax, py - ay)
        : Math.abs((bx - ax) * (ay - py) - (ax - px) * (by - ay)) / length
    if (d > max) {
      max = d
      index = i
    }
  }
  if (max <= epsilon) return [points[0]!, points[points.length - 1]!]
  return [
    ...simplify(points.slice(0, index + 1), epsilon).slice(0, -1),
    ...simplify(points.slice(index), epsilon),
  ]
}

// --- geography: topographic contours (marching squares, periodic field) ------
function geography(): Pattern {
  const T = 220
  const N = 44
  const cell = T / N
  const tau = Math.PI * 2
  const f = (x: number, y: number) =>
    Math.sin((tau * x) / T + 0.4) * Math.cos((tau * y) / T) +
    0.6 * Math.sin((tau * 2 * (x + y)) / T + 1.3) +
    0.35 * Math.cos((tau * (3 * x - y)) / T + 0.7)
  const values: number[][] = []
  for (let j = 0; j <= N; j++) {
    values.push([])
    for (let i = 0; i <= N; i++) values[j]!.push(f(i * cell, j * cell))
  }
  // Marching squares per level, then join the segments into polylines.
  let d = ""
  const key = (x: number, y: number) => `${r1(x)} ${r1(y)}`
  for (let level = -1.5; level <= 1.5; level += 0.3) {
    const segments: [string, string][] = []
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const v = [
          values[j]![i]!,
          values[j]![i + 1]!,
          values[j + 1]![i + 1]!,
          values[j + 1]![i]!,
        ]
        const x = i * cell
        const y = j * cell
        const corners: [number, number][] = [
          [x, y],
          [x + cell, y],
          [x + cell, y + cell],
          [x, y + cell],
        ]
        const pts: string[] = []
        for (let k = 0; k < 4; k++) {
          const a = v[k]!
          const b = v[(k + 1) % 4]!
          if (a < level !== b < level) {
            const t = (level - a) / (b - a)
            const [ax, ay] = corners[k]!
            const [bx, by] = corners[(k + 1) % 4]!
            pts.push(key(ax + t * (bx - ax), ay + t * (by - ay)))
          }
        }
        for (let k = 0; k + 1 < pts.length; k += 2)
          segments.push([pts[k]!, pts[k + 1]!])
      }
    }
    const ends = new Map<string, number[]>()
    segments.forEach(([a, b], index) => {
      for (const p of [a, b]) ends.set(p, [...(ends.get(p) ?? []), index])
    })
    const used = new Set<number>()
    for (let start = 0; start < segments.length; start++) {
      if (used.has(start)) continue
      used.add(start)
      const chain = [...segments[start]!]
      for (const forward of [true, false]) {
        for (;;) {
          const tip = forward ? chain[chain.length - 1]! : chain[0]!
          const next = (ends.get(tip) ?? []).find((n) => !used.has(n))
          if (next === undefined) break
          used.add(next)
          const [a, b] = segments[next]!
          const other = a === tip ? b : a
          if (forward) chain.push(other)
          else chain.unshift(other)
        }
      }
      const points = chain.map(
        (k) => k.split(" ").map(Number) as [number, number]
      )
      const kept = simplify(points, 0.3).map(([x, y]) => `${r1(x)} ${r1(y)}`)
      d += `M${kept.join("L")}`
    }
  }
  return {
    id: "geography",
    description: "topographic contours",
    width: T,
    height: T,
    fit: "repeat",
    body: `<path d="${d}" ${stroke(0.9)}/>`,
  }
}

// --- history: engraving cross-hatch, like a banknote plate --------------------
function history(): Pattern {
  // Two hatch directions at different weights, plus a heavier rule every
  // fourth line: the rhythm of an engraved banknote plate.
  const s = 32
  const step = 8
  let heavy = ""
  let light = ""
  for (let k = -s; k <= s; k += step) {
    const line = `M${k} 0L${k + s} ${s}`
    if ((k + s) % (step * 4) === 0) heavy += line
    else light += line
  }
  let cross = ""
  for (let k = 0; k <= 2 * s; k += step) cross += `M${k} 0L${k - s} ${s}`
  return {
    id: "history",
    description: "engraving cross-hatch",
    width: s,
    height: s,
    fit: "repeat",
    body:
      `<path d="${heavy}" ${stroke(2.2)}/>` +
      `<path d="${light}" ${stroke(1.1)}/>` +
      `<path d="${cross}" ${stroke(0.6)}/>`,
  }
}

// --- swedish / english: huge letterforms from Instrument Serif ---------------
function glyphPattern(
  id: string,
  description: string,
  file: string,
  placements: { text: string; x: number; y: number; size: number }[],
  width: number,
  height: number
): Pattern {
  const buffer = readFileSync(
    join("node_modules/@fontsource/instrument-serif/files", file)
  )
  const font = opentype.parse(
    buffer.buffer.slice(
      buffer.byteOffset,
      buffer.byteOffset + buffer.byteLength
    )
  )
  // Glyph by glyph (no shaping): opentype.js cannot run every GSUB lookup in
  // this font, and these are single precomposed characters anyway.
  let d = ""
  for (const p of placements) {
    let x = p.x
    for (const ch of p.text) {
      const glyph = font.charToGlyph(ch)
      d += glyph.getPath(x, p.y, p.size).toPathData(1)
      x += (glyph.advanceWidth * p.size) / font.unitsPerEm
    }
  }
  return {
    id,
    description,
    width,
    height,
    fit: "repeat",
    body: `<path d="${d}" fill="black"/>`,
  }
}

const swedish = () =>
  glyphPattern(
    "swedish",
    "Å Ä Ö letterforms",
    "instrument-serif-latin-400-normal.woff",
    [
      { text: "Å", x: 6, y: 150, size: 150 },
      { text: "ä", x: 128, y: 120, size: 110 },
      { text: "Ö", x: 200, y: 168, size: 120 },
    ],
    300,
    180
  )

const english = () =>
  glyphPattern(
    "english",
    "italic ampersand and letterforms",
    "instrument-serif-latin-400-italic.woff",
    [
      { text: "&", x: 4, y: 150, size: 170 },
      { text: "Wh", x: 150, y: 110, size: 96 },
    ],
    300,
    180
  )

// --- arts: halftone gradient ---------------------------------------------------
function arts(): Pattern {
  const w = 320
  const h = 240
  const step = 13
  let dots = ""
  for (let y = step / 2; y < h; y += step) {
    for (let x = step / 2; x < w; x += step) {
      const t = (x / w) * 0.65 + (1 - y / h) * 0.35
      const r = 0.4 + 5.8 * t * t
      dots += `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"/>`
    }
  }
  return {
    id: "arts",
    description: "halftone gradient",
    width: w,
    height: h,
    fit: "cover",
    body: `<g fill="black">${dots}</g>`,
  }
}

// --- music: staff lines with note heads ----------------------------------------
function music(): Pattern {
  const w = 160
  const h = 60
  const lines = [10, 16, 22, 28, 34].map((y) => `M0 ${y}H${w}`).join("")
  const note = (x: number, y: number, up: boolean) =>
    `<ellipse cx="${x}" cy="${y}" rx="4.2" ry="3" transform="rotate(-22 ${x} ${y})"/>` +
    `<path d="M${up ? x + 3.8 : x - 3.8} ${y}V${up ? y - 20 : y + 20}" ${stroke(1.1)}/>`
  return {
    id: "music",
    description: "staff lines",
    width: w,
    height: h,
    fit: "repeat",
    body:
      `<path d="${lines}M${w - 0.5} 10V34" ${stroke(0.9)}/>` +
      `<g fill="black">${note(30, 25, true)}${note(62, 19, true)}${note(94, 31, true)}${note(126, 13, false)}</g>`,
  }
}

// --- technology: circuit traces with pads -------------------------------------
function technology(): Pattern {
  const s = 96
  const traces =
    "M0 24H28L40 36H64L76 24H96" +
    "M0 72H18L30 60H52" +
    "M88 0V46L80 54V78L88 86V96" +
    "M12 0V10M12 96V84L24 72" +
    "M60 96V84H70"
  const pads = [
    [52, 60],
    [12, 10],
    [70, 84],
    [40, 36],
    [64, 36],
  ]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" ${stroke(1.2)}/>`)
    .join("")
  const vias = [
    [28, 24],
    [80, 54],
    [24, 72],
  ]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8"/>`)
    .join("")
  return {
    id: "technology",
    description: "circuit traces",
    width: s,
    height: s,
    fit: "repeat",
    body: `<path d="${traces}" ${stroke(1.4)}/>${pads}<g fill="black">${vias}</g>`,
  }
}

// --- social-studies: isotype figures --------------------------------------------
function socialStudies(): Pattern {
  const figure = (x: number, y: number) =>
    `<circle cx="${x + 9}" cy="${y + 5}" r="4.4"/>` +
    `<path d="M${x + 3} ${y + 12}h12a3 3 0 0 1 3 3v9h-3.4v13h-4.2v-11h-2.8v11h-4.2v-13H${x}v-9a3 3 0 0 1 3-3z"/>`
  return {
    id: "social-studies",
    description: "isotype figures",
    width: 52,
    height: 92,
    fit: "repeat",
    body: `<g fill="black">${figure(4, 2)}${figure(30, 48)}</g>`,
  }
}

// --- crafts: woven (basket weave) grid -----------------------------------------
function crafts(): Pattern {
  const threadsH = (x: number, y: number) =>
    [3, 6, 9].map((dy) => `M${x + 1} ${y + dy}h12`).join("")
  const threadsV = (x: number, y: number) =>
    [3, 6, 9].map((dx) => `M${x + dx} ${y + 1}v12`).join("")
  return {
    id: "crafts",
    description: "woven grid",
    width: 32,
    height: 32,
    fit: "repeat",
    body:
      `<path d="M1.5 2.5h13v11h-13zM17.5 1.5h11v13h-11zM3.5 17.5h11v13h-11zM17.5 18.5h13v11h-13z" ${stroke(1)}/>` +
      `<path d="${threadsH(1.5, 2.5)}${threadsV(17.5, 1.5)}${threadsV(3.5, 17.5)}${threadsH(17.5, 18.5)}" ${stroke(0.5)}/>`,
  }
}

// --- home-economics: gingham -----------------------------------------------------
function homeEconomics(): Pattern {
  return {
    id: "home-economics",
    description: "gingham",
    width: 20,
    height: 20,
    fit: "repeat",
    body: `<rect width="10" height="20" opacity=".5"/><rect width="20" height="10" opacity=".5"/>`,
  }
}

// --- physical-education: running-track lanes ---------------------------------
function physicalEducation(): Pattern {
  const w = 320
  const h = 240
  let d = ""
  for (let lane = 0; lane < 8; lane++) {
    const r = 46 + lane * 14
    const cx = 230
    const cy = 120
    // Straight in from the start edge, curve around the end, straight back.
    d += `M-10 ${cy - r}H${cx}A${r} ${r} 0 0 1 ${cx} ${cy + r}H-10`
  }
  const stagger = Array.from({ length: 8 }, (_, lane) => {
    const r = 46 + lane * 14
    const x = 40 + lane * 9
    return `M${x} ${120 - r}v14`
  }).join("")
  return {
    id: "physical-education",
    description: "track lanes",
    width: w,
    height: h,
    fit: "cover",
    body: `<path d="${d}" ${stroke(1.3)}/><path d="${stagger}" ${stroke(2.2)}/>`,
  }
}

// --- religious-studies: geometric rosette lattice -----------------------------
function religiousStudies(): Pattern {
  const r = 40
  const h = r * Math.sqrt(3)
  let circles = ""
  for (let j = -1; j <= 2; j++) {
    for (let i = -1; i <= 2; i++) {
      const x = i * r + (j % 2 !== 0 ? r / 2 : 0)
      const y = (j * h) / 2
      circles += `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r}"/>`
    }
  }
  return {
    id: "religious-studies",
    description: "geometric rosette",
    width: r,
    height: r2(h),
    fit: "repeat",
    body: `<g ${stroke(0.9)}>${circles}</g>`,
  }
}

const patterns: Pattern[] = [
  mathematics(),
  physics(),
  chemistry(),
  biology(),
  geography(),
  history(),
  swedish(),
  english(),
  arts(),
  music(),
  technology(),
  socialStudies(),
  crafts(),
  homeEconomics(),
  physicalEducation(),
  religiousStudies(),
]

const svg = (p: Pattern) => {
  const raw = `<svg xmlns="http://www.w3.org/2000/svg" width="${p.width}" height="${p.height}" viewBox="0 0 ${p.width} ${p.height}"${p.fit === "cover" ? ' preserveAspectRatio="xMidYMid slice"' : ""}>${p.body}</svg>`
  // One decimal is below a device pixel at pattern scale: no visible change.
  return optimize(raw, {
    multipass: true,
    floatPrecision: 1,
    plugins: [
      {
        name: "preset-default",
        params: { overrides: { convertShapeToPath: false } },
      },
    ],
  }).data
}

const dataUri = (s: string) =>
  `url("data:image/svg+xml,${s.replace(/"/g, "'").replace(/[<>#%{}\n]/g, (c) => encodeURIComponent(c))}")`

const outDir = "registry/atlas/patterns"
rmSync(join(outDir, "svg"), { recursive: true, force: true })
mkdirSync(join(outDir, "svg"), { recursive: true })
rmSync("public/tokens/patterns", { recursive: true, force: true })
mkdirSync("public/tokens/patterns", { recursive: true })

const utility = `.subject-pattern {
  background-color: var(--pattern);
  -webkit-mask-image: var(--subject-pattern, none);
  mask-image: var(--subject-pattern, none);
  -webkit-mask-size: var(--subject-pattern-size, auto);
  mask-size: var(--subject-pattern-size, auto);
  -webkit-mask-repeat: var(--subject-pattern-repeat, repeat);
  mask-repeat: var(--subject-pattern-repeat, repeat);
  -webkit-mask-position: center;
  mask-position: center;
}
`

type Built = { p: Pattern; property: string; rule: string; bytes: number }
const built: Built[] = patterns.map((p) => {
  const source = svg(p)
  writeFileSync(join(outDir, "svg", `${p.id}.svg`), source + "\n")
  const property = `  /* ${p.id}: ${p.description} */\n  --pattern-${p.id}: ${dataUri(source)};\n`
  const rule = `[data-subject="${p.id}"] {
  --subject-pattern: var(--pattern-${p.id});
  --subject-pattern-size: ${p.fit === "cover" ? "cover" : `${p.width}px ${p.height}px`};
  --subject-pattern-repeat: ${p.fit === "cover" ? "no-repeat" : "repeat"};
}
`
  return { p, property, rule, bytes: Buffer.byteLength(source) }
})

const header = (what: string) => `/*
 * Atlas subject patterns${what}. Generated by scripts/build-patterns.ts; do not edit.
 *
 * A pattern is a mask, painted in --pattern (tone-on-tone). Use .subject-pattern
 * (in atlas.css) on an empty layer inside a cover or header, never behind text.
 */
`
const sheet = (items: Built[]) =>
  `:root {\n${items.map((b) => b.property).join("")}}\n\n${items.map((b) => b.rule).join("\n")}`

const css = `${header("")}\n${sheet(built)}\n${utility}`
writeFileSync(join(outDir, "patterns.css"), css)
writeFileSync(
  "public/tokens/atlas-patterns.css",
  `${header(": all subjects")}\n${sheet(built)}`
)
for (const b of built) {
  writeFileSync(
    `public/tokens/patterns/${b.p.id}.css`,
    `${header(`: ${b.p.id}`)}\n${sheet([b])}`
  )
}

const kb = (n: number) => (n / 1024).toFixed(1)
console.log(
  `Generated ${patterns.length} subject patterns (${kb(Buffer.byteLength(css))} KB of CSS).`
)
for (const b of built) console.log(`  ${b.p.id.padEnd(20)} ${kb(b.bytes)} KB`)
