/**
 * Reads token values from the CSS sources (the single source of truth).
 * Node-only: used by scripts and by the showcase at build time.
 */
import { readFileSync } from "node:fs"
import { join } from "node:path"
import postcss from "postcss"

const root = () =>
  postcss.parse(
    readFileSync(
      join(process.cwd(), "registry/atlas/tokens/foundation.css"),
      "utf8"
    )
  )

/** Custom properties declared on rules whose selector list matches exactly. */
export function readVars(
  selector: string,
  file = "registry/atlas/tokens/foundation.css"
) {
  const ast = postcss.parse(readFileSync(join(process.cwd(), file), "utf8"))
  const vars = new Map<string, string>()
  ast.walkRules((rule) => {
    if (rule.selectors.join(", ") !== selector) return
    if (rule.parent?.type === "atrule") return
    rule.each((d) => {
      if (d.type === "decl" && d.prop.startsWith("--"))
        vars.set(d.prop, d.value.replace(/\s+/g, " ").trim())
    })
  })
  return vars
}

/** The neutral scale, in order: [["--gray-0", "#fdfaf7"], ...]. */
export function readScale(): [string, string][] {
  const scale: [string, string][] = []
  root().walkRules(":root", (rule) => {
    rule.walkDecls(/^--gray-\d+$/, (d) => {
      scale.push([d.prop, d.value])
    })
  })
  return scale
}

/** Resolves var(--gray-x) chains to a hex value using the scale. */
export function resolver(...maps: Map<string, string>[]) {
  const scale = new Map(readScale())
  const lookup = (name: string): string | undefined => {
    for (let i = maps.length - 1; i >= 0; i--) {
      const v = maps[i]!.get(name)
      if (v) return v
    }
    return scale.get(name)
  }
  return function resolve(value: string): string {
    const match = /^var\((--[\w-]+)\)$/.exec(value.trim())
    if (!match) return value
    const next = lookup(match[1]!)
    if (!next) throw new Error(`Unresolved ${match[1]}`)
    return resolve(next)
  }
}
