import { useGSAP } from '@gsap/react';
import { usePage } from '@inertiajs/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';

import { SiteFooter } from '@/components/public/site-footer';
import { SiteHeader } from '@/components/public/site-header';

gsap.registerPlugin(useGSAP, ScrollTrigger);

type PublicLayoutProps = {
    children: React.ReactNode;
};

export function PublicLayout({ children }: PublicLayoutProps) {
    const page = usePage();
    const scope = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const reducedMotion = window.matchMedia(
                '(prefers-reduced-motion: reduce)',
            ).matches;

            if (reducedMotion) {
                gsap.set('.hero-animate, .reveal, .story-image img', { clearProps: 'all' });
                return;
            }

            const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });
            entrance
                .from('.site-header', { autoAlpha: 0, y: -12, duration: 0.5 })
                .from('.hero-animate', {
                    autoAlpha: 0,
                    y: 34,
                    duration: 0.85,
                    stagger: 0.09,
                }, '<0.08');

            gsap.to('.scroll-progress span', {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: {
                    start: 0,
                    end: 'max',
                    scrub: 0.2,
                },
            });

            ScrollTrigger.batch('.reveal', {
                start: 'top 88%',
                once: true,
                onEnter: (elements) => {
                    gsap.fromTo(
                        elements,
                        { autoAlpha: 0, y: 34 },
                        {
                            autoAlpha: 1,
                            y: 0,
                            duration: 0.78,
                            stagger: 0.1,
                            ease: 'power4.out',
                            overwrite: true,
                        },
                    );
                },
            });

            const media = gsap.matchMedia();
            media.add('(min-width: 801px)', () => {
                gsap.to('.hero-orbit, .programs-hero-orbit, .impact-hero-orbit, .contact-hero-ring-one, .home-impact-orbit', {
                    rotation: 105,
                    yPercent: 14,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: 'main',
                        start: 'top top',
                        end: '45% top',
                        scrub: 1,
                    },
                });

                gsap.utils.toArray<HTMLElement>('.story-image').forEach((frame) => {
                    const image = frame.querySelector('img');
                    if (!image) return;

                    gsap.fromTo(image, { scale: 1.06, yPercent: -2 }, {
                        scale: 1.02,
                        yPercent: 3,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: frame,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 0.9,
                        },
                    });
                });
            });

            document.fonts.ready.then(() => ScrollTrigger.refresh());

            return () => media.revert();
        },
        { scope, dependencies: [page.url], revertOnUpdate: true },
    );

    return (
        <div ref={scope} className="site-shell">
            <div className="scroll-progress" aria-hidden="true"><span /></div>
            <a className="skip-link" href="#main-content">
                Skip to main content
            </a>
            <SiteHeader />
            <main id="main-content">{children}</main>
            <SiteFooter />
        </div>
    );
}
