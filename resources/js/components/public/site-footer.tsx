import { Link } from '@inertiajs/react';
import { ArrowUpRight, Instagram, Linkedin, Mail, MapPin } from 'lucide-react';

import { navigation } from '@/data/site-content';

export function SiteFooter() {
    return (
        <footer className="site-footer">
            <div className="site-container footer-grid">
                <div className="footer-brand">
                    <img src="/images/arab-women-for-women-logo-white.png" alt="Arab Women for Women" />
                    <p>
                        An Arab-women-led nonprofit creating connection, wellness,
                        leadership, and economic opportunity across cultures.
                    </p>
                    <span className="footer-location">
                        <MapPin aria-hidden="true" /> Northwest Arkansas, United States
                    </span>
                </div>

                <div>
                    <p className="footer-heading">Explore</p>
                    <nav className="footer-links" aria-label="Footer navigation">
                        {navigation.map((item) => (
                            <Link key={item.href} href={item.href}>
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="footer-cta">
                    <p className="footer-heading">Stay connected</p>
                    <h2>Stronger together.</h2>
                    <p>Follow community stories, gatherings, and ways to take part.</p>
                    <div className="footer-social-links" aria-label="Arab Women for Women social media">
                        <a
                            href="https://www.instagram.com/arab_women_for_women/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Instagram aria-hidden="true" /> Instagram
                            <ArrowUpRight aria-hidden="true" />
                        </a>
                        <a
                            href="https://www.linkedin.com/company/arab-women-for-women"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Linkedin aria-hidden="true" /> LinkedIn
                            <ArrowUpRight aria-hidden="true" />
                        </a>
                        <Link href="/contact">
                            <Mail aria-hidden="true" /> Get email updates
                            <ArrowUpRight aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </div>
            <div className="site-container footer-bottom">
                <span>© {new Date().getFullYear()} Arab Women for Women.</span>
                <span>Founded by Arab women. Open to every woman.</span>
                <span>
                    Designed by <a href="https://double-business.com/">Double Business</a>
                </span>
            </div>
        </footer>
    );
}
