import CtaButton from "@/components/inputs/Button"
import PageShell, { H2 } from "@/components/content/PageShell"
import JsonLd from "@/components/seo/JsonLd"
import { BIOS } from "@/content/bios"
import { routing } from "@/i18n/routing"
import {
  OG_LOCALE,
  SITE_NAME,
  SITE_URL,
  asLocale,
  localePath,
  ogImages,
  type Locale,
} from "@/lib/seo"
import { personId } from "@/lib/structured-data"
import type { Metadata } from "next"
import { useTranslations } from "next-intl"
import { getTranslations, setRequestLocale } from "next-intl/server"
import Image from "next/image"
import { notFound } from "next/navigation"
import { use } from "react"

type Props = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
  return BIOS.map((b) => ({ slug: b.slug }))
}
export const dynamicParams = false

const profileUrl = (locale: string, slug: string) =>
  `${SITE_URL}${localePath(locale, "/equipo/[slug]", undefined, { slug })}`

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params
  const locale = asLocale(raw)
  const bio = BIOS.find((b) => b.slug === slug)
  if (!bio) return {}
  const t = await getTranslations({ locale, namespace: "Team" })
  const title = `${bio.name} – ${t(`positions.${bio.positionKey}`)}`
  const description = bio.description[locale]
  const languages = Object.fromEntries(routing.locales.map((l) => [l, profileUrl(l, slug)]))
  return {
    title,
    description,
    alternates: {
      canonical: profileUrl(locale, slug),
      languages: { ...languages, "x-default": profileUrl("es", slug) },
    },
    openGraph: {
      type: "profile",
      siteName: SITE_NAME,
      title,
      description,
      url: profileUrl(locale, slug),
      locale: OG_LOCALE[locale],
      images: ogImages(locale),
    },
    twitter: { card: "summary_large_image", title, description, images: ogImages(locale) },
  }
}

const List = ({ title, items }: { title: string; items: string[] }) => (
  <section className="space-y-3">
    <h2 className="text-sm font-semibold uppercase tracking-wide text-fg-muted">{title}</h2>
    <ul className="space-y-2 text-base text-fg-secondary">
      {items.map((i) => <li key={i}>{i}</li>)}
    </ul>
  </section>
)

// Perfil de un socio (src/content/bios.ts): bio, formacion, membresias, reconocimientos y Person en JSON-LD.
export default function ProfilePage({ params }: Props) {
  const { locale: raw, slug } = use(params)
  const locale = asLocale(raw) as Locale
  setRequestLocale(locale)
  const bio = BIOS.find((b) => b.slug === slug)
  if (!bio) notFound()

  const t = useTranslations("Pages")
  const tTeam = useTranslations("Team")
  const tCrumbs = useTranslations("Breadcrumbs")
  const position = tTeam(`positions.${bio.positionKey}`)

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId(bio.slug),
    name: bio.name,
    jobTitle: position,
    description: bio.description[locale],
    url: profileUrl(locale, slug),
    image: `${SITE_URL}${bio.image.src}`,
    worksFor: { "@id": `${SITE_URL}/#organization` },
    alumniOf: bio.alumniOf.map((name) => ({ "@type": "CollegeOrUniversity", name })),
    hasCredential: bio.credentials.map((c) => ({ "@type": "EducationalOccupationalCredential", name: c[locale] })),
    memberOf: bio.memberOf.map((m) => ({ "@type": "Organization", name: m[locale] })),
    award: bio.awards.map((a) => a[locale]),
    knowsLanguage: bio.knowsLanguage,
    sameAs: bio.sameAs,
  }


  return (
    <>
      <JsonLd data={person} />
      <PageShell
        locale={locale}
        crumbs={[
          { name: tCrumbs("team"), href: "/about" },
          { name: bio.name, href: "/equipo/[slug]", params: { slug } },
        ]}
        eyebrow={position}
        title={bio.name}
        intro={bio.description[locale]}
        aside={
          <div className="space-y-8">
            <div className="relative aspect-4/5 max-w-sm overflow-hidden bg-surface-sunken">
              <Image
                src={bio.image}
                alt={bio.name}
                fill
                sizes="(min-width: 1024px) 30vw, 90vw"
                className="object-cover object-top"
                priority
              />
            </div>
            <List title={t("profileLanguages")} items={[bio.languages[locale]]} />
            <section className="space-y-3">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-fg-muted">{t("profileProfiles")}</h2>
              <ul className="space-y-2 text-sm">
                {bio.sameAs.map((url) => (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noopener noreferrer me" className="text-fg-secondary underline underline-offset-4 hover:text-fg-primary">
                      {new URL(url).hostname.replace("www.", "")}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
            <CtaButton url="/contacto" locale={locale} text={t("ctaPrimary")} />
          </div>
        }
      >
        <section className="space-y-5">
          <H2 id="trayectoria">{t("profileAbout")}</H2>
          {bio.bio[locale].map((p, i) => (
            <p key={i} className="text-fg-secondary text-lg leading-relaxed max-w-prose">{p}</p>
          ))}
        </section>
        <div className="grid gap-10 sm:grid-cols-2">
          <List title={t("profileCredentials")} items={bio.credentials.map((c) => c[locale])} />
          <List title={t("profileEducation")} items={bio.alumniOf} />
          <List title={t("profileMemberships")} items={bio.memberOf.map((m) => m[locale])} />
          <List title={t("profileAwards")} items={bio.awards.map((a) => a[locale])} />
          {bio.publications && <List title={t("profilePublications")} items={bio.publications} />}
        </div>
      </PageShell>
    </>
  )
}
