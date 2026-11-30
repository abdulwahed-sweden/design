/**
 * Checks every text/surface pair Atlas uses, in paper and ink mode and on all
 * four materials: learning text ≥ 7:1 (AAA), other text ≥ 4.5:1, controls and
 * focus ≥ 3:1. Prints a table and fails on any miss.
 */
import { contrastRows } from "../lib/contrast-pairs"
import { formatRatio, MINIMUM } from "../lib/contrast"

const rows = contrastRows()
const header = ["context", "pair", "fg", "bg", "ratio", "min", "result"]
const table = rows.map((r) => [
  r.context,
  r.label,
  r.foreground,
  r.background,
  formatRatio(r.ratio),
  `${MINIMUM[r.kind]}:1`,
  r.pass ? "pass" : "FAIL",
])
const widths = header.map((h, i) =>
  Math.max(h.length, ...table.map((t) => t[i]!.length))
)
const line = (cells: string[]) =>
  cells.map((c, i) => c.padEnd(widths[i]!)).join("  ")

console.log(line(header))
console.log(widths.map((w) => "-".repeat(w)).join("  "))
for (const t of table) console.log(line(t))

const failures = rows.filter((r) => !r.pass)
console.log(
  `\n${rows.length} pairs: ${rows.length - failures.length} pass, ${failures.length} fail.`
)
if (failures.length) {
  console.error("Contrast check failed.")
  process.exit(1)
}
