import TeamCard from "@/components/cards/TeamCard"
import SectionHeader from "@/components/text/SectionHeader"
import { teamData } from "@/utils/team-data"
import { useLocale, useTranslations } from "next-intl"
import { localePath } from "@/lib/seo"

const Team = ({ showHeader = true }: { showHeader?: boolean }) => {
  const t = useTranslations("Team")
  const locale = useLocale()
  return (
    <div className="py-20 lg:py-28 flex flex-col gap-12 lg:gap-16">
      {showHeader ? (
        <SectionHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      ) : (
        <h2 className="font-dmSerif font-normal text-fg-primary text-[2rem] sm:text-[42px] leading-[1.1]">
          {t("teamHeading")}
        </h2>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-5 sm:gap-x-9 gap-y-10 lg:gap-y-16">
        {teamData.map((obj, index) => (
          <TeamCard
            key={index}
            name={obj.name}
            position={t(`positions.${obj.positionKey}`)}
            image={obj.image}
            linkedIn={obj.linkedIn}
            profileHref={
              obj.profile
                ? localePath(locale, "/equipo/[slug]", undefined, { slug: obj.profile })
                : undefined
            }
          />
        ))}
      </div>
    </div>
  )
}

export default Team
