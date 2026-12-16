import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';

type PageHeroProps = {
    eyebrow: string;
    title: string;
    copy: string;
    className?: string;
    image?: string;
    imageAlt?: string;
    primary?: { label: string; href: string };
    secondary?: { label: string; href: string };
    compact?: boolean;
};

export function PageHero({
    eyebrow,
    title,
    copy,
    className,
    image,
    imageAlt = '',
    primary,
    secondary,
    compact = false,
}: PageHeroProps) {
    const sectionClassName = [
        'page-hero',
        compact ? 'is-compact' : '',
        className ?? '',
    ].filter(Boolean).join(' ');

    return (
        <section className={sectionClassName}>
            <div className="hero-orbit" aria-hidden="true" />
            <div className="site-container hero-grid">
                <div className="hero-copy">
                    <p className="eyebrow hero-animate">{eyebrow}</p>
                    <h1 className="hero-animate">{title}</h1>
                    <p className="hero-lede hero-animate">{copy}</p>
                    {(primary || secondary) && (
                        <div className="hero-actions hero-animate">
                            {primary && (
                                <Button asChild size="lg" className="rounded-full px-6">
                                    <Link href={primary.href}>
                                        {primary.label}
                                        <ArrowRight data-icon="inline-end" />
                                    </Link>
                                </Button>
                            )}
                            {secondary && (
                                <Button asChild size="lg" variant="outline" className="rounded-full px-6">
                                    <Link href={secondary.href}>{secondary.label}</Link>
                                </Button>
                            )}
                        </div>
                    )}
                </div>
                {image && (
                    <div className="hero-visual hero-animate">
                        <div className="hero-image-ring" aria-hidden="true" />
                        <img src={image} alt={imageAlt} />
                        <div className="hero-caption">
                            <span>Belonging</span>
                            <span>Well-being</span>
                            <span>Opportunity</span>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
