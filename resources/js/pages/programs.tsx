import { useGSAP } from '@gsap/react';
import { Head, Link } from '@inertiajs/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, Check, Compass, HeartHandshake, Sparkles } from 'lucide-react';
import { useRef } from 'react';

import { Button } from '@/components/ui/button';
import { programs } from '@/data/site-content';
import { PublicLayout } from '@/layouts/public-layout';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const chapters = [
    {
        id: 'belong', label: 'Belong', title: 'Find your people.',
        statement: 'Connection creates the safety and trust from which everything else can grow.',
        outcome: 'Friendship, cultural exchange, and stronger support networks.',
        image: '/images/coffee-conversation-2.jpg', imageAlt: 'Arab Women for Women participants connecting around a shared table',
        programIndexes: [0, 6], tone: 'coral',
    },
    {
        id: 'restore', label: 'Restore', title: 'Make space to breathe and create.',
        statement: 'Well-being becomes more accessible when care is culturally responsive and expression feels safe.',
        outcome: 'Reflection, joy, identity, and emotional well-being.',
        image: '/images/yoga-session.jpg', imageAlt: 'Yoga mats prepared for an Arab Women for Women wellness gathering',
        programIndexes: [1, 2], tone: 'sand',
    },
    {
        id: 'lead', label: 'Lead', title: 'Turn lived experience into community voice.',
        statement: 'Women already carry leadership. We create places to practice it, share it, and shape solutions together.',
        outcome: 'Confidence, civic participation, facilitation, and visible leadership.',
        image: '/images/community-gathering.jpg', imageAlt: 'Women participating in an Arab Women for Women community gathering',
        programIndexes: [3, 7], tone: 'slate',
    },
    {
        id: 'build', label: 'Build', title: 'Move ideas toward opportunity.',
        statement: 'Practical knowledge and trusted relationships help women make informed financial and business decisions.',
        outcome: 'Skills, mentorship, resource access, and economic confidence.',
        image: '/images/program-art.jpg', imageAlt: 'Participants creating together during an Arab Women for Women program',
        programIndexes: [4, 5], tone: 'paper',
    },
];

export default function Programs() {
    const pageScope = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const media = gsap.matchMedia();

        media.add(
            { desktop: '(min-width: 901px)', reduceMotion: '(prefers-reduced-motion: reduce)' },
            (context) => {
                const { desktop, reduceMotion } = context.conditions as { desktop: boolean; reduceMotion: boolean };
                const chapterElements = gsap.utils.toArray<HTMLElement>('.program-chapter');
                const railLinks = gsap.utils.toArray<HTMLElement>('.program-rail-link');
                const setActive = (index: number) => railLinks.forEach((link, linkIndex) => {
                    link.classList.toggle('is-active', linkIndex === index);
                });

                setActive(0);
                if (reduceMotion || !desktop) {
                    gsap.set('.program-chapter, .program-chapter-media img', { clearProps: 'all' });
                    return;
                }

                chapterElements.forEach((chapter, index) => {
                    ScrollTrigger.create({
                        trigger: chapter,
                        start: 'top 58%',
                        end: 'bottom 42%',
                        onToggle: (self) => self.isActive && setActive(index),
                    });

                    const image = chapter.querySelector('img');
                    if (image) {
                        gsap.fromTo(image, { scale: 1.1, yPercent: -3 }, {
                            scale: 1,
                            yPercent: 3,
                            ease: 'none',
                            scrollTrigger: { trigger: chapter, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
                        });
                    }
                });
            },
        );

        return () => media.revert();
    }, { scope: pageScope });

    return (
        <PublicLayout>
            <Head>
                <title>Programs for Women | Arab Women for Women</title>
                <meta name="description" content="Explore programs supporting connection, wellness, art, leadership, entrepreneurship, financial education, youth, and families." />
            </Head>

            <div ref={pageScope}>
                <section className="programs-hero">
                    <div className="programs-hero-orbit" aria-hidden="true" />
                    <div className="site-container programs-hero-grid">
                        <div className="programs-hero-copy">
                            <p className="eyebrow hero-animate">Programs shaped around the whole woman</p>
                            <h1 className="hero-animate">A place to belong. A path to become.</h1>
                            <p className="programs-hero-lede hero-animate">
                                Eight connected programs help women build relationships, restore well-being,
                                strengthen their voice, and pursue economic opportunity.
                            </p>
                            <div className="hero-actions hero-animate">
                                <Button asChild size="lg" className="rounded-full px-6">
                                    <Link href="/contact">Find Your Program <ArrowRight data-icon="inline-end" /></Link>
                                </Button>
                                <a className="programs-scroll-cue" href="#program-journey">
                                    Explore the journey <ArrowDown aria-hidden="true" />
                                </a>
                            </div>
                        </div>

                        <div className="programs-hero-collage hero-animate" aria-label="Women connecting, creating, and building together">
                            <figure className="programs-collage-main">
                                <img src="/images/coffee-conversation-2.jpg" alt="Women connecting during an Arab Women for Women gathering" />
                            </figure>
                            <figure className="programs-collage-small">
                                <img src="/images/program-art.jpg" alt="Participants creating art together during a community program" />
                            </figure>
                            <div className="programs-collage-seal" aria-hidden="true">
                                <Sparkles /><span>Women-led</span><small>Community-shaped</small>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="programs-thesis">
                    <div className="site-container programs-thesis-grid">
                        <p className="eyebrow reveal">One connected journey</p>
                        <p className="programs-thesis-line reveal">
                            Belonging is not the finish line. It is the place from which women can <em>restore, lead, and build.</em>
                        </p>
                        <div className="programs-path-tags reveal" aria-label="Program journey">
                            {chapters.map((chapter, index) => (
                                <span key={chapter.id}>{chapter.label}{index < chapters.length - 1 && <ArrowRight aria-hidden="true" />}</span>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="program-journey section-pad" id="program-journey">
                    <div className="site-container program-journey-grid">
                        <aside className="program-rail" aria-label="Program chapters">
                            <div className="program-rail-heading"><Compass aria-hidden="true" /><span>Your journey</span></div>
                            <nav>
                                {chapters.map((chapter, index) => (
                                    <a className="program-rail-link" href={`#${chapter.id}`} key={chapter.id}>
                                        <span>0{index + 1}</span>{chapter.label}
                                    </a>
                                ))}
                            </nav>
                            <p>Every woman can enter wherever she is ready.</p>
                        </aside>

                        <div className="program-chapters">
                            {chapters.map((chapter, chapterIndex) => (
                                <article className={`program-chapter program-tone-${chapter.tone}`} id={chapter.id} key={chapter.id}>
                                    <div className="program-chapter-media">
                                        <img src={chapter.image} alt={chapter.imageAlt} loading={chapterIndex === 0 ? 'eager' : 'lazy'} />
                                        <span>Chapter 0{chapterIndex + 1}</span>
                                    </div>
                                    <div className="program-chapter-content">
                                        <div className="program-chapter-title">
                                            <span>{chapter.label}</span><h2>{chapter.title}</h2><p>{chapter.statement}</p>
                                        </div>

                                        <div className="program-offerings">
                                            {chapter.programIndexes.map((programIndex) => {
                                                const program = programs[programIndex];
                                                const Icon = program.icon;
                                                return (
                                                    <div className="program-offering motion-card" key={program.title}>
                                                        <div className="program-offering-icon"><Icon aria-hidden="true" /></div>
                                                        <div>
                                                            <h3>{program.title}</h3>
                                                            <p>{program.description}</p>
                                                            <div className="program-includes"><Check aria-hidden="true" /><span>{program.details}</span></div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        <div className="program-outcome"><span>What this can unlock</span><p>{chapter.outcome}</p></div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="program-care section-pad">
                    <div className="site-container program-care-inner reveal">
                        <HeartHandshake aria-hidden="true" />
                        <div><p className="eyebrow">Care with integrity</p><h2>Supportive community, with clear and responsible boundaries.</h2></div>
                        <p>
                            Community wellness supports connection; it does not replace professional treatment.
                            We offer culturally responsive learning, supportive conversation, and trusted referrals
                            without promising services outside our expertise.
                        </p>
                    </div>
                </section>

                <section className="final-cta program-final-cta section-pad">
                    <div className="site-container final-cta-inner reveal">
                        <p className="eyebrow">There is no wrong place to begin</p>
                        <h2>Tell us what would help you participate, and we will start with a conversation.</h2>
                        <div className="hero-actions">
                            <Button asChild size="lg" className="rounded-full px-6">
                                <Link href="/contact">Ask About a Program <ArrowRight data-icon="inline-end" /></Link>
                            </Button>
                            <Button asChild size="lg" variant="outline" className="rounded-full px-6">
                                <Link href="/partners">Become a Program Partner</Link>
                            </Button>
                        </div>
                    </div>
                </section>
            </div>
        </PublicLayout>
    );
}
