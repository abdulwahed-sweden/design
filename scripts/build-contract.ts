/**
 * Generates TypeScript types from the LearningUnit JSON Schema (the single
 * source of the contract).
 *
 * Outputs (identical, generated, drift-checked in CI):
 *   contract/types.ts                         canonical
 *   registry/atlas/learning/unit-types.ts     the copy shipped in the registry
 */
import { readFileSync, writeFileSync } from "node:fs"
import { compile, type JSONSchema } from "json-schema-to-typescript"

const schema = JSON.parse(
  readFileSync("contract/learning-unit.schema.json", "utf8")
) as JSONSchema

const body = await compile(schema, "LearningUnit", {
  bannerComment: "",
  additionalProperties: false,
  unreachableDefinitions: true,
  // Counts (1–4 criteria, …) are enforced by the validator; arrays stay arrays.
  ignoreMinAndMaxItems: true,
  style: {
    semi: false,
    singleQuote: false,
    trailingComma: "es5",
    printWidth: 100,
  },
})

const banner = `/**
 * LearningUnit contract types. Generated from contract/learning-unit.schema.json
 * by scripts/build-contract.ts. Do not edit by hand.
 */
`
const out = banner + "\n" + body
writeFileSync("contract/types.ts", out)
writeFileSync("registry/atlas/learning/unit-types.ts", out)
console.log(
  "Generated contract/types.ts and registry/atlas/learning/unit-types.ts."
)
