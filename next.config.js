import createNextIntlPlugin from "next-intl/plugin"

const withNextIntl = createNextIntlPlugin()

// Las paginas legales tienen un slug por idioma. La version cruzada (/en/politica-privacidad,
// /es/terms-of-use) mostraba el texto en otro idioma y duplicaba contenido: ahora redirige.
const legalSlugs = [
  { es: "politica-privacidad", en: "privacy-policy" },
  { es: "descargo-de-responsabilidad", en: "disclaimer" },
  { es: "condiciones-de-uso", en: "terms-of-use" },
]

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
        destination: "/es/about",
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
      ...legalSlugs.flatMap(({ es, en }) => [
        { source: `/en/${es}`, destination: `/en/${en}`, permanent: true },
        { source: `/es/${en}`, destination: `/es/${es}`, permanent: true },
      ]),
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
