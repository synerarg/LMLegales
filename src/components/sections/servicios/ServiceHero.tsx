interface Props {
    title: string,
    subtitle: string,
    breadcrumbs?: React.ReactNode,
}

const ServiceHero = ({title, subtitle, breadcrumbs}: Props) => {
    return (
        <div className="sm:pb-96 pb-72">
            <div className="main-padding mt-64">
                {/* Margen negativo: las migas no empujan el titulo, que queda donde estaba. */}
                {breadcrumbs && <div className="-mt-11 mb-6">{breadcrumbs}</div>}
                <div className="flex gap-3 h-max">
                    <span className="w-2 bg-fg-on-dark-2"></span>
                    <div className="text-fg-on-dark flex flex-col gap-3 max-w-200">
                        <h1 className="font-dmSerif font-normal 3xl:text-[4.75rem] 2xl:text-[4rem] sm:text-[3rem] text-[2.75rem] text-left">
                            {title}
                        </h1>
                        <p className="font-poppins sm:text-[1.5rem] text-[1.25rem] font-medium">{subtitle}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceHero;