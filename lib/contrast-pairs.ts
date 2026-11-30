import { contrast, MINIMUM, type ContrastKind } from "./contrast"
import { readVars, resolver } from "./tokens"

export type ContrastRow = {
  context: string
  label: string
  foreground: string
  background: string
  kind: ContrastKind
  ratio: number
  pass: boolean
}

const BASE = "registry/atlas/theme/base.css"

/** Every text/surface pair Atlas uses, in both modes and on every material. */
export function contrastRows(): ContrastRow[] {
  const root = readVars(":root")
  const paper = readVars(':root, [data-mode="paper"]')
  const ink = readVars('[data-mode="ink"]')

  const contexts: {
    name: string
    vars: Map<string, string>[]
    surfaces: boolean
  }[] = [
    { name: "papper (läge)", vars: [root, paper], surfaces: true },
    { name: "bläck (läge)", vars: [root, ink], surfaces: true },
    ...(["paper", "chalk", "graphite", "ink"] as const).map((m) => ({
      name: `material ${m}`,
      vars: [root, paper, readVars(`.material-${m}`, BASE)],
      surfaces: true,
    })),
    ...(["paper", "chalk"] as const).map((m) => ({
      name: `material ${m} (bläck)`,
      vars: [root, ink, readVars(`[data-mode="ink"] .material-${m}`, BASE)],
      surfaces: true,
    })),
    {
      name: "material ink (bläck)",
      vars: [
        root,
        ink,
        readVars(".material-ink", BASE),
        readVars('[data-mode="ink"] .material-ink', BASE),
      ],
      surfaces: true,
    },
  ]

  const rows: ContrastRow[] = []
  for (const { name, vars, surfaces } of contexts) {
    const resolve = resolver(...vars)
    const v = (token: string) => resolve(`var(${token})`)
    const pair = (
      label: string,
      fg: string,
      bg: string,
      kind: ContrastKind
    ) => {
      const foreground = v(fg)
      const background = v(bg)
      const ratio = contrast(foreground, background)
      rows.push({
        context: name,
        label,
        foreground,
        background,
        kind,
        ratio,
        pass: ratio >= MINIMUM[kind],
      })
    }
    pair("lärtext på yta", "--foreground", "--background", "learning")
    pair("dämpad text på yta", "--muted-foreground", "--background", "text")
    pair(
      "inverterad platta (rätt svar, knapp)",
      "--primary-foreground",
      "--primary",
      "learning"
    )
    pair("fältkant mot yta", "--input", "--background", "ui")
    pair("fokusring mot yta", "--ring", "--background", "ui")
    if (surfaces) {
      pair("lärtext på kort", "--card-foreground", "--card", "learning")
      pair("lärtext på krita (ledtråd)", "--foreground", "--muted", "learning")
      pair("dämpad text på kort", "--muted-foreground", "--card", "text")
      pair("dämpad text på krita", "--muted-foreground", "--muted", "text")
      pair("fältkant mot kort", "--input", "--card", "ui")
      pair("fältkant mot krita", "--input", "--muted", "ui")
    }
  }
  return rows
}
