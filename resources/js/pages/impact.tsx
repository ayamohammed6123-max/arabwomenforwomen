import { Head, Link } from '@inertiajs/react';
import { ArrowDown, ArrowRight, Eye, HandHeart, Network, TrendingUp } from 'lucide-react';

import { SectionHeading } from '@/components/public/section-heading';
import { Button } from '@/components/ui/button';
import { PublicLayout } from '@/layouts/public-layout';

export default function Impact() {
    return (
        <PublicLayout>
            <Head>
                <title>Our Impact | Arab Women for Women</title>
                <meta name="description" content="See how Arab Women for Women strengthens belonging, leadership, well-being, resource access, and economic opportunity." />
            </Head>
            <section className="impact-premium-hero">
                <div className="impact-hero-orbit" aria-hidden="true" />
                <div className="site-container impact-hero-grid">
                    <div className="impact-hero-copy">
                        <p className="eyebrow hero-animate">Our impact</p>
                        <h1 className="hero-animate">Change you can feel. Evidence you can trust.</h1>
                        <p className="hero-animate">Impact becomes visible when connection grows into belonging, leadership, and lasting opportunity.</p>
                        <div className="hero-actions hero-animate">
                            <Button asChild size="lg" className="rounded-full px-6 impact-hero-button">
                                <Link href="/partners">Build Impact With Us <ArrowRight data-icon="inline-end" /></Link>
                            </Button>
                            <a className="impact-scroll-link" href="#impact-methodology">See how we measure <ArrowDown aria-hidden="true" /></a>
                        </div>
                    </div>
                    <div className="impact-hero-visual hero-animate">
                        <figure><img src="/images/community-gathering.jpg" alt="Women gathering for an Arab Women for Women community program" /></figure>
                        <div className="impact-lens-card">
                            <span>Progress looks like</span>
                            <strong>Belonging</strong>
                            <strong>Leadership</strong>
                            <strong>Opportunity</strong>
                        </div>
                    </div>
                </div>
                <div className="site-container impact-hero-principles hero-animate">
                    <span>Responsible stories</span>
                    <span>Transparent learning</span>
                    <span>Community accountability</span>
                </div>
            </section>

            <section className="impact-principles section-pad" id="impact-methodology">
                <div className="site-container">
                    <SectionHeading
                        eyebrow="Meaningful change"
                        title="We measure participation—and what becomes possible afterward."
                        copy="As our evaluation system grows, we are committed to transparent data, responsible storytelling, and community accountability."
                    />
                    <div className="impact-grid">
                        {[
                            [Network, 'Belonging', 'Increased connection, returning participation, and reduced isolation.'],
                            [HandHeart, 'Leadership', 'Women taking facilitation, mentoring, volunteer, and advisory roles.'],
                            [TrendingUp, 'Opportunity', 'Ideas developed, skills strengthened, and trustworthy resources accessed.'],
                            [Eye, 'Accountability', 'Honest reporting, lessons learned, and feedback shaping future programs.'],
                        ].map(([Icon, title, copy]) => {
                            const ItemIcon = Icon as typeof Network;
                            return (
                                <article className="impact-card reveal" key={title as string}>
                                    <ItemIcon aria-hidden="true" />
                                    <h3>{title as string}</h3>
                                    <p>{copy as string}</p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="measurement-section section-pad">
                <div className="site-container measurement-grid">
                    <div className="reveal">
                        <p className="eyebrow">What we track</p>
                        <h2>Evidence that respects the person behind every data point.</h2>
                    </div>
                    <ul className="measurement-list reveal">
                        {[
                            'Women and families participating, including first-time and returning participants',
                            'Communities and languages represented',
                            'Volunteer hours and youth participation',
                            'Transportation and access barriers addressed',
                            'Women taking leadership, mentorship, or facilitation roles',
                            'Entrepreneurship ideas developed or businesses supported',
                            'Successful connections to trusted resources',
                            'Partners contributing space, expertise, funding, or services',
                        ].map((item, index) => (
                            <li key={item}><span>{String(index + 1).padStart(2, '0')}</span>{item}</li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="story-ethics section-pad">
                <div className="site-container note-card reveal">
                    <div>
                        <p className="eyebrow">Stories with consent</p>
                        <h2>Dignity is never exchanged for visibility.</h2>
                    </div>
                    <p>
                        Participant stories and images are shared only with informed written
                        permission and final approval. Private immigration, health, financial,
                        or family details are never revealed without explicit consent.
                    </p>
                </div>
            </section>

            <section className="final-cta section-pad">
                <div className="site-container final-cta-inner reveal">
                    <p className="eyebrow">Build the next chapter</p>
                    <h2>Partner with women and invest in community-led change.</h2>
                    <Button asChild size="lg" className="rounded-full px-6">
                        <Link href="/partners">Partner With Us <ArrowRight data-icon="inline-end" /></Link>
                    </Button>
                </div>
            </section>
        </PublicLayout>
    );
}
