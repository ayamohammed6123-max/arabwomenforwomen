import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Compass, Heart, Sprout, UsersRound } from 'lucide-react';

import { PageHero } from '@/components/public/page-hero';
import { SectionHeading } from '@/components/public/section-heading';
import { Button } from '@/components/ui/button';
import { PublicLayout } from '@/layouts/public-layout';

const values = [
    ['Belonging', 'Every woman deserves a place where she is welcomed and respected.'],
    ['Dignity', 'Women are partners and leaders, not problems to be solved.'],
    ['Cultural humility', 'We listen, learn, and honor different identities and experiences.'],
    ['Leadership', 'Lived experience is expertise, and community voices shape solutions.'],
    ['Opportunity', 'Skills, networks, mentorship, and resources should be accessible.'],
    ['Collaboration', 'Strong communities are built across cultures and generations.'],
];

const leaders = [
    {
        name: 'Malath Alarnosi',
        role: 'Founder & Chief Executive Officer',
        initials: 'MA',
        image: '/images/leadership-malath.jpeg',
        imageAlt: 'Malath Alarnosi, Founder and Chief Executive Officer of Arab Women for Women',
        bio: [
            'Malath Alarnosi is the Founder and Chief Executive Officer of Arab Women for Women (AWW), a community-based nonprofit dedicated to empowering women and strengthening families through connection, education, advocacy, leadership, and access to resources.',
            'With extensive experience in refugee and immigrant services, community development, health promotion, and social work, Malath founded AWW to create a welcoming and supportive space where women can build meaningful connections, access resources, develop their strengths, and create opportunities for themselves and their families.',
            'As CEO, Malath provides strategic leadership for the organization, develops community partnerships, oversees programs and organizational growth, and advocates for culturally responsive services that address the needs of women and families. Under her leadership, AWW has developed initiatives focused on wellness, mental health, education, food access, arts and culture, leadership development, and community connection.',
            'Malath believes that when women have the support, resources, and opportunities to lead, they strengthen not only their own lives but also their families and communities.',
        ],
    },
    {
        name: 'Dr. Hawraa Alzouwain',
        role: 'Co-Founder & Chief Program and Development Officer',
        initials: 'HA',
        image: '/images/leadership-hawraa.jpeg',
        imageAlt: 'Dr. Hawraa Alzouwain, Co-Founder and Chief Program and Development Officer of Arab Women for Women',
        bio: [
            'Dr. Hawraa Alzouwain is the Co-Founder and Chief Program and Development Officer of Arab Women for Women (AWW) and a faculty member at the University of Arkansas. As an educator and community advocate, she brings a strong commitment to education, women’s well-being, and community development.',
            'In her executive leadership role at AWW, Dr. Alzouwain leads education and program development initiatives while supporting grant development, funding opportunities, and strategic partnerships. She works collaboratively with community organizations, healthcare professionals, and educators to expand programs and connect women with trusted information, educational opportunities, and community resources.',
            'She also helps develop wellness initiatives that support women’s mental, emotional, physical, and social well-being through education, art, movement, and community-based activities.',
            'Dr. Alzouwain is committed to creating opportunities for women to learn, connect, grow, and build a strong sense of belonging within their communities.',
        ],
    },
    {
        name: 'Suha Thiab',
        role: 'Co-Founder & Deputy Executive Director',
        initials: 'ST',
        bio: [
            'Suha Thiab is a Co-Founder and the Deputy Executive Director of Arab Women for Women (AWW). She helps shape the organization’s direction while supporting programs, community engagement, outreach, and day-to-day operations.',
            'As a mother of three and an active community advocate, Suha brings a strong understanding of the importance of supportive networks for women and families. She is passionate about empowering women, strengthening their voices, and creating opportunities for personal growth, leadership, and greater independence.',
            'As a co-founder, Suha has helped build AWW as a welcoming place where women can connect, learn, share experiences, and develop meaningful relationships. She works alongside the executive leadership team to strengthen community participation and ensure that programs remain responsive to the women and families AWW serves.',
            'Suha believes that empowered women build stronger families and stronger communities, and she is committed to ensuring that every woman who connects with AWW feels welcomed, valued, and supported.',
        ],
    },
    {
        name: 'Shaima Abdalhadi',
        role: 'Board Member & Education and Community Engagement Coordinator',
        initials: 'SA',
        bio: [
            'Shaima Abdalhadi serves as a Board Member and Education and Community Engagement Coordinator for Arab Women for Women (AWW). She is an educator, interpreter, and community leader with more than 15 years of experience in education, language services, and community engagement, and holds a Bachelor’s degree in Teaching English.',
            'Her professional background includes teaching English, mentoring young women through international programs, and providing Arabic-English interpretation for local and international organizations. Since moving to Northwest Arkansas, she has remained actively involved in initiatives that promote education, cultural understanding, and community connection.',
            'In her board and coordination roles, Shaima helps guide AWW’s community-centered work and supports education and engagement initiatives. She helps women navigate language and cultural barriers, connect with resources, and participate more fully in their communities.',
            'As a bilingual community advocate, she is passionate about using education, communication, and cross-cultural understanding to help women and families feel informed, connected, and empowered.',
        ],
    },
];

export default function About() {
    return (
        <PublicLayout>
            <Head>
                <title>About Us | Arab Women for Women</title>
                <meta name="description" content="Learn how Arab Women for Women builds belonging and opportunity through women-led, culturally responsive community programs." />
            </Head>
            <PageHero
                compact
                eyebrow="Our story"
                title="Rooted in lived experience. Growing through shared leadership."
                copy="Our name honors the women who founded this work. Our mission welcomes women across cultures, nationalities, races, faiths, and life experiences."
                image="/images/coffee-conversation-2.jpg"
                imageAlt="Arab Women for Women participants gathering around a shared table"
            />

            <section className="section-pad">
                <div className="site-container narrative-grid">
                    <div className="narrative-sticky reveal">
                        <p className="eyebrow">How it began</p>
                        <h2>No woman should navigate change or a new beginning alone.</h2>
                    </div>
                    <div className="narrative-body reveal">
                        <p className="lead-paragraph">
                            Arab Women for Women (AWW) was founded in 2024 to create a
                            welcoming and supportive space where women and families can
                            connect, grow, and access meaningful opportunities.
                        </p>
                        <p>
                            The organization grew from listening to women and families seeking
                            connection, understanding, practical support, and a stronger sense
                            of belonging. Our name honors our Arab-women-led roots, but our
                            programs welcome women and families from all backgrounds.
                        </p>
                        <p>
                            Today, AWW brings communities together through social gatherings,
                            wellness and creative activities, education, leadership
                            development, entrepreneurship and financial learning, youth
                            engagement, and connections to trusted resources.
                        </p>
                        <p>
                            We believe that when women feel supported, connected, and
                            empowered, they strengthen their families and communities.
                        </p>
                    </div>
                </div>
            </section>

            <section className="values-section section-pad">
                <div className="site-container">
                    <SectionHeading eyebrow="What guides us" title="Values made visible in how we work." />
                    <div className="values-grid">
                        {values.map(([title, copy], index) => (
                            <article className="value-item reveal" key={title}>
                                <span>{String(index + 1).padStart(2, '0')}</span>
                                <h3>{title}</h3>
                                <p>{copy}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section-pad">
                <div className="site-container">
                    <SectionHeading
                        eyebrow="What makes us different"
                        title="Community is not the audience. Community is the author."
                        copy="Our methods protect dignity while opening real pathways to participation and leadership."
                    />
                    <div className="difference-grid">
                        {[
                            [UsersRound, 'Community-shaped', 'Participants help identify priorities and shape programs.'],
                            [Heart, 'Relationship-centered', 'Trust and belonging come before services.'],
                            [Compass, 'Cross-cultural', 'Women from different communities learn from one another.'],
                            [Sprout, 'Strengths-based', 'We recognize ability, creativity, leadership, and resilience.'],
                        ].map(([Icon, title, copy]) => {
                            const ItemIcon = Icon as typeof UsersRound;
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

            <section className="leadership-section section-pad" id="leadership">
                <div className="leadership-orbit" aria-hidden="true" />
                <div className="site-container">
                    <div className="leadership-heading reveal">
                        <div>
                            <p className="eyebrow">Leadership bios</p>
                            <h2>Women leading with experience, care, and community trust.</h2>
                        </div>
                        <p>
                            Our leadership brings together lived experience, education,
                            community advocacy, and a shared commitment to helping women and
                            families belong, grow, and lead.
                        </p>
                    </div>

                    <div className="leadership-featured">
                        {leaders.slice(0, 2).map((leader, index) => (
                            <article className={`leader-profile reveal ${index === 1 ? 'is-reverse' : ''}`} key={leader.name}>
                                <figure className="leader-portrait">
                                    <img src={leader.image} alt={leader.imageAlt} loading="lazy" />
                                    <span aria-hidden="true">{leader.initials}</span>
                                </figure>
                                <div className="leader-copy">
                                    <p className="leader-role">{leader.role}</p>
                                    <h3>{leader.name}</h3>
                                    <div className="leader-bio">
                                        {leader.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="leadership-team-grid">
                        {leaders.slice(2).map((leader) => (
                            <article className="leader-text-card reveal" key={leader.name}>
                                <div className="leader-card-top">
                                    <span aria-hidden="true">{leader.initials}</span>
                                    <div>
                                        <p>{leader.role}</p>
                                        <h3>{leader.name}</h3>
                                    </div>
                                </div>
                                <div className="leader-bio">
                                    {leader.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="leadership-cta reveal">
                        <p>Connect with the women shaping our next chapter.</p>
                        <Button asChild size="lg" className="rounded-full px-6">
                            <Link href="/contact">
                                Contact the organization <ArrowRight data-icon="inline-end" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
