import GuideTemplate from "@/components/content/GuideTemplate"
import { GUIDES } from "@/content/guides"
import { asLocale, buildMetadata, type LocalePageProps } from "@/lib/seo"
import { setRequestLocale } from "next-intl/server"
import { use } from "react"

const guide = GUIDES.find((g) => g.page === "guideOpposition")!

// Muestra honorarios que cambian el 1/01/2027 (src/lib/pricing.ts): se regenera cada hora.
export const revalidate = 3600

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params
  return buildMetadata("guideOpposition", asLocale(locale), { absoluteTitle: true })
}

export default function Page({ params }: LocalePageProps) {
  const locale = asLocale(use(params).locale)
  setRequestLocale(locale)
  return <GuideTemplate guide={guide} locale={locale} />
}
