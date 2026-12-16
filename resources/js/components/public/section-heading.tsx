type SectionHeadingProps = {
    eyebrow: string;
    title: string;
    copy?: string;
    align?: 'left' | 'center';
};

export function SectionHeading({
    eyebrow,
    title,
    copy,
    align = 'left',
}: SectionHeadingProps) {
    return (
        <div className={`section-heading reveal align-${align}`}>
            <p className="eyebrow">{eyebrow}</p>
            <h2>{title}</h2>
            {copy && <p>{copy}</p>}
        </div>
    );
}
