"use client"

import * as React from "react"

/** Demo-only lesson state: which practice exercises are solved. */
const PracticeContext = React.createContext<{
  solved: Set<number>
  markSolved: (n: number) => void
} | null>(null)

export function LessonProgress({ children }: { children: React.ReactNode }) {
  const [solved, setSolved] = React.useState<Set<number>>(() => new Set())
  const markSolved = React.useCallback(
    (n: number) =>
      setSolved((prev) => (prev.has(n) ? prev : new Set(prev).add(n))),
    []
  )
  return (
    <PracticeContext.Provider value={{ solved, markSolved }}>
      {children}
    </PracticeContext.Provider>
  )
}

export function usePractice() {
  const context = React.useContext(PracticeContext)
  if (!context)
    throw new Error("usePractice must be used inside <LessonProgress>")
  return context
}
