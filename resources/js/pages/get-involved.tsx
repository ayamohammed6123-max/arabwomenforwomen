import { Head, Link } from '@inertiajs/react';
import { ArrowRight, HeartHandshake, Megaphone, Sparkles, UsersRound } from 'lucide-react';

import { PageHero } from '@/components/public/page-hero';
import { Button } from '@/components/ui/button';
import { PublicLayout } from '@/layouts/public-layout';

const pathways = [
    {
        icon: UsersRound,
        title: 'Join as a participant',
        copy: 'Looking for friendship, learning, creativity, leadership, or support? Women of every background are welcome.',
        action: 'Join Our Community',
    },
    {
        icon: HeartHandshake,
        title: 'Volunteer with us',
        copy: 'Help with events, transportation coordination, interpretation, youth activities, art, outreach, mentorship, or professional expertise.',
        action: 'Volunteer With Us',
    },
    {
        icon: Megaphone,
        title: 'Become a mentor or speaker',
        copy: 'Entrepreneurs, educators, artists, health professionals, and community leaders can share practical knowledge in accessible ways.',
        action: 'Share Your Expertise',
    },
    {
        icon: Sparkles,
        title: 'Support the mission',
        copy: 'Financial and in-kind support can expand programs, transportation, interpretation, childcare, supplies, and outreach.',
        action: 'Support Our Work',
    },
];

export default function GetInvolved() {
    return (
        <PublicLayout>
            <Head>
                <title>Get Involved | Arab Women for Women</title>
                <meta name="description" content="Join, volunteer, mentor, speak, or support women-led community programs in Northwest Arkansas." />
            </Head>
            <PageHero
                compact
                eyebrow="Get involved"
                title="There is a place for you in this community."
                copy="Take part as a participant, volunteer, mentor, speaker, partner, sponsor, or supporter—and help turn connection into possibility."
                image="/images/program-art.jpg"
                imageAlt="Participants making art together during an Arab Women for Women activity"
                primary={{ label: 'Tell Us How You Want to Help', href: '/contact' }}
            />

            <section className="pathways-section section-pad">
                <div className="site-container pathway-list">
                    {pathways.map((pathway, index) => {
                        const Icon = pathway.icon;
                        return (
                            <article className="pathway-row reveal" key={pathway.title}>
                                <span className="pathway-number">0{index + 1}</span>
                                <Icon aria-hidden="true" />
                                <div>
                                    <h2>{pathway.title}</h2>
                                    <p>{pathway.copy}</p>
                                </div>
                                <Button asChild variant="outline" className="rounded-full">
                                    <Link href={`/contact?interest=${encodeURIComponent(pathway.action)}`}>
                                        {pathway.action}<ArrowRight data-icon="inline-end" />
                                    </Link>
                                </Button>
                            </article>
                        );
                    })}
                </div>
            </section>

            <section className="volunteer-values section-pad">
                <div className="site-container volunteer-values-inner reveal">
                    <p className="eyebrow">How we show up</p>
                    <h2>Reliability. Respect. Confidentiality. Cultural humility. A willingness to listen.</h2>
                    <p>
                        We create welcoming, accessible programs by treating every woman as a
                        partner and every contribution as part of a shared community.
                    </p>
                </div>
            </section>
        </PublicLayout>
    );
}
