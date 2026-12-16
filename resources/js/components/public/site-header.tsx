import { Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, Menu } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { navigation } from '@/data/site-content';
import { cn } from '@/lib/utils';

export function SiteHeader() {
    const { url } = usePage();

    return (
        <>
            <div className="announcement">
                Women of every culture and background are welcome here.
            </div>
            <header className="site-header">
                <div className="site-container header-inner">
                    <Link href="/" className="brand-link" aria-label="Arab Women for Women home">
                        <img
                            src="/images/arab-women-for-women-logo.png"
                            alt="Arab Women for Women"
                        />
                    </Link>

                    <nav className="desktop-nav" aria-label="Primary navigation">
                        {navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn('nav-link', url === item.href && 'is-active')}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="header-actions">
                        <Button asChild size="lg" className="rounded-full px-5">
                            <Link href="/contact">
                                Join Our Community
                                <ArrowUpRight data-icon="inline-end" />
                            </Link>
                        </Button>
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="mobile-menu-button rounded-full"
                                    aria-label="Open navigation"
                                >
                                    <Menu />
                                </Button>
                            </SheetTrigger>
                            <SheetContent className="mobile-sheet">
                                <SheetHeader>
                                    <SheetTitle>Explore</SheetTitle>
                                    <SheetDescription>
                                        Founded by Arab women. Open to every woman.
                                    </SheetDescription>
                                </SheetHeader>
                                <nav className="mobile-nav" aria-label="Mobile navigation">
                                    <SheetClose asChild>
                                        <Link href="/">Home</Link>
                                    </SheetClose>
                                    {navigation.map((item) => (
                                        <SheetClose asChild key={item.href}>
                                            <Link href={item.href}>{item.label}</Link>
                                        </SheetClose>
                                    ))}
                                </nav>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </header>
        </>
    );
}
