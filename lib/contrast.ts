import { wcagContrast } from "culori"

/** WCAG 2.x contrast ratio between two opaque colours. */
export function contrast(a: string, b: string): number {
  return wcagContrast(a, b)
}

/**
 * Atlas thresholds: learning text AAA (7:1), other text AA (4.5:1),
 * controls and focus (3:1).
 */
export const MINIMUM = { learning: 7, text: 4.5, ui: 3 } as const
export type ContrastKind = keyof typeof MINIMUM

export function formatRatio(ratio: number) {
  return `${ratio.toFixed(2)}:1`
}
