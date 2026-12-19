import WhatsappBtn from "@/components/inputs/WhatsappBtn"
import ContactForm from "./ContactForm"
import ColoredHeading from "@/components/text/ColoredHeading"
import { useLocale, useTranslations } from "next-intl"
import { CONTACT } from "@/lib/structured-data"
import { HOURS } from "@/content/firm"

const ContactHero = () => {
  const t = useTranslations("Contact")
  const tToast = useTranslations("Toast")
  const tInfo = useTranslations("ContactInfo")
  const locale = useLocale() === "en" ? "en" : "es"

  return (
    <div className="main-padding flex md:flex-row flex-col md:items-start items-start md:justify-between md:gap-0 gap-10 3xl:mt-72 mt-52 mb-24">
      <div className="flex flex-col gap-6 md:w-[50%] w-full md:items-start items-center">
        <ColoredHeading
          as="h1"
          title={t("title")}
          notCentered={true}
          poppins={true}
        ></ColoredHeading>
        <WhatsappBtn></WhatsappBtn>
        {/* Datos de contacto en texto: los mismos que el footer y el JSON-LD (señal de negocio local). */}
        <address className="not-italic w-full max-w-md">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-fg-muted">
            {tInfo("title")}
          </h2>
          <dl className="mt-4 grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 gap-y-3 text-base">
            <dt className="text-fg-muted">{tInfo("address")}</dt>
            <dd className="text-fg-primary">{tInfo("addressValue")}</dd>
            <dt className="text-fg-muted">{tInfo("hours")}</dt>
            <dd className="text-fg-primary">{HOURS.label[locale]}</dd>
            <dt className="text-fg-muted">{tInfo("phone")}</dt>
            <dd>
              <a className="text-fg-primary hover:underline" href={`tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`}>
                {CONTACT.phone}
              </a>
            </dd>
            <dt className="text-fg-muted">{tInfo("whatsapp")}</dt>
            <dd>
              <a
                className="text-fg-primary hover:underline"
                href={`https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {CONTACT.whatsapp}
              </a>
            </dd>
            <dt className="text-fg-muted">{tInfo("email")}</dt>
            <dd>
              <a className="text-fg-primary hover:underline" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
            </dd>
          </dl>
        </address>
      </div>
      <ContactForm
        name={t("name")}
        email={t("email")}
        phone={t("phone")}
        subject={t("subject")}
        message={t("message")}
        btn={t("btn")}
        success={tToast("emailSuccess")}
        emailError={tToast("emailError")}
        formError={tToast("formError")}
        accept={t("accept")}
      />
    </div>
  )
}

export default ContactHero
