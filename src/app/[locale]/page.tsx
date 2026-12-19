import Nav from "@/components/Nav"
import AboutSection from "@/components/sections/about/AboutSection"
import FAQ from "@/components/sections/faq/FAQ"
import InstagramFeed from "@/components/sections/feed/InstagramFeed"
import FinalCTA from "@/components/sections/landing/FinalCTA"
import Hero from "@/components/sections/landing/Hero"
import AwardsStrip from "@/components/sections/landing/AwardsStrip"
import Media from "@/components/sections/landing/Media"
import Services from "@/components/sections/landing/Services"
import Testimonials from "@/components/sections/landing/Testimonials"
import JsonLd from "@/components/seo/JsonLd"
import { asLocale, buildMetadata, type LocalePageProps } from "@/lib/seo"
import { faqSchema } from "@/lib/structured-data"
import { useTranslations } from "next-intl"
import { setRequestLocale } from "next-intl/server"
import { preload } from "react-dom"
import { use } from "react"

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params
  return buildMetadata("home", asLocale(locale))
}

export default function Home({ params }: LocalePageProps) {
  const locale = asLocale(use(params).locale)
  setRequestLocale(locale)
  // El fondo del hero es el elemento LCP y vive en CSS: sin esto el navegador lo descubre tarde.
  preload("/assets/heroBg.webp", { as: "image", fetchPriority: "high" })

  const tNav = useTranslations("Nav")
  const tHero = useTranslations("Hero")
  const tMedia = useTranslations("Media")
  const tFAQ = useTranslations("FAQ")

  return (
    <div>
      <JsonLd data={faqSchema(locale)} />
      <Nav
        locale={locale}
        tInicio={tNav("inicio")}
        tAbout={tNav("sobreNos")}
        tContacto={tNav("contacto")}
        tServicios={tNav("servicios")}
      />
      <Hero
        locale={locale}
        title={tHero("title")}
        fact1={tHero("fact1")}
        fact2={tHero("fact2")}
        fact3={tHero("fact3")}
        cta1={tHero("cta1")}
        cta2={tHero("cta2")}
        description={tHero("description")}
      />
      {/* Premios en version quieta. Para volver al desfile: <LogoMarquee /> */}
      <AwardsStrip />
      <Services />
      <AboutSection />
      <Testimonials />
      <Media
        header={{
          eyebrow: tMedia("eyebrow"),
          title: tMedia("title"),
          subtitle: tMedia("subtitle"),
        }}
      />
      {/* <Eventos /> */}

      <InstagramFeed />

      <FAQ title={tFAQ("title")} subtitle={tFAQ("subtitle")} questions={tFAQ} />
      <FinalCTA />
    </div>
  )
}
