import type { ReactNode } from "react";

interface Props {
    title: string,
    subtitle: string,
    /** Botones debajo de la bajada (opcional). */
    actions?: ReactNode,
}

const ServiceHero = ({title, subtitle, actions}: Props) => {
    return (
        <div className="sm:pb-96 pb-72">
            <div className="main-padding mt-64">
                <div className="flex gap-3 h-max">
                    <span className="w-2 bg-fg-on-dark-2"></span>
                    <div className="text-fg-on-dark flex flex-col gap-3 max-w-200">
                        <h1 className="font-dmSerif font-normal 3xl:text-[4.75rem] 2xl:text-[4rem] sm:text-[3rem] text-[2.75rem] text-left">
                            {title}
                        </h1>
                        <h2 className="font-poppins sm:text-[1.5rem] text-[1.25rem] font-medium">{subtitle}</h2>
                        {actions && <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-start gap-3 sm:gap-5">{actions}</div>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceHero;