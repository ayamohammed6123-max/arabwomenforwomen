import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    Check,
    Compass,
    HandHeart,
    HeartHandshake,
    Lightbulb,
    Network,
    Sparkles,
    TrendingUp,
    UsersRound,
} from 'lucide-react';

import { PageHero } from '@/components/public/page-hero';
import { SectionHeading } from '@/components/public/section-heading';
import { Button } from '@/components/ui/button';
import { pillars } from '@/data/site-content';
import { PublicLayout } from '@/layouts/public-layout';

const journeySteps = [
    { label: 'Arrive', title: 'A warm first welcome', copy: 'Enter a space where your language, identity, and lived experience are treated with care.', icon: Compass },
    { label: 'Connect', title: 'Relationships take root', copy: 'Meet women across cultures, exchange knowledge, and begin building a trusted circle.', icon: UsersRound },
    { label: 'Grow', title: 'Strength becomes visible', copy: 'Explore well-being, creativity, leadership, and practical skills at your own pace.', icon: Sparkles },
    { label: 'Lead', title: 'Possibility moves outward', copy: 'Share your voice, mentor others, shape activities, and create opportunity in community.', icon: TrendingUp },
];

const impactSignals = [
    ['Belonging', 'Women return, reconnect, and bring others with them.'],
    ['Confidence', 'Ideas and perspectives are shared more freely.'],
    ['Leadership', 'Participants become volunteers, mentors, and facilitators.'],
    ['Opportunity', 'Trusted relationships open practical next steps.'],
];

const waysIn = [
    { eyebrow: 'For women & families', title: 'Find your place in the community.', copy: 'Join a welcoming gathering, explore a program, or simply start with a conversation.', href: '/contact', link: 'Join the community', icon: UsersRound },
    { eyebrow: 'For volunteers', title: 'Share what you know with care.', copy: 'Bring time, lived experience, or professional knowledge into a relationship-centered space.', href: '/get-involved', link: 'Explore ways to help', icon: HandHeart },
    { eyebrow: 'For organizations', title: 'Build something lasting together.', copy: 'Contribute expertise, space, funding, or trusted pathways that strengthen women and families.', href: '/partners', link: 'Become a partner', icon: Network },
];

export default function Home() {
    return (
        <PublicLayout>
            <Head>
                <title>Home | Arab Women for Women</title>
                <meta
                    name="description"
                    content="Arab Women for Women welcomes women of all backgrounds through community, wellness, leadership, entrepreneurship, and family programs."
                />
            </Head>

            <PageHero
                className="home-page-hero"
                eyebrow="Women supporting women across cultures"
                title="When women belong, communities thrive."
                copy="We bring women of all backgrounds together to build meaningful relationships, strengthen well-being, grow as leaders, and pursue economic opportunity."
                image="/images/coffee-conversation-2.jpg"
                imageAlt="Arab Women for Women participants gathering around a shared table"
                primary={{ label: 'Join Our Community', href: '/contact' }}
                secondary={{ label: 'Partner With Us', href: '/partners' }}
            />

            <section className="intro-statement section-pad">
                <div className="site-container statement-grid">
                    <p className="statement-mark reveal">Together</p>
                    <div className="reveal">
                        <p className="eyebrow">A place to connect, grow, lead, and create</p>
                        <h2>
                            Connection becomes possibility when every woman’s story,
                            strength, and potential are valued.
                        </h2>
                    </div>
                    <p className="statement-copy reveal">
                        Women often carry extraordinary skills, ideas, and resilience while
                        navigating isolation, unfamiliar systems, family responsibilities,
                        or limited access to networks. We create welcoming opportunities to
                        meet, learn, share knowledge, and turn connection into possibility.
                    </p>
                </div>
            </section>

            <section className="pillars-section section-pad">
                <div className="site-container">
                    <SectionHeading
                        eyebrow="Four connected pathways"
                        title="Programs shaped around the whole woman."
                        copy="Belonging is the foundation. From there, women can restore, lead, create, and build lasting opportunity."
                    />
                    <div className="pillar-grid">
                        {pillars.map((pillar, index) => {
                            const Icon = pillar.icon;
                            return (
                                <article className="pillar-card reveal" key={pillar.title}>
                                    <div className="pillar-number">0{index + 1}</div>
                                    <Icon aria-hidden="true" />
                                    <h3>{pillar.title}</h3>
                                    <p>{pillar.description}</p>
                                </article>
                            );
                        })}
                    </div>
                    <Button asChild variant="outline" size="lg" className="pillars-cta rounded-full px-6 reveal">
                        <Link href="/programs">
                            Explore Our Programs
                            <ArrowRight data-icon="inline-end" />
                        </Link>
                    </Button>
                </div>
            </section>

            <section className="home-journey section-pad">
                <div className="site-container">
                    <div className="home-journey-heading reveal">
                        <div>
                            <p className="eyebrow">The journey of belonging</p>
                            <h2>One welcome can become a whole new horizon.</h2>
                        </div>
                        <p>
                            We create continuity, not one-time moments. Women can enter where
                            they are, move at their own pace, and grow into new roles over time.
                        </p>
                    </div>
                    <div className="home-journey-track">
                        {journeySteps.map((step, index) => {
                            const Icon = step.icon;
                            return (
                                <article className="home-journey-step reveal" key={step.label}>
                                    <div className="home-journey-marker">
                                        <span>0{index + 1}</span>
                                        <Icon aria-hidden="true" />
                                    </div>
                                    <p>{step.label}</p>
                                    <h3>{step.title}</h3>
                                    <div>{step.copy}</div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="approach-section section-pad">
                <div className="site-container image-story-grid">
                    <div className="story-image reveal">
                        <img
                            src="/images/program-art.jpg"
                            alt="Participants creating art together during an Arab Women for Women program"
                            loading="lazy"
                        />
                        <span>Creative expression is a language of belonging.</span>
                    </div>
                    <div className="story-copy reveal">
                        <p className="eyebrow">Why our approach works</p>
                        <h2>We begin with trust, then build with the community.</h2>
                        <p>
                            Our programs are shaped by lived experience, cultural
                            understanding, and the voices of women in the community. Women do
                            not simply attend—they contribute ideas, lead activities,
                            volunteer, mentor, and help the community grow.
                        </p>
                        <ul className="check-list">
                            {[
                                'Women-led and community-shaped',
                                'Culturally responsive and strengths-based',
                                'Relationship-centered and cross-cultural',
                                'Built through trusted local partnerships',
                            ].map((item) => (
                                <li key={item}>
                                    <Check aria-hidden="true" /> {item}
                                </li>
                            ))}
                        </ul>
                        <Button asChild variant="link" className="px-0">
                            <Link href="/about">
                                Discover our story <ArrowRight data-icon="inline-end" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            <section className="home-moments section-pad">
                <div className="site-container home-moments-grid">
                    <div className="home-moments-copy reveal">
                        <p className="eyebrow">Community in motion</p>
                        <h2>The most meaningful change often begins in an ordinary moment.</h2>
                        <p>
                            A shared meal. A question asked without fear. An idea sketched on
                            paper. A woman realizing that her experience can guide someone else.
                        </p>
                        <Link className="home-text-link" href="/about">
                            See what guides our work <ArrowUpRight aria-hidden="true" />
                        </Link>
                    </div>
                    <div className="home-moments-collage reveal">
                        <figure className="home-moment-main">
                            <img src="/images/community-gathering.jpg" alt="Women gathering for an Arab Women for Women community program" loading="lazy" />
                        </figure>
                        <figure className="home-moment-small">
                            <img src="/images/women-gathering.jpg" alt="Arab Women for Women participants sharing conversation around a table" loading="lazy" />
                        </figure>
                        <div className="home-moment-note">
                            <Lightbulb aria-hidden="true" />
                            <span>Listen deeply</span>
                            <span>Learn together</span>
                            <span>Lead from within</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="belief-band">
                <div className="site-container belief-inner reveal">
                    <HeartHandshake aria-hidden="true" />
                    <p>Founded by Arab women.</p>
                    <span>Open to every woman.</span>
                </div>
            </section>

            <section className="opportunity-section section-pad">
                <div className="site-container image-story-grid reverse">
                    <div className="story-copy reveal">
                        <p className="eyebrow">Economic opportunity</p>
                        <h2>Ideas grow stronger with practical support and trusted networks.</h2>
                        <p>
                            From an early idea to an established small business, women can
                            strengthen financial skills, clarify their story, connect with
                            mentors, and navigate trustworthy entrepreneurship resources.
                        </p>
                        <Button asChild size="lg" className="rounded-full px-6">
                            <Link href="/get-involved">
                                Share Your Expertise
                                <ArrowRight data-icon="inline-end" />
                            </Link>
                        </Button>
                    </div>
                    <div className="story-image reveal">
                        <img
                            src="/images/coffee-conversation.jpg"
                            alt="Coffee and conversation during an Arab Women for Women gathering"
                            loading="lazy"
                        />
                        <span>Knowledge shared. Confidence multiplied.</span>
                    </div>
                </div>
            </section>

            <section className="home-impact-preview section-pad">
                <div className="home-impact-orbit" aria-hidden="true" />
                <div className="site-container home-impact-grid">
                    <div className="home-impact-copy reveal">
                        <p className="eyebrow">Impact with integrity</p>
                        <h2>We look beyond attendance to what becomes possible afterward.</h2>
                        <p>
                            Progress is personal and collective. We pay attention to stronger
                            relationships, growing confidence, emerging leadership, and access
                            to trusted opportunity.
                        </p>
                        <Button asChild variant="outline" size="lg" className="rounded-full px-6 home-impact-button">
                            <Link href="/impact">Explore our approach to impact <ArrowRight data-icon="inline-end" /></Link>
                        </Button>
                    </div>
                    <div className="home-impact-signals">
                        {impactSignals.map(([title, copy], index) => (
                            <article className="home-impact-signal reveal" key={title}>
                                <span>0{index + 1}</span>
                                <div><h3>{title}</h3><p>{copy}</p></div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="home-ways section-pad">
                <div className="site-container">
                    <div className="home-ways-heading reveal">
                        <p className="eyebrow">Choose your way in</p>
                        <h2>There is more than one way to belong to this work.</h2>
                    </div>
                    <div className="home-ways-grid">
                        {waysIn.map((way) => {
                            const Icon = way.icon;
                            return (
                                <Link className="home-way-card reveal" href={way.href} key={way.title}>
                                    <div className="home-way-top"><span>{way.eyebrow}</span><Icon aria-hidden="true" /></div>
                                    <h3>{way.title}</h3>
                                    <p>{way.copy}</p>
                                    <div className="home-way-link">{way.link}<ArrowUpRight aria-hidden="true" /></div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="final-cta section-pad">
                <div className="site-container final-cta-inner reveal">
                    <p className="eyebrow">There is a place for you here</p>
                    <h2>Help build a future where every woman has community, opportunity, and a voice.</h2>
                    <div className="hero-actions">
                        <Button asChild size="lg" className="rounded-full px-6">
                            <Link href="/get-involved">Get Involved</Link>
                        </Button>
                        <Button asChild variant="outline" size="lg" className="rounded-full px-6">
                            <Link href="/contact">Contact Us</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
