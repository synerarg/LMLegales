// Capturas de pantalla de todas las rutas del sitio, desktop y mobile.
// Uso: node scripts/screenshots.mjs --base http://localhost:3000 --out .screenshots --label before
import { chromium } from "@playwright/test"
import { mkdirSync } from "fs"
import { join } from "path"

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`)
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback
}

const BASE = arg("base", "http://localhost:3000")
const OUT = join(arg("out", ".screenshots"), arg("label", "shots"))
mkdirSync(OUT, { recursive: true })

const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
}

// URLs publicas (localizadas): ver src/i18n/pathnames.mjs.
const PATHS = {
  es: {
    about: "/sobre-nosotros",
    contacto: "/contacto",
    "brand-register": "/registro-de-marca-online",
    "consulta-disponibilidad": "/consulta-disponibilidad",
    guia: "/como-registrar-una-marca",
    niza: "/clases-de-niza",
    "servicios-registro-de-marca": "/servicios/registro-de-marca",
    "servicios-propiedad-intelectual": "/servicios/propiedad-intelectual",
    "servicios-asesoramiento-general": "/servicios/asesoramiento-general",
    "servicios-internet": "/servicios/internet",
    "servicios-emprendedores": "/servicios/emprendedores",
    "servicios-metaverso-e-ia": "/servicios/metaverso-e-ia",
    privacidad: "/politica-privacidad",
    descargo: "/descargo-de-responsabilidad",
    condiciones: "/condiciones-de-uso",
    honorarios: "/honorarios",
    faq: "/preguntas-frecuentes",
    prensa: "/prensa",
    renovacion: "/renovacion-de-marca",
    oposicion: "/oposicion-de-marca",
    patentes: "/patentes-y-modelos-de-utilidad",
    "derecho-de-autor": "/registro-de-derecho-de-autor-y-software",
    exterior: "/registro-de-marca-en-el-exterior",
    "perfil-melisa": "/equipo/melisa-litvin",
    "perfil-osvaldo": "/equipo/osvaldo-marzorati",
  },
  en: {
    about: "/about",
    contacto: "/contact",
    "brand-register": "/register-trademark-online",
    "consulta-disponibilidad": "/trademark-availability-check",
    guia: "/how-to-register-a-trademark-in-argentina",
    niza: "/nice-classification",
    "servicios-registro-de-marca": "/services/trademark-registration",
    "servicios-propiedad-intelectual": "/services/intellectual-property",
    "servicios-asesoramiento-general": "/services/business-legal-advice",
    "servicios-internet": "/services/internet-law",
    "servicios-emprendedores": "/services/startups-and-entrepreneurs",
    "servicios-metaverso-e-ia": "/services/ai-and-metaverse",
    privacidad: "/privacy-policy",
    descargo: "/disclaimer",
    condiciones: "/terms-of-use",
    honorarios: "/fees",
    faq: "/faq",
    prensa: "/press",
    renovacion: "/trademark-renewal-in-argentina",
    oposicion: "/trademark-opposition-in-argentina",
    patentes: "/patents-and-utility-models-in-argentina",
    "derecho-de-autor": "/copyright-and-software-registration-in-argentina",
    exterior: "/international-trademark-registration",
    "perfil-melisa": "/team/melisa-litvin",
    "perfil-osvaldo": "/team/osvaldo-marzorati",
  },
}

const PAGES = [
  ...["es", "en"].flatMap((l) => [
    { slug: `${l}-home`, path: `/${l}` },
    ...Object.entries(PATHS[l]).map(([name, path]) => ({ slug: `${l}-${name}`, path: `/${l}${path}` })),
  ]),
  {
    slug: "es-payment",
    path: "/es/payment?name=Prueba&email=prueba%40lmlegales.com.ar&registration=20-12345678-9&enterprisePhone=1140000000&price=150000",
  },
  { slug: "es-payment-success", path: "/es/payment/success" },
  { slug: "es-payment-failure", path: "/es/payment/failure" },
  { slug: "es-payment-pending", path: "/es/payment/pending" },
]

// Estados interactivos que se capturan solo en el viewport (no full page).
const STATES = [
  {
    slug: "es-home-chatbot-open",
    path: "/es",
    viewport: "desktop",
    action: async (page) => {
      await page.locator("div.fixed.bottom-6.right-6 button").first().click()
      await page.waitForTimeout(900)
    },
  },
  {
    slug: "es-home-mobile-menu-open",
    path: "/es",
    viewport: "mobile",
    action: async (page) => {
      await page.locator("header.fixed.top-0 button").first().click()
      await page.waitForTimeout(600)
    },
  },
  {
    slug: "es-home-nav-scrolled",
    path: "/es",
    viewport: "desktop",
    action: async (page) => {
      await page.mouse.wheel(0, 700)
      await page.waitForTimeout(500)
    },
  },
]

// Congela animaciones CSS para que las capturas antes/después sean comparables.
const FREEZE_CSS = `
  *, *::before, *::after {
    animation-play-state: paused !important;
    transition-duration: 0s !important;
    caret-color: transparent !important;
  }
`

const browser = await chromium.launch()
const failures = []

for (const [vpName, viewport] of Object.entries(VIEWPORTS)) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 })
  const page = await context.newPage()
  page.setDefaultNavigationTimeout(180_000)

  for (const p of PAGES) {
    const file = join(OUT, `${p.slug}--${vpName}.png`)
    try {
      await page.goto(BASE + p.path, { waitUntil: "load" })
      await page.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => {})
      await page.addStyleTag({ content: FREEZE_CSS })
      await page.waitForTimeout(800)
      await page.screenshot({ path: file, fullPage: true })
      console.log("ok  ", file)
    } catch (e) {
      failures.push({ path: p.path, vpName, error: String(e).split("\n")[0] })
      console.log("FAIL", p.path, vpName, String(e).split("\n")[0])
    }
  }

  for (const s of STATES.filter((s) => s.viewport === vpName)) {
    const file = join(OUT, `${s.slug}--${vpName}.png`)
    try {
      await page.goto(BASE + s.path, { waitUntil: "load" })
      await page.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => {})
      await page.waitForTimeout(500)
      await s.action(page)
      await page.addStyleTag({ content: FREEZE_CSS })
      await page.waitForTimeout(300)
      await page.screenshot({ path: file, fullPage: false })
      console.log("ok  ", file)
    } catch (e) {
      failures.push({ path: s.slug, vpName, error: String(e).split("\n")[0] })
      console.log("FAIL", s.slug, vpName, String(e).split("\n")[0])
    }
  }

  await context.close()
}

await browser.close()
console.log(`\nListo. Fallas: ${failures.length}`)
if (failures.length) console.table(failures)
