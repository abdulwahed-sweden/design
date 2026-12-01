import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { getUnit, getUnits } from "@/lib/units"
import { UnitCover } from "@/registry/atlas/learning/unit-cover"
import { unitToMarkdown } from "@/registry/atlas/learning/unit-to-markdown"

import { UnitView } from "../../_components/unit-view"

type Props = { params: Promise<{ id: string }> }

export function generateStaticParams() {
  return getUnits().map((u) => ({ id: u.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getUnit((await params).id)?.title ?? "Enhet" }
}

export default async function UnitPage({ params }: Props) {
  const unit = getUnit((await params).id)
  if (!unit) notFound()
  const markdown = {
    learn: unitToMarkdown(unit, "learn"),
    practice: unitToMarkdown(unit, "practice"),
    assess: unitToMarkdown(unit, "assess"),
    review: unitToMarkdown(unit, "review"),
  }
  return (
    <>
      <UnitCover unit={unit} />
      <UnitView unit={unit} markdown={markdown} />
    </>
  )
}
