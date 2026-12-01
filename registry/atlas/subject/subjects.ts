import type { SubjectIconName } from "@/registry/atlas/icons/subject-icon-data"

export type Subject = {
  id: SubjectIconName
  /** Swedish subject name. */
  name: string
  /** Skolverket subject code (grundskolan). */
  code: string
  /** Typographic mark on the cover. */
  mark: string
}

/** Identity is pattern + icon + mark. There are no subject colours. */
export const subjects: readonly Subject[] = [
  { id: "mathematics", name: "Matematik", code: "MA", mark: "a² + b² = c²" },
  { id: "swedish", name: "Svenska", code: "SV", mark: "Å · Ä · Ö" },
  { id: "english", name: "Engelska", code: "EN", mark: "Hello, world" },
  { id: "physics", name: "Fysik", code: "FY", mark: "F = m · a" },
  { id: "chemistry", name: "Kemi", code: "KE", mark: "2H₂ + O₂ → 2H₂O" },
  { id: "biology", name: "Biologi", code: "BI", mark: "Homo sapiens" },
  { id: "geography", name: "Geografi", code: "GE", mark: "59°20′N · 18°04′E" },
  { id: "history", name: "Historia", code: "HI", mark: "MDXXIII" },
  {
    id: "social-studies",
    name: "Samhällskunskap",
    code: "SH",
    mark: "§ 1 · en person, en röst",
  },
  {
    id: "religious-studies",
    name: "Religionskunskap",
    code: "RE",
    mark: "Etik · Tro · Livsfrågor",
  },
  { id: "technology", name: "Teknik", code: "TK", mark: "1 0 1 1 0 0 1 0" },
  { id: "arts", name: "Bild", code: "BL", mark: "Ars longa, vita brevis" },
  { id: "music", name: "Musik", code: "MU", mark: "4/4 · 120 bpm" },
  {
    id: "physical-education",
    name: "Idrott och hälsa",
    code: "IDH",
    mark: "100 m · 9,58 s",
  },
  {
    id: "home-economics",
    name: "Hem- och konsumentkunskap",
    code: "HKK",
    mark: "1 dl = 100 ml",
  },
  { id: "crafts", name: "Slöjd", code: "SL", mark: "2 räta · 2 aviga" },
]

export function getSubject(id: string): Subject | undefined {
  return subjects.find((s) => s.id === id)
}
