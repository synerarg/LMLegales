import OfficesList from "@/components/sections/about/OfficesList"
import { OFFICES } from "@/content/firm"
import { useLocale } from "next-intl"

// Las tres oficinas (src/content/firm.ts): direccion, horario y red de corresponsales en texto,
// y un mapa por oficina con su nombre.
const MapSection = () => {
  const locale = useLocale() === "en" ? "en" : "es"
  return (
    <div className="main-padding mb-24 flex flex-col gap-9">
      <span className="w-full h-px bg-border-hairline"></span>
      <OfficesList />
      <div className="flex sm:flex-row flex-col gap-8 justify-between items-center">
        {OFFICES.map((o) => (
          <figure key={o.id} className="3xl:w-96 w-76 space-y-2">
            <div className="3xl:h-96 h-76">
              <iframe
                title={`${o.name[locale]}: ${o.street}`}
                width="100%"
                height="100%"
                loading="lazy"
                src={`https://maps.google.com/maps?hl=${locale}&q=${encodeURIComponent(o.mapQuery)}&z=14&output=embed`}
              ></iframe>
            </div>
            <figcaption className="text-sm text-fg-muted">{o.name[locale]}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

export default MapSection
