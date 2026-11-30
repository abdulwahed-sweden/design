import { Halftone } from "@/registry/atlas/graphics/halftone"

/**
 * A bar split into `parts` equal pieces with `filled` of them shaded in
 * halftone. The shading darkens toward the start, so it reads as a printed
 * gradient made of dots.
 */
export function FractionBar({
  parts,
  filled,
  label,
}: {
  parts: number
  filled: number
  label: string
}) {
  const width = 600
  const height = 84
  const shaded = (width * filled) / parts
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      className="h-auto w-full overflow-visible"
    >
      <svg
        x={0}
        y={0}
        width={shaded}
        height={height}
        viewBox={`0 0 ${shaded} ${height}`}
      >
        <Halftone
          width={shaded}
          height={height}
          step={7}
          angle={45}
          tone={(u) => 0.95 - u * 0.45}
        />
      </svg>
      <rect
        x={0.75}
        y={0.75}
        width={width - 1.5}
        height={height - 1.5}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
      />
      {Array.from({ length: parts - 1 }, (_, i) => {
        const x = ((i + 1) * width) / parts
        return (
          <line
            key={i}
            x1={x}
            x2={x}
            y1={0}
            y2={height}
            stroke="currentColor"
            strokeWidth={parts > 6 ? 0.75 : 1.5}
          />
        )
      })}
    </svg>
  )
}
