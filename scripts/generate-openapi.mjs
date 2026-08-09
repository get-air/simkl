import { mkdir, writeFile } from "node:fs/promises"
import openapiTS, { astToString } from "openapi-typescript"

const source = "https://api.simkl.org/openapi.json"
const output = new URL("../src/generated/openapi.ts", import.meta.url)
const operationsOutput = new URL("../src/generated/operations.ts", import.meta.url)

const response = await fetch(source)

if (!response.ok) {
  throw new Error(`Unable to download ${source}: HTTP ${response.status}`)
}

const document = await response.json()
const schemas = document.components?.schemas

if (schemas && !schemas.ErrorEnvelope && schemas.ErrorResponse) {
  schemas.ErrorEnvelope = schemas.ErrorResponse
}

const nodes = await openapiTS(document, {
  alphabetize: true,
  immutable: true,
})
const banner = [
  "/**",
  ` * Generated from ${source}.`,
  " * Do not edit by hand; run `pnpm generate`.",
  " */",
  "",
].join("\n")

await mkdir(new URL("../src/generated/", import.meta.url), { recursive: true })
await writeFile(output, `${banner}${astToString(nodes)}`, "utf8")

const operations = Object.entries(document.paths).flatMap(([path, pathItem]) =>
  Object.entries(pathItem)
    .filter(([method]) => ["get", "post", "delete"].includes(method))
    .map(([method, operation]) => ({
      method,
      operationId: operation.operationId,
      path,
    })),
)

await writeFile(
  operationsOutput,
  `${banner}export const simklOperations = ${JSON.stringify(operations, null, 2)} as const\n`,
  "utf8",
)
