import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Building2, GraduationCap, HandCoins, Stethoscope } from 'lucide-react';

import { PageHero } from '@/components/public/page-hero';
import { SectionHeading } from '@/components/public/section-heading';
import { Button } from '@/components/ui/button';
import { PublicLayout } from '@/layouts/public-layout';

const partnershipAreas = [
    'Women’s wellness and culturally responsive mental-health education',
    'Entrepreneurship, financial education, and small-business mentorship',
    'Leadership development and civic participation',
    'Art, storytelling, culture, and creative expression',
    'Youth engagement and intergenerational leadership',
    'Language access, transportation, childcare, and participation supports',
    'Evaluation, technology, communications, and organizational development',
];

export default function Partners() {
    return (
        <PublicLayout>
            <Head>
                <title>Partners & Funders | Arab Women for Women</title>
                <meta name="description" content="Partner with Arab Women for Women to expand culturally responsive opportunity for women and families." />
            </Head>
            <PageHero
                compact
                eyebrow="Partners & funders"
                title="Partner with women. Invest in community-led change."
                copy="We collaborate with nonprofits, health providers, educators, museums, businesses, financial institutions, entrepreneurs, and funders around shared goals and clear community benefit."
                image="/images/community-gathering.jpg"
                imageAlt="Arab Women for Women participants gathering with community partners"
                primary={{ label: 'Start a Partnership Conversation', href: '/contact' }}
            />

            <section className="section-pad">
                <div className="site-container">
                    <SectionHeading eyebrow="Priority areas" title="Invest where trust and opportunity meet." />
                    <div className="partner-area-grid">
                        {partnershipAreas.map((area, index) => (
                            <article className="partner-area reveal" key={area}>
                                <span>{String(index + 1).padStart(2, '0')}</span>
                                <p>{area}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="partner-forms section-pad">
                <div className="site-container">
                    <SectionHeading
                        eyebrow="What partnership can look like"
                        title="More than sponsorship. Shared capacity for lasting change."
                    />
                    <div className="difference-grid">
                        {[
                            [HandCoins, 'Invest', 'Program sponsorship, general operating support, or multi-year capacity building.'],
                            [Building2, 'Open doors', 'Meeting space, transportation, meals, supplies, technology, or warm referrals.'],
                            [GraduationCap, 'Share expertise', 'Mentors, workshops, employee volunteers, research, and evaluation support.'],
                            [Stethoscope, 'Coordinate care', 'Trusted resource access and culturally responsive learning partnerships.'],
                        ].map(([Icon, title, copy]) => {
                            const ItemIcon = Icon as typeof Building2;
                            return (
                                <article className="difference-card reveal" key={title as string}>
                                    <ItemIcon aria-hidden="true" />
                                    <h3>{title as string}</h3>
                                    <p>{copy as string}</p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="funder-summary section-pad">
                <div className="site-container funder-summary-inner reveal">
                    <p className="eyebrow">Funder-ready summary</p>
                    <h2>Help strengthen women’s leadership, reduce isolation, and remove barriers to participation.</h2>
                    <p>
                        Priority needs include program coordination, interpretation,
                        transportation, childcare, accessible space, supplies, evaluation,
                        technology, communications, and organizational capacity.
                    </p>
                    <Button asChild size="lg" className="rounded-full px-6">
                        <Link href="/contact">Request a Partner Conversation <ArrowRight data-icon="inline-end" /></Link>
                    </Button>
                </div>
            </section>
        </PublicLayout>
    );
}
