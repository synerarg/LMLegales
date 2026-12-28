import { jsonLd } from "@/lib/seo"

// JSON-LD como <script> nativo (no next/script): son datos, no codigo a ejecutar.
// Acepta el objeto o la promesa que lo devuelve (los generadores de src/lib/structured-data.ts son async).
const JsonLd = async ({ data }: { data: unknown }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: jsonLd(await data) }}
  />
)

export default JsonLd
