import clsx from "clsx"
import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import "./globals.css"
import Footer from "@/components/sections/Footer"
import { TagManagerProvider } from "@/context/TagManager"
import { NextIntlClientProvider, hasLocale } from "next-intl"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { notFound } from "next/navigation"
import FacebookPixel from "@/components/facebook-pixel/facebook-pixel"
import ChatLauncher from "@/components/sections/chatbot/ChatLauncher"
import FloatingButton from "@/components/sections/FloatingButton"
import JsonLd from "@/components/seo/JsonLd"
import { routing } from "@/i18n/routing"
import { OG_LOCALE, SITE_NAME, SITE_URL, ogImages, type Locale } from "@/lib/seo"
import { siteSchema } from "@/lib/structured-data"

const poppins = localFont({
  variable: "--font-poppins",
  src: [
    {
      path: "./fonts/Poppins-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Poppins-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
})

const meshedDisplay = localFont({
  variable: "--font-meshedDisplay",
  src: [
    {
      path: "./fonts/MeshedDisplay-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/MeshedDisplay-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/MeshedDisplay-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
})

// Solo titulos de secciones mas abajo: no se precarga para no competir con las fuentes del hero.
const dmSerif = localFont({
  variable: "--font-dmSerif",
  preload: false,
  src: [
    {
      path: "./fonts/DMSerifDisplay-Regular.woff2",
      weight: "400",
      style: "normal",
    },
  ],
})

// Color de marca para la UI del navegador. Metadata no puede leer CSS, por eso es el
// unico valor hex fuera de globals.css (ver docs/color-system.md).
export const viewport: Viewport = {
  themeColor: "#f0e9d9",
}

// Las dos versiones de idioma se generan en el build (HTML estatico, servido desde la CDN).
// Cualquier otro primer segmento (/wp-admin, /fr, ...) es un 404 y no una copia de la home.
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}
export const dynamicParams = false

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) return {}
  const t = await getTranslations({ locale, namespace: "Metadata" })
  // Solo valores comunes. Canonical y hreflang los pone cada pagina con buildMetadata: si se pusieran
  // aca, las paginas sin metadata propia (pago, 404) heredarian el canonical de la home.
  return {
    description: t("home.description"),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      images: ogImages(locale),
    },
    twitter: { card: "summary_large_image", images: ogImages(locale) },
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("home.title"),
      template: `%s | ${SITE_NAME}`,
    },
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    formatDetection: { telephone: false, email: false, address: false },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    other: {
      "facebook-domain-verification": "fgq8xipe10elrapblrnyhtyevriw09",
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  return (
    <html lang={locale}>
      <body
        className={clsx(
          poppins.variable,
          meshedDisplay.variable,
          dmSerif.variable,
          "bg-surface-page",
          "font-poppins"
        )}
      >
        <JsonLd data={siteSchema(locale as Locale)} />
        <FacebookPixel />

        <NextIntlClientProvider>
          <TagManagerProvider>
            {/* overflow-x-clip y no overflow-hidden: recorta el desborde horizontal igual, pero sin anular
                los position: sticky de adentro (columna del FAQ). */}
            <main className="flex flex-col overflow-x-clip">{children}</main>
            <Footer />
            <ChatLauncher />
            <FloatingButton
              phoneNumber="5491163606526"
              label={locale === "es" ? "Escribinos por WhatsApp" : "Chat with us on WhatsApp"}
            />
          </TagManagerProvider>
        </NextIntlClientProvider>

        {/* Loona: atribución de clics de anuncios (Google/Meta) */}
        <script
          async
          src="https://loona.com.ar/ads.js"
          data-key="lna_pk_vnswm4f2fre3xyo37eschvhf"
        />
        {/* Loona: envía al CRM los formularios con inputs `email` o `phone` (ver ContactForm) */}
        <script
          async
          src="https://loona.com.ar/forms-capture.js"
          data-connection="formulario-de-contacto-web-bc776"
        />
      </body>
    </html>
  )
}
