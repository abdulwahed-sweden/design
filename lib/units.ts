/**
 * Reference LearningUnits (fixtures/units), read at build time. Node-only.
 * They are validated by scripts/validate-units.ts in `pnpm check`.
 */
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

import type { LearningUnit } from "@/contract/types"

const DIR = join(process.cwd(), "fixtures/units")

/** Display order of the reference units. */
const ORDER = [
  "ma.brak.likvardiga",
  "fy.ljus.reflektion",
  "hi.vasatiden.makttagande",
  "sv.grammatik.verb",
  "bild.farglara.sekundarfarger",
]

export function getUnits(): LearningUnit[] {
  const units = readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(readFileSync(join(DIR, f), "utf8")) as LearningUnit)
  const rank = (id: string) =>
    ORDER.includes(id) ? ORDER.indexOf(id) : ORDER.length
  return units.sort(
    (a, b) => rank(a.id) - rank(b.id) || a.id.localeCompare(b.id)
  )
}

export function getUnit(id: string): LearningUnit | undefined {
  return getUnits().find((u) => u.id === id)
}
