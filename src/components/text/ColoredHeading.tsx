interface Props {
    title: string,
    notCentered?: boolean,
    poppins?: boolean,
    as?: 'h1' | 'h2',
}

const ColoredHeading = ({title, notCentered, poppins, as: Tag = 'h2'}: Props) => {
    return (
        <div className="relative">
            <div className={`relative font-bold text-transparent bg-no-repeat animate-moveBg text-wipe-brand bg-clip-text flex z-30 flex-col gap-5 max-w-176 ${notCentered ? 'md:text-left text-center' : 'text-center'}`}>
                <Tag className={`sm:text-[42px] text-[2rem] ${!poppins ? 'font-dmSerif font-normal' : 'font-poppins font-medium'}`}>{title}</Tag>
            </div>
        </div>
    );
};

export default ColoredHeading;