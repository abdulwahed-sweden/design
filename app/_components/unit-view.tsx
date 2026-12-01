"use client"

import * as React from "react"

import type { LearningUnit } from "@/contract/types"
import {
  sessionModeLabels,
  type SessionMode,
} from "@/registry/atlas/learning/session-modes"
import { UnitRenderer } from "@/registry/atlas/learning/unit-renderer"

const modes: SessionMode[] = ["learn", "practice", "assess", "review"]
type View = SessionMode | "markdown"

const descriptions: Record<SessionMode, string> = {
  learn: "Hela enheten, i ordning.",
  practice: "Övning först. Förklaring och exempel vid behov.",
  assess: "Bara uppgifterna. Inget förklarande visas före svaret.",
  review: "Mål och bedömning; resten valfritt.",
}

/** Session-mode switch for the showcase. The URL hash keeps the choice (#assess, #markdown). */
export function UnitView({
  unit,
  markdown,
}: {
  unit: LearningUnit
  markdown: Record<SessionMode, string>
}) {
  const [view, setView] = React.useState<View>("learn")
  const [mdMode, setMdMode] = React.useState<SessionMode>("learn")

  React.useEffect(() => {
    const fromHash = window.location.hash.slice(1) as View
    // Reading the hash after mount keeps the static HTML identical for every mode.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if ([...modes, "markdown"].includes(fromHash)) setView(fromHash)
  }, [])

  function choose(next: View) {
    setView(next)
    history.replaceState(null, "", `#${next}`)
    if (next !== "markdown") setMdMode(next)
  }

  return (
    <>
      <div className="z-40 border-b border-foreground bg-background lg:sticky lg:top-14">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3 sm:px-8 lg:ps-28">
          <div
            role="tablist"
            aria-label="Läge"
            className="flex rounded-xs border border-foreground p-0.5 font-ui"
          >
            {[...modes, "markdown" as const].map((m) => (
              <button
                key={m}
                role="tab"
                type="button"
                aria-selected={view === m}
                onClick={() => choose(m)}
                className="rounded-[1px] px-3 py-1.5 text-caption font-medium transition-colors aria-selected:bg-primary aria-selected:text-primary-foreground"
              >
                {m === "markdown" ? "Markdown" : sessionModeLabels[m]}
              </button>
            ))}
          </div>
          <p className="font-ui text-caption text-muted-foreground">
            {view === "markdown"
              ? `Samma enhet som ren text (läge: ${sessionModeLabels[mdMode].toLowerCase()}).`
              : descriptions[view]}
          </p>
        </div>
      </div>
      {view === "markdown" ? (
        <section className="material-chalk">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:ps-28">
            <pre className="material-paper edge-top overflow-x-auto rounded-xs border p-6 font-formula text-[0.875rem] leading-relaxed whitespace-pre-wrap">
              {markdown[mdMode]}
            </pre>
          </div>
        </section>
      ) : (
        <UnitRenderer key={view} unit={unit} mode={view} />
      )}
    </>
  )
}
