"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Halftone } from "@/registry/atlas/graphics/halftone"
import {
  ExerciseCard,
  type ExerciseStatus,
} from "@/registry/atlas/learning/exercise-card"
import { Formula, Fraction } from "@/registry/atlas/learning/formula"

import { usePractice } from "./progress"

const field =
  "font-formula text-formula bg-transparent border-input focus-visible:outline-ring w-[2.6ch] rounded-xs border-2 text-center tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2"

function useExercise(n: number) {
  const { markSolved } = usePractice()
  const [status, setStatus] = React.useState<ExerciseStatus>("idle")
  const resolve = (ok: boolean) => {
    setStatus(ok ? "correct" : "incorrect")
    if (ok) markSolved(n)
  }
  return { status, resolve, reset: () => setStatus("idle") }
}

function ExpandExercise() {
  const { status, resolve, reset } = useExercise(1)
  const [value, setValue] = React.useState("")
  const answer = value.trim()
  return (
    <ExerciseCard
      number={1}
      status={status}
      onCheck={() => resolve(answer === "4")}
      prompt={
        <>
          Förläng{" "}
          <Formula>
            <Fraction numerator={1} denominator={2} />
          </Formula>{" "}
          så att nämnaren blir 8.
        </>
      }
      hint="Med vilket tal multiplicerar du 2 för att få 8? Gör samma sak med täljaren."
      correct={<>1 · 4 = 4 och 2 · 4 = 8. Alltså är 1/2 = 4/8.</>}
      incorrect={
        answer === "7" ? (
          <>
            Du har lagt till 6, men då ändras värdet. Nämnaren multiplicerades
            med 4 (2 · 4 = 8), så täljaren ska också multipliceras med 4: 1 · 4
            = 4.
          </>
        ) : (
          <>
            Nämnaren multiplicerades med 4 (2 · 4 = 8). Gör samma sak med
            täljaren: 1 · 4 = ?
          </>
        )
      }
    >
      <Formula className="flex items-center gap-3">
        <Fraction numerator={1} denominator={2} />
        <span aria-hidden="true">=</span>
        <span className="inline-flex flex-col items-center gap-1">
          <label className="sr-only" htmlFor="ex1">
            Täljare
          </label>
          <input
            id="ex1"
            inputMode="numeric"
            autoComplete="off"
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              reset()
            }}
            className={field}
          />
          <span className="w-full border-t-[0.09em] border-foreground pt-1 text-center">
            8
          </span>
        </span>
      </Formula>
    </ExerciseCard>
  )
}

function SimplifyExercise() {
  const { status, resolve, reset } = useExercise(2)
  const [n, setN] = React.useState("")
  const [d, setD] = React.useState("")
  const a = Number(n)
  const b = Number(d)
  const equivalent = b > 0 && a * 9 === b * 6
  return (
    <ExerciseCard
      number={2}
      status={status}
      onCheck={() => resolve(a === 2 && b === 3)}
      prompt={
        <>
          Förkorta{" "}
          <Formula>
            <Fraction numerator={6} denominator={9} />
          </Formula>{" "}
          så långt det går.
        </>
      }
      hint="Vilket är det största tal som både 6 och 9 är delbara med?"
      correct={
        <>
          6 / 3 = 2 och 9 / 3 = 3. Mer går inte att förkorta: 2 och 3 har ingen
          gemensam delare.
        </>
      }
      incorrect={
        equivalent ? (
          <>
            {n}/{d} är likvärdigt med 6/9, men det går att förkorta mer. Leta
            efter ett tal som delar både {n} och {d}.
          </>
        ) : (
          <>Både 6 och 9 är delbara med 3. Dela täljaren och nämnaren med 3.</>
        )
      }
    >
      <Formula className="flex items-center gap-3">
        <Fraction numerator={6} denominator={9} />
        <span aria-hidden="true">=</span>
        <span className="inline-flex flex-col items-center gap-1">
          <label className="sr-only" htmlFor="ex2n">
            Täljare
          </label>
          <input
            id="ex2n"
            inputMode="numeric"
            autoComplete="off"
            value={n}
            onChange={(e) => {
              setN(e.target.value)
              reset()
            }}
            className={field}
          />
          <span
            aria-hidden="true"
            className="w-full border-t-[0.09em] border-foreground"
          />
          <label className="sr-only" htmlFor="ex2d">
            Nämnare
          </label>
          <input
            id="ex2d"
            inputMode="numeric"
            autoComplete="off"
            value={d}
            onChange={(e) => {
              setD(e.target.value)
              reset()
            }}
            className={field}
          />
        </span>
      </Formula>
    </ExerciseCard>
  )
}

const choices = ["4/10", "6/15", "4/7", "8/20"] as const

function OddOneOutExercise() {
  const { status, resolve, reset } = useExercise(3)
  const [choice, setChoice] = React.useState<(typeof choices)[number] | null>(
    null
  )
  return (
    <ExerciseCard
      number={3}
      status={status}
      onCheck={() => resolve(choice === "4/7")}
      prompt={
        <>
          Vilket bråk är <em>inte</em> likvärdigt med{" "}
          <Formula>
            <Fraction numerator={2} denominator={5} />
          </Formula>
          ?
        </>
      }
      hint="Kontrollera om täljare och nämnare har multiplicerats med samma tal."
      correct={
        <>
          4/7 får man genom att lägga till 2 i både täljare och nämnare.
          Addition ger inte ett likvärdigt bråk.
        </>
      }
      incorrect={
        choice ? (
          <>
            {choice} är likvärdigt med 2/5: täljare och nämnare är
            multiplicerade med samma tal. Leta efter bråket där man i stället
            har lagt till samma tal.
          </>
        ) : (
          <>Välj ett av bråken först.</>
        )
      }
    >
      <fieldset>
        <legend className="sr-only">Svarsalternativ</legend>
        <div className="flex flex-wrap gap-3">
          {choices.map((c) => {
            const [num, den] = c.split("/")
            const selected = choice === c
            return (
              <label
                key={c}
                className={cn(
                  "flex cursor-pointer items-center rounded-xs border-2 px-4 py-2 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input hover:border-foreground"
                )}
              >
                <input
                  type="radio"
                  name="ex3"
                  value={c}
                  checked={selected}
                  onChange={() => {
                    setChoice(c)
                    reset()
                  }}
                  className="sr-only"
                />
                <Formula>
                  <Fraction numerator={num} denominator={den} />
                </Formula>
              </label>
            )
          })}
        </div>
      </fieldset>
    </ExerciseCard>
  )
}

/** Progress as halftone: a solved exercise fills its cell with dots. */
function PracticeProgress() {
  const { solved } = usePractice()
  return (
    <div className="flex items-center gap-4">
      <ol
        className="flex gap-1.5"
        aria-label={`${solved.size} av 3 övningar klara`}
      >
        {[1, 2, 3].map((n) => (
          <li
            key={n}
            className="relative h-6 w-14 overflow-hidden rounded-xs border border-foreground"
          >
            {solved.has(n) ? (
              <Halftone
                width={56}
                height={24}
                step={4}
                tone={(u) => 1 - u * 0.4}
                className="absolute inset-0 size-full"
              />
            ) : null}
          </li>
        ))}
      </ol>
      <span
        className="font-ui text-caption font-medium text-muted-foreground tabular-nums"
        aria-hidden="true"
      >
        {solved.size}/3 klara
      </span>
    </div>
  )
}

export function Practice() {
  return (
    <div className="space-y-6">
      <PracticeProgress />
      <ExpandExercise />
      <SimplifyExercise />
      <OddOneOutExercise />
    </div>
  )
}
