// URL publica de cada pagina en cada idioma. La clave es la carpeta en src/app/[locale];
// el valor, el slug que ve el usuario y el buscador. next-intl reescribe uno al otro, y next.config.js
// genera con este mismo mapa las redirecciones 308 de las URLs viejas (/es/about -> /es/sobre-nosotros).
// Es .mjs para que lo puedan importar tanto routing.ts como next.config.js.
export const pathnames = /** @type {const} */ ({
  "/": "/",
  "/about": { es: "/sobre-nosotros", en: "/about" },
  "/contacto": { es: "/contacto", en: "/contact" },
  "/consulta-disponibilidad": {
    es: "/consulta-disponibilidad",
    en: "/trademark-availability-check",
  },
  "/brand-register": {
    es: "/registro-de-marca-online",
    en: "/register-trademark-online",
  },
  "/como-registrar-una-marca": {
    es: "/como-registrar-una-marca",
    en: "/how-to-register-a-trademark-in-argentina",
  },
  "/clases-de-niza": { es: "/clases-de-niza", en: "/nice-classification" },
  "/equipo/[slug]": { es: "/equipo/[slug]", en: "/team/[slug]" },
  "/honorarios": { es: "/honorarios", en: "/fees" },
  "/preguntas-frecuentes": { es: "/preguntas-frecuentes", en: "/faq" },
  "/prensa": { es: "/prensa", en: "/press" },
  "/renovacion-de-marca": {
    es: "/renovacion-de-marca",
    en: "/trademark-renewal-in-argentina",
  },
  "/oposicion-de-marca": {
    es: "/oposicion-de-marca",
    en: "/trademark-opposition-in-argentina",
  },
  "/patentes": {
    es: "/patentes-y-modelos-de-utilidad",
    en: "/patents-and-utility-models-in-argentina",
  },
  "/derecho-de-autor-y-software": {
    es: "/registro-de-derecho-de-autor-y-software",
    en: "/copyright-and-software-registration-in-argentina",
  },
  "/marcas-en-el-exterior": {
    es: "/registro-de-marca-en-el-exterior",
    en: "/international-trademark-registration",
  },
  "/servicios/registro-de-marca": {
    es: "/servicios/registro-de-marca",
    en: "/services/trademark-registration",
  },
  "/servicios/propiedad-intelectual": {
    es: "/servicios/propiedad-intelectual",
    en: "/services/intellectual-property",
  },
  "/servicios/asesoramiento-general": {
    es: "/servicios/asesoramiento-general",
    en: "/services/business-legal-advice",
  },
  "/servicios/internet": {
    es: "/servicios/internet",
    en: "/services/internet-law",
  },
  "/servicios/emprendedores": {
    es: "/servicios/emprendedores",
    en: "/services/startups-and-entrepreneurs",
  },
  "/servicios/metaverso-e-ia": {
    es: "/servicios/metaverso-e-ia",
    en: "/services/ai-and-metaverse",
  },
  "/politica-privacidad": {
    es: "/politica-privacidad",
    en: "/privacy-policy",
  },
  "/descargo-de-responsabilidad": {
    es: "/descargo-de-responsabilidad",
    en: "/disclaimer",
  },
  "/condiciones-de-uso": {
    es: "/condiciones-de-uso",
    en: "/terms-of-use",
  },
  // Retorno de Mercado Pago: mismas rutas en los dos idiomas (las back_urls ya apuntan aca).
  "/payment": "/payment",
  "/payment/success": "/payment/success",
  "/payment/failure": "/payment/failure",
  "/payment/pending": "/payment/pending",
})
