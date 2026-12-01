import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Restricted Markdown → React: **bold**, *italic* / _italic_, `inline code`,
 * "- " bullet lists and "1. " numbered lists, paragraphs. Builds React
 * nodes only: content can never inject HTML.
 */
const INLINE = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*\s][^*]*\*|_[^_\s][^_]*_)/g

function inline(text: string, key = "i"): React.ReactNode[] {
  return text
    .split(INLINE)
    .filter((part) => part !== "")
    .map((part, i) => {
      const k = `${key}-${i}`
      if (part.startsWith("`"))
        return (
          <code key={k} className="font-formula text-[0.92em]">
            {part.slice(1, -1)}
          </code>
        )
      if (part.startsWith("**"))
        return <strong key={k}>{inline(part.slice(2, -2), k)}</strong>
      if ((part.startsWith("*") || part.startsWith("_")) && part.length > 2) {
        return <em key={k}>{part.slice(1, -1)}</em>
      }
      return <React.Fragment key={k}>{part}</React.Fragment>
    })
}

type Block =
  { type: "p"; lines: string[] } | { type: "ul" | "ol"; items: string[] }

function blocks(text: string): Block[] {
  const out: Block[] = []
  for (const raw of text.split("\n")) {
    const line = raw.trimEnd()
    const bullet = /^\s*[-*]\s+(.*)$/.exec(line)
    const number = /^\s*\d+[.)]\s+(.*)$/.exec(line)
    const last = out[out.length - 1]
    if (bullet || number) {
      const type = bullet ? "ul" : "ol"
      const item = (bullet ?? number)![1]!
      if (last && last.type === type) last.items.push(item)
      else out.push({ type, items: [item] })
    } else if (line.trim() === "") {
      out.push({ type: "p", lines: [] })
    } else if (last && last.type === "p") {
      last.lines.push(line)
    } else {
      out.push({ type: "p", lines: [line] })
    }
  }
  return out.filter((b) => (b.type === "p" ? b.lines.length > 0 : true))
}

export function Markdown({
  text,
  inline: asInline = false,
  className,
}: {
  text: string
  /** Render a single line without paragraph wrapping. */
  inline?: boolean
  className?: string
}) {
  if (asInline)
    return (
      <span className={className}>{inline(text.replace(/\n+/g, " "))}</span>
    )
  return (
    <div className={cn("space-y-4", className)}>
      {blocks(text).map((block, i) => {
        if (block.type === "p")
          return <p key={i}>{inline(block.lines.join(" "), `p${i}`)}</p>
        const List = block.type
        return (
          <List
            key={i}
            className={cn(
              "space-y-1.5 ps-6",
              List === "ul" ? "list-[square]" : "list-decimal"
            )}
          >
            {block.items.map((item, j) => (
              <li key={j} className="ps-1">
                {inline(item, `l${i}-${j}`)}
              </li>
            ))}
          </List>
        )
      })}
    </div>
  )
}

/** Restricted Markdown → plain text (for labels and accessible names). */
export function plainText(text: string) {
  return text
    .replace(/\*\*|`|(?<!\w)[*_]|[*_](?!\w)/g, "")
    .replace(/^\s*[-*]\s+/gm, "")
}
