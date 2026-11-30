import * as React from "react"

import {
  subjectIconPaths,
  type SubjectIconName,
} from "@/registry/atlas/icons/subject-icon-data"

export type { SubjectIconName }

export type SubjectIconProps = Omit<
  React.SVGProps<SVGSVGElement>,
  "children" | "fill" | "viewBox"
> & {
  subject: SubjectIconName
  /** Rendered width and height in px. */
  size?: number
  /**
   * Accessible name. Without it the icon is decorative (aria-hidden);
   * with it the icon is exposed as role="img".
   */
  label?: string
}

/**
 * The icon for a subject (Phosphor duotone). The only allowed subject icon in
 * Atlas: never substitute a generic icon. Colour follows `currentColor`.
 */
export function SubjectIcon({
  subject,
  size = 24,
  label,
  ...props
}: SubjectIconProps) {
  const a11y = label
    ? { role: "img", "aria-label": label }
    : { "aria-hidden": true as const }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 256 256"
      fill="currentColor"
      focusable="false"
      data-subject-icon={subject}
      {...a11y}
      {...props}
    >
      {subjectIconPaths[subject].map((path, index) => (
        <path key={index} d={path.d} opacity={path.opacity} />
      ))}
    </svg>
  )
}
