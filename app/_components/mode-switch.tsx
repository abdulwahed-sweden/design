"use client"

import * as React from "react"

type Mode = "paper" | "ink"
const KEY = "atlas-mode"

function readMode(): Mode {
  return document.documentElement.getAttribute("data-mode") === "ink"
    ? "ink"
    : "paper"
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-mode"],
  })
  return () => observer.disconnect()
}

/** Paper/Ink switch. The current mode is inverted, like every selection in Atlas. */
export function ModeSwitch() {
  // The mode lives on <html data-mode>; null while rendering on the server.
  const mode = React.useSyncExternalStore<Mode | null>(
    subscribe,
    readMode,
    () => null
  )

  function choose(next: Mode) {
    document.documentElement.setAttribute("data-mode", next)
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // Storage can be unavailable (private mode); the switch still works.
    }
  }

  return (
    <div
      role="group"
      aria-label="Läge"
      className="flex rounded-xs border border-foreground p-0.5 font-ui"
    >
      {(
        [
          ["paper", "Papper"],
          ["ink", "Bläck"],
        ] as const
      ).map(([value, label]) => (
        <button
          key={value}
          type="button"
          aria-pressed={mode === value}
          onClick={() => choose(value)}
          className="rounded-[1px] px-3 py-1.5 text-caption font-medium transition-colors aria-pressed:bg-primary aria-pressed:text-primary-foreground"
        >
          {label}
        </button>
      ))}
    </div>
  )
}

/** Runs before paint: stored choice, else the system preference. */
export const modeScript = `(function(){try{var m=localStorage.getItem("${KEY}");if(m!=="paper"&&m!=="ink"){m=matchMedia("(prefers-color-scheme: dark)").matches?"ink":"paper"}document.documentElement.setAttribute("data-mode",m)}catch(e){}})()`
