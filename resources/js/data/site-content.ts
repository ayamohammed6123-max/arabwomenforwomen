import {
    BriefcaseBusiness,
    HandHeart,
    HeartPulse,
    Landmark,
    Palette,
    Route,
    Sparkles,
    UsersRound,
    WalletCards,
} from 'lucide-react';

export const navigation = [
    { label: 'About', href: '/about' },
    { label: 'Programs', href: '/programs' },
    { label: 'Activities & Events', href: '/activities-events' },
    { label: 'Impact', href: '/impact' },
    { label: 'Get Involved', href: '/get-involved' },
    { label: 'Partners', href: '/partners' },
    { label: 'Contact', href: '/contact' },
];

export const pillars = [
    {
        title: 'Community & Belonging',
        description: 'Gatherings and cross-cultural experiences that reduce isolation, build friendships, and strengthen support networks.',
        icon: UsersRound,
    },
    {
        title: 'Wellness & Creative Expression',
        description: 'Culturally responsive wellness, art, and storytelling that support reflection, joy, identity, and emotional well-being.',
        icon: Sparkles,
    },
    {
        title: 'Leadership & Civic Voice',
        description: 'Opportunities to build confidence, share perspectives, lead community initiatives, and help shape solutions.',
        icon: Landmark,
    },
    {
        title: 'Entrepreneurship & Opportunity',
        description: 'Practical learning, financial education, mentorship, and connections that strengthen economic independence.',
        icon: BriefcaseBusiness,
    },
];

export const programs = [
    {
        title: 'Community Connection & Belonging',
        description: 'Welcoming gatherings, cultural celebrations, shared learning, and peer connection help women form friendships and reduce isolation.',
        details: 'Monthly gatherings, cross-cultural meals, community outings, resource conversations, and peer-led activities.',
        icon: UsersRound,
    },
    {
        title: 'Wellness & Emotional Well-Being',
        description: 'Supportive conversations and culturally responsive education recognize that wellness can begin with safety, connection, and being heard.',
        details: 'Wellness workshops, stress-management education, movement, mindfulness, and trusted referrals.',
        icon: HeartPulse,
    },
    {
        title: 'Art, Storytelling & Cultural Expression',
        description: 'Creative spaces help women express experience, preserve culture, celebrate identity, and build understanding across communities.',
        details: 'Visual art, photography, cultural crafts, personal storytelling, exhibitions, and intergenerational projects.',
        icon: Palette,
    },
    {
        title: 'Leadership & Community Voice',
        description: 'Women recognize and use the leadership skills they already possess through facilitation, volunteering, and community-led projects.',
        details: 'Leadership workshops, public speaking, advisory roles, civic education, and facilitation practice.',
        icon: HandHeart,
    },
    {
        title: 'Entrepreneurship & Economic Empowerment',
        description: 'Pathways for women to explore ideas, strengthen business skills, connect with mentors, and find trustworthy resources.',
        details: 'Idea development, budgeting, pricing, marketing, mentorship, resource navigation, and entrepreneur showcases.',
        icon: BriefcaseBusiness,
    },
    {
        title: 'Financial Education',
        description: 'Accessible, respectful learning helps women make informed decisions and pursue personal or business goals with confidence.',
        details: 'Household budgeting, banking, credit, saving, consumer protection, taxes, and small-business finances.',
        icon: WalletCards,
    },
    {
        title: 'Youth & Family Engagement',
        description: 'Young people and families participate in art, culture, volunteer service, and leadership alongside the women in their lives.',
        details: 'Youth volunteering, creative activities, cultural projects, and intergenerational leadership.',
        icon: UsersRound,
    },
    {
        title: 'Resource Navigation',
        description: 'Trusted partnerships create warm connections to health, education, food, employment, language, legal, and community resources.',
        details: 'Practical guidance and coordinated referrals without promising services outside our expertise.',
        icon: Route,
    },
];

export const interests = [
    'Joining a program',
    'Newsletter updates',
    'Volunteering',
    'Partnership',
    'Funding or sponsorship',
    'Mentoring or speaking',
    'Media',
    'Other',
];
