import { Head, useForm, usePage } from '@inertiajs/react';
import { FormEvent } from 'react';
import { ArrowDownRight, CheckCircle2, Languages, MapPin, Send } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { interests } from '@/data/site-content';
import { PublicLayout } from '@/layouts/public-layout';

type ContactForm = {
    name: string;
    email: string;
    phone: string;
    organization: string;
    interest: string;
    preferred_language: string;
    message: string;
    consent: boolean;
    website: string;
};

export default function Contact() {
    const { props } = usePage<{ flash?: { success?: string } }>();
    const { data, setData, post, processing, errors, reset } = useForm<ContactForm>({
        name: '', email: '', phone: '', organization: '', interest: '',
        preferred_language: 'English', message: '', consent: false, website: '',
    });

    function submit(event: FormEvent) {
        event.preventDefault();
        post('/contact', { preserveScroll: true, onSuccess: () => reset() });
    }

    return (
        <PublicLayout>
            <Head>
                <title>Contact Us | Arab Women for Women</title>
                <meta name="description" content="Contact Arab Women for Women to join, volunteer, partner, sponsor, mentor, or learn more." />
            </Head>
            <section className="contact-premium-hero">
                <div className="contact-hero-ring contact-hero-ring-one" aria-hidden="true" />
                <div className="contact-hero-ring contact-hero-ring-two" aria-hidden="true" />
                <div className="site-container contact-hero-grid">
                    <div className="contact-hero-visual hero-animate">
                        <figure><img src="/images/coffee-conversation-2.jpg" alt="Arab Women for Women participants sharing a welcoming community conversation" /></figure>
                        <div className="contact-image-note">
                            <span>Northwest Arkansas</span>
                            <strong>Every conversation can open a door.</strong>
                        </div>
                    </div>
                    <div className="contact-hero-copy">
                        <p className="eyebrow hero-animate">Contact</p>
                        <h1 className="hero-animate">Your next connection can start here.</h1>
                        <p className="contact-hero-lede hero-animate">Join a program, share your expertise, or build something meaningful with us. Tell us what brings you here.</p>
                        <div className="contact-intent-list hero-animate" aria-label="Ways to connect">
                            {['Join a program', 'Volunteer or mentor', 'Partner or sponsor', 'Ask a question'].map((item, index) => (
                                <a href="#contact-form" key={item}>
                                    <span>0{index + 1}</span>{item}<ArrowDownRight aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                        <div className="contact-hero-meta hero-animate">
                            <span><MapPin aria-hidden="true" /> Northwest Arkansas</span>
                            <span><Languages aria-hidden="true" /> Language support may be available</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="contact-section section-pad" id="contact-form">
                <div className="site-container contact-grid">
                    <aside className="contact-aside reveal">
                        <p className="eyebrow">Where we are</p>
                        <h2>Northwest Arkansas, United States</h2>
                        <div className="contact-detail"><MapPin aria-hidden="true" /><span>Serving Northwest Arkansas and building partnerships beyond our region.</span></div>
                        <div className="contact-detail"><Languages aria-hidden="true" /><span>Language support may be available. Tell us your preferred language and accessibility needs.</span></div>
                        <p className="privacy-note">
                            Please do not include confidential medical, legal, immigration,
                            or financial information in this form.
                        </p>
                    </aside>

                    <form className="contact-form reveal" onSubmit={submit} noValidate>
                        {props.flash?.success && (
                            <div className="success-message" role="status">
                                <CheckCircle2 aria-hidden="true" /> {props.flash.success}
                            </div>
                        )}
                        <div className="form-grid">
                            <Field label="Name" error={errors.name} required>
                                <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} aria-invalid={Boolean(errors.name)} autoComplete="name" />
                            </Field>
                            <Field label="Email" error={errors.email} required>
                                <Input id="email" type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} aria-invalid={Boolean(errors.email)} autoComplete="email" />
                            </Field>
                            <Field label="Phone (optional)" error={errors.phone}>
                                <Input id="phone" value={data.phone} onChange={(e) => setData('phone', e.target.value)} aria-invalid={Boolean(errors.phone)} autoComplete="tel" />
                            </Field>
                            <Field label="Organization (optional)" error={errors.organization}>
                                <Input id="organization" value={data.organization} onChange={(e) => setData('organization', e.target.value)} aria-invalid={Boolean(errors.organization)} autoComplete="organization" />
                            </Field>
                            <Field label="I am interested in" error={errors.interest} required>
                                <select id="interest" value={data.interest} onChange={(e) => setData('interest', e.target.value)} aria-invalid={Boolean(errors.interest)}>
                                    <option value="">Select one</option>
                                    {interests.map((interest) => <option key={interest}>{interest}</option>)}
                                </select>
                            </Field>
                            <Field label="Preferred language" error={errors.preferred_language} required>
                                <Input id="preferred_language" value={data.preferred_language} onChange={(e) => setData('preferred_language', e.target.value)} aria-invalid={Boolean(errors.preferred_language)} />
                            </Field>
                        </div>
                        <Field label="Message" error={errors.message} required>
                            <Textarea id="message" value={data.message} onChange={(e) => setData('message', e.target.value)} aria-invalid={Boolean(errors.message)} />
                        </Field>
                        <div className="hidden-honeypot" aria-hidden="true">
                            <Label htmlFor="website">Website</Label>
                            <Input id="website" tabIndex={-1} autoComplete="off" value={data.website} onChange={(e) => setData('website', e.target.value)} />
                        </div>
                        <div className="consent-field" data-invalid={Boolean(errors.consent) || undefined}>
                            <Checkbox id="consent" checked={data.consent} onCheckedChange={(checked) => setData('consent', checked === true)} aria-invalid={Boolean(errors.consent)} />
                            <div>
                                <Label htmlFor="consent">I agree that Arab Women for Women may contact me about this inquiry.</Label>
                                {errors.consent && <p className="field-error">{errors.consent}</p>}
                            </div>
                        </div>
                        <Button type="submit" size="lg" className="rounded-full px-6" disabled={processing}>
                            <Send data-icon="inline-start" /> {processing ? 'Sending…' : 'Send Message'}
                        </Button>
                    </form>
                </div>
            </section>
        </PublicLayout>
    );
}

function Field({ label, error, required, children }: { label: string; error?: string; required?: boolean; children: React.ReactNode }) {
    const id = (children as React.ReactElement<{ id?: string }>).props.id;
    return (
        <div className="form-field" data-invalid={Boolean(error) || undefined}>
            <Label htmlFor={id}>{label}{required && <span aria-hidden="true"> *</span>}</Label>
            {children}
            {error && <p className="field-error">{error}</p>}
        </div>
    );
}
