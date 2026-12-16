import { Head, Link } from '@inertiajs/react';
import { ArrowUpRight, CalendarDays, Instagram } from 'lucide-react';

import { PageHero } from '@/components/public/page-hero';
import { SectionHeading } from '@/components/public/section-heading';
import { Button } from '@/components/ui/button';
import { PublicLayout } from '@/layouts/public-layout';

const instagramProfile = 'https://www.instagram.com/arab_women_for_women/';

const pastEvents = [
    {
        title: 'Yoga, Craft & Community',
        date: 'February 28, 2026',
        description:
            'A welcoming afternoon of gentle movement, hands-on creativity, shared food, and conversation. Women from across Northwest Arkansas gathered to breathe, create, and build community together.',
        href: 'https://www.instagram.com/arab_women_for_women/reel/DVR6O42kVxz/',
        images: [
            ['/images/yoga-session.jpg', 'Yoga mats prepared for the wellness gathering'],
            ['/images/program-art.jpg', 'Participants making art together at a program table'],
            ['/images/coffee-conversation-2.jpg', 'Women connecting around a shared table'],
        ],
    },
    {
        title: 'Mind • Body • Art',
        date: 'January 31, 2026',
        description:
            'A women-only gathering centered on gentle yoga, creative activities, and meaningful connection, with refreshments and childcare helping make the afternoon accessible and welcoming.',
        href: 'https://www.instagram.com/arab_women_for_women/reel/DUHIxRgkWUD/',
        images: [
            ['/images/yoga-session.jpg', 'Yoga and wellness materials ready for participants'],
            ['/images/program-art.jpg', 'Creative activity supplies in use during an AWW program'],
            ['/images/community-gathering.jpg', 'Women gathered together during a community activity'],
        ],
    },
    {
        title: 'Holiday Potluck',
        date: 'December 21, 2025',
        description:
            'Women from different backgrounds came together to celebrate the season through food, music, games, henna, and cultural exchange—an evening shaped by joy, generosity, and belonging.',
        href: 'https://www.instagram.com/arab_women_for_women/p/DSDucHrEfhy/',
        images: [
            ['/images/holiday-potluck-flyer.jpg', 'Holiday Potluck event announcement'],
            ['/images/community-gathering.jpg', 'Women gathered around tables during an AWW community event'],
            ['/images/women-gathering.jpg', 'Women sharing conversation at an AWW gathering'],
        ],
    },
    {
        title: 'Coffee & Conversation',
        date: 'September 21, 2025',
        description:
            'Guided conversation cards sparked honest stories, trust, friendship, and a stronger sense of community. The gathering was led by AWW with support from Weaving NWA.',
        href: 'https://www.instagram.com/arab_women_for_women/p/DO42f7kDQVc/',
        images: [
            ['/images/coffee-conversation-2.jpg', 'Coffee & Conversation participants together'],
            ['/images/coffee-conversation.jpg', 'Coffee shared around the conversation table'],
            ['/images/women-gathering.jpg', 'Women continuing conversation during an AWW gathering'],
        ],
    },
];

export default function ActivitiesEvents() {
    return (
        <PublicLayout>
            <Head>
                <title>Activities & Events | Arab Women for Women</title>
                <meta
                    name="description"
                    content="Explore upcoming gatherings and highlights from Arab Women for Women programs and community events in Northwest Arkansas."
                />
            </Head>

            <PageHero
                compact
                eyebrow="Activities & events"
                title="Gather, create, learn, and belong."
                copy="Our events bring women and families together through wellness, art, culture, learning, and shared experiences across Northwest Arkansas."
                image="/images/coffee-conversation-2.jpg"
                imageAlt="Arab Women for Women participants gathered around a shared table"
                primary={{ label: 'Ask About the Next Event', href: '/contact' }}
            />

            <section className="events-upcoming section-pad" id="upcoming-events">
                <div className="site-container">
                    <SectionHeading
                        eyebrow="Upcoming events"
                        title="The next gathering is being planned."
                        copy="New dates will be announced on our main Instagram profile. You can also contact us to receive program and event updates."
                    />
                    <div className="upcoming-event-card reveal">
                        <div className="upcoming-event-icon" aria-hidden="true">
                            <CalendarDays />
                        </div>
                        <div>
                            <p className="eyebrow">New dates coming soon</p>
                            <h3>Be the first to hear what is next.</h3>
                            <p>
                                Follow AWW for confirmed dates, locations, registration details,
                                and accessibility information.
                            </p>
                        </div>
                        <div className="upcoming-event-actions">
                            <Button asChild size="lg" className="rounded-full px-6">
                                <a href={instagramProfile} target="_blank" rel="noreferrer">
                                    Follow on Instagram <Instagram data-icon="inline-end" />
                                </a>
                            </Button>
                            <Button asChild size="lg" variant="outline" className="rounded-full px-6">
                                <Link href="/contact">Get email updates</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="past-events-section section-pad" id="past-events">
                <div className="site-container">
                    <SectionHeading
                        eyebrow="Past events and activities"
                        title="A growing history of women showing up for one another."
                        copy="These moments are drawn from AWW’s public program and event posts. They reflect a community built through conversation, creativity, wellness, and shared celebration."
                    />

                    <div className="event-history">
                        {pastEvents.map((event, index) => (
                            <article className="event-story reveal" key={event.title}>
                                <div className="event-date-rail" aria-hidden="true">
                                    <span>{String(index + 1).padStart(2, '0')}</span>
                                    <i />
                                </div>
                                <div className="event-story-copy">
                                    <p className="event-date">{event.date}</p>
                                    <h3>{event.title}</h3>
                                    <p>{event.description}</p>
                                    <a href={event.href} target="_blank" rel="noreferrer">
                                        View the original Instagram post
                                        <ArrowUpRight aria-hidden="true" />
                                    </a>
                                </div>
                                <div className="event-photo-ribbon">
                                    {event.images.map(([src, alt], imageIndex) => (
                                        <figure key={`${event.title}-${src}-${imageIndex}`}>
                                            <img src={src} alt={alt} loading="lazy" />
                                        </figure>
                                    ))}
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="events-follow-band">
                <div className="site-container events-follow-inner">
                    <div>
                        <p className="eyebrow">Keep in touch</p>
                        <h2>See new community moments as they happen.</h2>
                    </div>
                    <Button asChild size="lg" className="rounded-full px-6">
                        <a href={instagramProfile} target="_blank" rel="noreferrer">
                            Visit our Instagram <ArrowUpRight data-icon="inline-end" />
                        </a>
                    </Button>
                </div>
            </section>
        </PublicLayout>
    );
}
