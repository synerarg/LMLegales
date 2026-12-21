import { defineRouting } from "next-intl/routing"
import { pathnames } from "./pathnames.mjs"

export const routing = defineRouting({
  // Idiomas con traduccion completa en /messages. Agregar uno aca sin su JSON rompe el render.
  locales: ["es", "en"],

  // Used when no locale matches
  defaultLocale: "es",

  // Los hreflang se declaran en la metadata de cada pagina (src/lib/seo.ts). Los Link headers
  // automaticos de next-intl serian redundantes.
  alternateLinks: false,

  // Slugs por idioma: ver ./pathnames.mjs.
  pathnames,
})

export type AppPathname = keyof typeof routing.pathnames
