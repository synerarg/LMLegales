import ServicePage from "@/components/sections/servicios/ServicePage"
import { asLocale, buildMetadata, type LocalePageProps } from "@/lib/seo"
import { propIntelecualData, propIntelecualDataEng } from "@/utils/servicePages-data"
import { setRequestLocale } from "next-intl/server"
import { use } from "react"

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params
  return buildMetadata("serviceIP", asLocale(locale))
}

export default function Page({ params }: LocalePageProps) {
  const locale = asLocale(use(params).locale)
  setRequestLocale(locale)
  return (
    <ServicePage
      locale={locale}
      page="serviceIP"
      namespace="Intelectual"
      background="/assets/propInelectualBg.webp"
      data={locale === "es" ? propIntelecualData : propIntelecualDataEng}
    />
  )
}
