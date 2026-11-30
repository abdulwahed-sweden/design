import * as React from "react"

export type HalftoneProps = Omit<React.SVGProps<SVGSVGElement>, "children"> & {
  width: number
  height: number
  /** Ink coverage at a point, 0–1. u and v run 0–1 across the box. */
  tone: (u: number, v: number) => number
  /** Distance between dot centres, in px. */
  step?: number
  /** Rotate the dot grid like a print screen (degrees). */
  angle?: number
}

/**
 * A halftone field: gradients made of dots of varying size, never smooth
 * fades. Dots are drawn in currentColor, so the tone follows the material.
 */
export function Halftone({
  width,
  height,
  tone,
  step = 8,
  angle = 0,
  ...props
}: HalftoneProps) {
  const dots: React.ReactNode[] = []
  const rad = (angle * Math.PI) / 180
  const cos = Math.cos(rad)
  const sin = Math.sin(rad)
  const reach = Math.hypot(width, height)
  for (let gy = -reach; gy < reach; gy += step) {
    for (let gx = -reach; gx < reach; gx += step) {
      const x = width / 2 + gx * cos - gy * sin
      const y = height / 2 + gx * sin + gy * cos
      if (x < -step || y < -step || x > width + step || y > height + step)
        continue
      const coverage = Math.min(1, Math.max(0, tone(x / width, y / height)))
      if (coverage < 0.02) continue
      // Dot area proportional to coverage; capped so neighbours just touch.
      const r = Math.min(step * 0.62, step * Math.sqrt(coverage / Math.PI))
      dots.push(
        <circle
          key={`${gx}:${gy}`}
          cx={x.toFixed(1)}
          cy={y.toFixed(1)}
          r={r.toFixed(2)}
        />
      )
    }
  }
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {dots}
    </svg>
  )
}
