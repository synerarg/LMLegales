import Link from "next/link";
import serviceData from "@/utils/service-data";
import serviceDataEng from "@/utils/service-data-eng";
import { useLocale } from "next-intl";
import { localePath } from "@/lib/seo"

const ServicesHoverCard = () => {
    return (
        <>
            { useLocale() === "es" ?
                serviceData.map((service, index) => (
                    <Link href={localePath("es", service.redirect)} key={index}>
                        <span
                            className="block text-base duration-200 font-medium whitespace-nowrap text-fg-secondary hover:text-fg-primary hover:underline transition-all">
                            {service.title}
                        </span>
                    </Link> 
                ))
                :
                serviceDataEng.map((service, index) => (
                    <Link href={localePath("en", service.redirect)} key={index}>
                        <span
                            className="block text-base duration-200 font-medium whitespace-nowrap text-fg-secondary hover:text-fg-primary hover:underline transition-all">
                            {service.title}
                        </span>
                    </Link> 
                ))
            }
        </>
    );
};

export default ServicesHoverCard;