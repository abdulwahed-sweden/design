"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Feedback } from "@/registry/atlas/learning/feedback"
import { Formula, Fraction } from "@/registry/atlas/learning/formula"
import { Button } from "@/registry/atlas/ui/button"

import { usePractice } from "./progress"

export function Assessment() {
  const { solved } = usePractice()
  const unlocked = solved.size === 3
  const [text, setText] = React.useState("")
  const [submitted, setSubmitted] = React.useState(false)

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <div className="flex items-center justify-center gap-6 py-6 sm:gap-10">
          <Formula className="text-[clamp(3rem,8vw,6rem)]">
            <Fraction numerator={3} denominator={4} />
          </Formula>
          <span className="font-display text-display-l italic">eller</span>
          <Formula className="text-[clamp(3rem,8vw,6rem)]">
            <Fraction numerator={9} denominator={12} />
          </Formula>
        </div>
        {!unlocked ? (
          <p className="mt-6 flex items-center gap-3 rounded-xs border-2 border-dashed border-foreground px-4 py-3 font-ui text-ui">
            <span aria-hidden="true" className="font-display text-title-3">
              ⊘
            </span>
            Låst tills övningarna är klara ({solved.size}/3). Det här är en
            demo, så du kan ändå svara.
          </p>
        ) : (
          <p className="ink-wipe mt-6 rounded-xs bg-primary px-4 py-3 font-ui text-ui text-primary-foreground">
            Övningarna är klara. Nu kan du visa vad du kan.
          </p>
        )}
      </div>

      <form
        className={cn(
          "space-y-4 transition-opacity",
          !unlocked && "opacity-70"
        )}
        onSubmit={(e) => {
          e.preventDefault()
          if (text.trim()) setSubmitted(true)
        }}
      >
        <label
          htmlFor="assessment"
          className="block font-text text-title-3 font-bold"
        >
          Är 3/4 och 9/12 lika stora? Förklara varför.
        </label>
        <textarea
          id="assessment"
          rows={6}
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            setSubmitted(false)
          }}
          className="w-full rounded-xs border-2 border-input bg-background p-4 font-text text-body-l focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          placeholder="Skriv ditt svar och din förklaring här."
        />
        <Button type="submit" size="lg">
          Lämna in
        </Button>
        {submitted ? (
          <Feedback kind="hint" label="Jämför med ett fullständigt svar">
            Ja, de är lika stora. Om man delar varje fjärdedel i tre lika stora
            delar blir det tolftedelar, och tre fjärdedelar blir 3 · 3 = 9
            tolftedelar. Täljare och nämnare har multiplicerats med samma tal,
            3, så värdet är detsamma.
          </Feedback>
        ) : null}
      </form>
    </div>
  )
}
