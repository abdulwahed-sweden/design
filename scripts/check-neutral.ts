/**
 * Zero hue, enforced. Scans every colour literal in the built showcase (out/),
 * the registry (public/r), the standalone bundle and the sources, and fails
 * if any has OKLCH chroma above the paper-bias ceiling.
 *
 * Run after `pnpm build` (it reads out/).
 */
import { readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"
import { converter, parse } from "culori"

/** The warm bias of the neutral scale stays below this. */
const MAX_CHROMA = 0.006

const ROOTS = ["out", "public/r", "public/tokens", "registry", "app", "lib"]
const EXTENSIONS = /\.(css|html|json|tsx?|svg)$/

const FUNCTIONAL = /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)/gi
const HEX = /#[0-9a-f]{8}\b|#[0-9a-f]{6}\b|#[0-9a-f]{3,4}\b/gi
// Named colours only where a colour is expected (CSS values, SVG paint).
const NAMED =
  /(?:\b(?:fill|stroke|stop-color|flood-color|lighting-color|color|background|background-color|border-color|outline-color|text-decoration-color|caret-color|accent-color|column-rule-color)\s*[:=]\s*['"]?)([a-z]+)\b/gi

const toOklch = converter("oklch")

function* files(dir: string): Generator<string> {
  let entries: string[]
  try {
    entries = readdirSync(dir)
  } catch {
    return
  }
  for (const entry of entries) {
    if (entry === "node_modules") continue
    const path = join(dir, entry)
    if (statSync(path).isDirectory()) yield* files(path)
    else if (EXTENSIONS.test(entry)) yield path
  }
}

const violations: string[] = []
const seen = new Map<string, number>()
let checked = 0

function check(file: string, literal: string) {
  const colour = parse(literal)
  if (!colour) return
  checked++
  const { c = 0 } = toOklch(colour)
  seen.set(literal.toLowerCase(), c)
  if (c > MAX_CHROMA)
    violations.push(`${file}: ${literal} (chroma ${c.toFixed(4)})`)
}

for (const root of ROOTS) {
  for (const file of files(root)) {
    // Phosphor's license and generated icon paths contain no colours.
    const text = readFileSync(file, "utf8")
    for (const m of text.matchAll(FUNCTIONAL)) {
      // Skip functions built from variables, e.g. rgb(var(--x)); the variables are checked at source.
      if (!m[0].includes("var(")) check(file, m[0])
    }
    for (const m of text.matchAll(HEX)) {
      // Ignore hex-looking fragments of identifiers and URL fragments (#main, #stage-…).
      const before = text[m.index! - 1] ?? ""
      if (/[\w&-]/.test(before)) continue
      check(file, m[0])
    }
    for (const m of text.matchAll(NAMED)) {
      const name = m[1]!.toLowerCase()
      if (
        [
          "none",
          "currentcolor",
          "transparent",
          "inherit",
          "initial",
          "unset",
          "var",
          "url",
        ].includes(name)
      )
        continue
      check(file, name)
    }
  }
}

const maxSeen = Math.max(0, ...seen.values())
console.log(
  `Checked ${checked} colour literals (${seen.size} distinct). Highest chroma: ${maxSeen.toFixed(4)} (limit ${MAX_CHROMA}).`
)
if (violations.length) {
  console.error(
    `\n${violations.length} colour(s) with hue:\n${[...new Set(violations)].join("\n")}`
  )
  process.exit(1)
}
console.log("Zero hue: pass.")
