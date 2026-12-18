import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { getTranslations } from "next-intl/server"
import { routing } from "@/i18n/routing"

// Imagen para compartir en redes, WhatsApp, LinkedIn y para las tarjetas de los buscadores con IA.
// Se genera en el build, una por idioma, y la heredan todas las paginas del sitio.
export const alt = "Litvin Marzorati Legales"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Hero" })
  const tAwards = await getTranslations({ locale, namespace: "Awards" })

  const fonts = join(process.cwd(), "src/app/[locale]/fonts")
  const [serif, sans, logo] = await Promise.all([
    readFile(join(fonts, "DMSerifDisplay-Regular.ttf")),
    readFile(join(fonts, "Poppins-Regular.otf")),
    readFile(join(process.cwd(), "public/logo-new-cream.png")),
  ])
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#000000",
          color: "#f0e9d9",
          fontFamily: "Poppins",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={204} height={120} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontFamily: "DM Serif", fontSize: 64, lineHeight: 1.1, maxWidth: 960 }}>
            {t("title")}
          </div>
          <div style={{ fontSize: 26, color: "#cabea6", maxWidth: 1000, lineHeight: 1.45 }}>
            {t("description")}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            color: "#a6a094",
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          <span>lmlegales.com.ar</span>
          <span>{`${tAwards("label")}: Chambers · Legal 500 · WTR 1000`}</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "DM Serif", data: serif, style: "normal", weight: 400 },
        { name: "Poppins", data: sans, style: "normal", weight: 400 },
      ],
    }
  )
}
