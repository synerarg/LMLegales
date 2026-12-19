import createNextIntlPlugin from "next-intl/plugin"
import { pathnames } from "./src/i18n/pathnames.mjs"

const withNextIntl = createNextIntlPlugin()

// Redirecciones 308 hacia el slug localizado de cada pagina (src/i18n/pathnames.mjs):
// - la ruta interna vieja: /es/about -> /es/sobre-nosotros, /en/servicios/internet -> /en/services/internet-law
// - el slug del otro idioma: /es/privacy-policy -> /es/politica-privacidad, /en/contacto -> /en/contact
// El middleware de next-intl ya redirige, pero con 307 (temporal); estas son permanentes y pasan la
// autoridad de las URLs ya indexadas.
const locales = ["es", "en"]
const localizedRedirects = () => {
  const bySource = new Map()
  for (const [internal, value] of Object.entries(pathnames)) {
    const slug = (locale) => (typeof value === "string" ? value : value[locale])
    for (const locale of locales) {
      const target = slug(locale)
      const candidates = [internal, ...locales.map(slug)]
      for (const from of candidates) {
        if (from === target || from === "/") continue
        const source = `/${locale}${from}`.replace(/\[(\w+)\]/g, ":$1")
        if (!bySource.has(source)) {
          bySource.set(source, {
            source,
            destination: `/${locale}${target}`.replace(/\[(\w+)\]/g, ":$1"),
            permanent: true,
          })
        }
      }
    }
  }
  return [...bySource.values()]
}

// Imagenes de /public sin hash en el nombre: se cachean una semana y se revalidan en segundo plano.
// Si se reemplaza una imagen conviene cambiarle el nombre para que se vea al instante.
const staticImageCache = [
  "assets",
  "awards",
  "hero",
  "icons",
  "instagram",
  "media",
  "socials",
  "team",
].map((dir) => ({
  source: `/${dir}/:path*`,
  headers: [
    {
      key: "Cache-Control",
      value: "public, max-age=604800, stale-while-revalidate=86400",
    },
  ],
}))

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/media",
        destination: "/",
        permanent: true,
      },
      {
        source: "/melisalitvin",
        destination: "/",
        permanent: true,
      },
      {
        source: "/nosotros",
        destination: "/es/sobre-nosotros",
        permanent: true,
      },
      {
        source: "/novedades",
        destination: "/",
        permanent: true,
      },
      {
        source: "/:locale(es|en)/home",
        destination: "/:locale",
        permanent: true,
      },
      ...localizedRedirects(),
    ]
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
        ],
      },
      ...staticImageCache,
    ]
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lmlegales.com.ar",
      },
      {
        protocol: "https",
        hostname: "www.lmlegales.com.ar",
      },
      {
        protocol: "https",
        hostname: "lmlegales.vercel.app",
      },
    ],
  },
}

export default withNextIntl(nextConfig)
