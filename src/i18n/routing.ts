import { defineRouting } from "next-intl/routing"

export const routing = defineRouting({
  // Idiomas con traduccion completa en /messages. Agregar uno aca sin su JSON rompe el render.
  locales: ["es", "en"],

  // Used when no locale matches
  defaultLocale: "es",

  // Los hreflang se declaran en la metadata de cada pagina (src/lib/seo.ts), porque las paginas
  // legales tienen slugs distintos por idioma. Los Link headers automaticos de next-intl
  // apuntarian a URLs que redirigen.
  alternateLinks: false,
})
