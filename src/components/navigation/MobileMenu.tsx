import Link from "next/link";
import Insta from '../../../public/socials/insta.png';
import Linked from '../../../public/socials/linkedin.svg';
import Facebook from '../../../public/socials/facebook.svg';
import Image from "next/image";
import ListDisplay from "../inputs/ListDisplay";
import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/navigation"
import { useParams } from "next/navigation";
import { localePath } from "@/lib/seo";
import serviceData from "@/utils/service-data";
import serviceDataEng from "@/utils/service-data-eng";

interface Props {
    scrollPosition: number,
    isOpen: boolean,
    white: boolean | undefined,
    tInicio: string,
    tServicios: string,
    tAbout: string,
    tContacto: string,
    locale: string
}

const MobileMenu = ({scrollPosition, isOpen, white, tAbout, tContacto, tInicio, tServicios, locale}: Props) => {
    const pathname = usePathname();
    const routeParams = useParams() as Record<string, string>;

    // Mismos servicios y titulos que el menu de escritorio y la home (src/utils/service-data*.ts).
    const services = (useLocale() === 'es' ? serviceData : serviceDataEng).map((service) => ({
        title: service.title,
        url: localePath(locale, service.redirect),
    }));

    return (
    <div className="w-full h-full flex flex-col gap-5 p-[0.62rem] text-base font-medium text-fg-primary">
        <Link href={localePath(locale, '/')}>{tInicio}</Link>
        <Link href={localePath(locale, '/about')}>{tAbout}</Link>
        <ListDisplay heading={tServicios} options={services}/>
        <Link href={localePath(locale, '/contacto')}>{tContacto}</Link>
        <span className="w-full h-px bg-border-hairline"></span>
        <div className="flex gap-2 items-center justify-start mr-4">
            <Link href={localePath('es', pathname, undefined, routeParams)} hrefLang="es" className={`${locale === 'es' ? 'font-semibold text-fg-primary' : 'font-medium text-fg-muted'}`}>ES</Link>
            <span className={`w-px h-5 ${scrollPosition > 20 ? 'bg-border-strong' : `${white ? 'bg-border-strong' : 'bg-border-strong'}` } `}></span>
            <Link href={localePath('en', pathname, undefined, routeParams)} hrefLang="en" className={`${locale === 'en' ? 'font-semibold text-fg-primary' : 'font-medium text-fg-muted'}`}>EN</Link>
        </div>
        <span className="w-full h-px bg-border-hairline"></span>
        <div className="flex gap-2">
        <Link href={'https://www.instagram.com/lmlegales/'} target="_blank" rel="noopener noreferrer">
            <Image src={Insta} alt="Instagram" className={`w-6 h-6 object-contain ${scrollPosition > 20 ? 'filter-none' : `${(white && !isOpen) && 'filter invert-100'}` }`}></Image>
        </Link>
        <Link href={'https://www.linkedin.com/company/litvin-marzorati-legales/?originalSubdomain=ar'} target="_blank" rel="noopener noreferrer">
            <Image src={Linked} alt="LinkedIn" className={`w-6 h-6 object-contain ${scrollPosition > 20 ? 'filter-none' : `${(white && !isOpen) && 'filter invert-100'}` }`}></Image>
        </Link>
        <Link href={'https://www.facebook.com/Lmlegales'} target="_blank" rel="noopener noreferrer">
            <Image src={Facebook} alt="Facebook" className={`w-6 h-6 object-contain ${scrollPosition > 20 ? 'filter-none' : `${(white && !isOpen) && 'filter invert-100'}` }`}></Image>
        </Link>
        </div>
    </div>
    );
};

export default MobileMenu;