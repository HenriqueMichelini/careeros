import test from "node:test"
import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { createServer } from "vite"

test("standalone Lab build bundles local assets without production analytics or Profile storage access", () => {
  execFileSync("npm", ["run", "build:lab"], { stdio: "pipe" })
  const script = readFileSync("lab/web/lab.js", "utf8")
  const style = readFileSync("lab/web/lab.css", "utf8")
  assert.ok(script.length > 1000 && style.length > 100)
  for (const forbidden of [
    "figma.com",
    "careeros_profile_v2",
    "careeros_apikey",
    "localStorage",
    "sessionStorage",
    "fonts.googleapis.com",
  ])
    assert.equal(script.includes(forbidden), false, forbidden)
  assert.equal(/@import\s+url\(\s*https?:/.test(style), false)
})

test("Lab case evidence renders imported markup as literal text", async () => {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  try {
    const { CaseDetail } = await server.ssrLoadModule("/lab/ui/components.tsx")
    const literal = "<strong data-lab-marker>Evidence & context</strong>"
    const html = renderToStaticMarkup(
      createElement(CaseDetail, {
        evidence: {
          identity: "imported-case-1",
          id: "synthetic-import",
          workflow: "profile_ingestion",
          language: "en",
          kind: "workflow",
          engineState: "completed",
          assertionVerdict: "pass",
          operationalOutcome: "completed",
          unavailableReasons: [],
          source: { text: literal },
        },
      }),
    )
    assert.ok(
      html.includes(
        "&lt;strong data-lab-marker&gt;Evidence &amp; context&lt;/strong&gt;",
      ),
      "imported evidence text was lost or rendered as markup",
    )
    assert.doesNotMatch(html, /<strong data-lab-marker(?:\s|>)/)
  } finally {
    await server.close()
  }
})
