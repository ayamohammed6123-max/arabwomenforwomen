<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- Inline script to detect system dark mode preference and apply it immediately --}}
        <script>
            (function() {
                const appearance = '{{ $appearance ?? "system" }}';

                if (appearance === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

                    if (prefersDark) {
                        document.documentElement.classList.add('dark');
                    }
                }
            })();
        </script>

        {{-- Inline style to set the HTML background color based on our theme in app.css --}}
                <style>
            html {
                background-color: oklch(1 0 0);
            }

            html.dark {
                background-color: oklch(0.145 0 0);
            }
        </style>

                <link rel="icon" href="/favicon.ico" sizes="any">
        <link rel="icon" href="/favicon.svg" type="image/svg+xml">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">
        <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png">
        <link rel="icon" type="image/png" sizes="512x512" href="/favicon-512.png">

        @fonts

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ config('app.name', 'Laravel') }}</title>
        </x-inertia::head>
    
        {{-- Force fresh CSS and critical styling override to bypass any aggressive client browser cache --}}
        <link rel="stylesheet" href="/build/assets/app-CrjiXvcs.css?v={{ time() }}">
                <style id="site-enhancements">
            /* Pillar Cards: Icon beside headline & removed unnecessary empty space */
            .pillar-card {
                position: relative !important;
                min-height: 250px !important;
                padding: 2rem 1.75rem 2rem !important;
                display: grid !important;
                grid-template-columns: auto 1fr !important;
                column-gap: 0.85rem !important;
                align-items: start !important;
            }
            .pillar-card > svg {
                grid-column: 1 !important;
                grid-row: 1 !important;
                width: 28px !important;
                height: 28px !important;
                color: #f19a80 !important;
                margin: 0.2rem 0 0 !important;
                flex-shrink: 0 !important;
            }
            .pillar-card h3 {
                grid-column: 2 !important;
                grid-row: 1 !important;
                color: #ffffff !important;
                font-size: 1.8rem !important;
                line-height: 1.15 !important;
                margin: 0 !important;
                padding-right: 2.2rem !important;
            }
            .pillar-card p {
                grid-column: 1 / -1 !important;
                grid-row: 2 !important;
                color: rgba(255,255,255,.66) !important;
                font-size: .92rem !important;
                line-height: 1.6 !important;
                margin-top: 1.1rem !important;
            }

            /* Difference & Impact Cards */
            .difference-card, .impact-card {
                min-height: 210px !important;
                padding: 1.85rem 1.65rem 1.85rem !important;
                display: grid !important;
                grid-template-columns: auto 1fr !important;
                column-gap: 0.85rem !important;
                align-items: start !important;
            }
            .difference-card svg, .impact-card svg {
                grid-column: 1 !important;
                grid-row: 1 !important;
                width: 28px !important;
                height: 28px !important;
                color: var(--coral-deep) !important;
                margin: 0.15rem 0 0 !important;
                flex-shrink: 0 !important;
            }
            .difference-card h3, .impact-card h3 {
                grid-column: 2 !important;
                grid-row: 1 !important;
                font-size: 1.8rem !important;
                line-height: 1.15 !important;
                margin: 0 !important;
            }
            .difference-card p, .impact-card p {
                grid-column: 1 / -1 !important;
                grid-row: 2 !important;
                color: var(--ink-muted) !important;
                font-size: .92rem !important;
                line-height: 1.6 !important;
                margin-top: 1rem !important;
            }

            /* Footer Brand Logo on Dark Background */
            .footer-brand img {
                content: url('/images/arab-women-for-women-logo-white.png') !important;
                width: 175px !important;
                height: auto !important;
                max-height: 160px !important;
                object-fit: contain !important;
                object-position: left center !important;
                filter: drop-shadow(0 4px 18px rgba(0,0,0,.25)) !important;
            }

            /* Mobile Navigation Typography */
            .mobile-nav a {
                font-size: 1.45rem !important;
                padding: 0.5rem 0 !important;
            }

            /* Home Moment Note: Lightbulb inline */
            .home-moment-note {
                display: grid !important;
                grid-template-columns: auto 1fr !important;
                column-gap: 0.55rem !important;
                row-gap: 0.25rem !important;
                align-items: baseline !important;
            }
            .home-moment-note svg {
                grid-column: 1 !important;
                grid-row: 1 !important;
                align-self: center !important;
                width: 18px !important;
                height: 18px !important;
            }
            .home-moment-note span {
                grid-column: 2 !important;
                grid-row: 1 !important;
                line-height: 1.2 !important;
            }
            .home-moment-note span:last-child {
                grid-column: 1 / -1 !important;
                grid-row: 2 !important;
                margin-top: 0.25rem !important;
            }

            /* Values Grid: Desktop 3-column & Mobile responsive */
            .values-grid {
                display: grid !important;
                grid-template-columns: repeat(3, 1fr) !important;
                border-top: 1px solid var(--border) !important;
            }
            .value-item {
                border-bottom: 1px solid var(--border) !important;
                display: grid !important;
                grid-template-columns: auto 1fr !important;
                column-gap: 0.85rem !important;
                row-gap: 0.5rem !important;
                align-items: baseline !important;
                padding-top: 1.6rem !important;
                padding-bottom: 2rem !important;
                padding-right: 2rem !important;
                padding-left: 0 !important;
            }
            .value-item:nth-child(3n+2),
            .value-item:nth-child(3n+3) {
                padding-left: 2.25rem !important;
                border-left: 1px solid var(--border) !important;
            }
            .value-item span {
                grid-column: 1 !important;
                grid-row: 1 !important;
                color: var(--coral-deep) !important;
                font-size: 0.95rem !important;
                font-weight: 800 !important;
                letter-spacing: .06em !important;
                line-height: 1 !important;
                display: inline-block !important;
            }
            .value-item h3 {
                grid-column: 2 !important;
                grid-row: 1 !important;
                font-size: 2rem !important;
                line-height: 1.15 !important;
                margin: 0 !important;
                color: var(--slate-dark) !important;
            }
            .value-item p {
                grid-column: 1 / -1 !important;
                grid-row: 2 !important;
                color: var(--ink-muted) !important;
                font-size: 0.92rem !important;
                line-height: 1.65 !important;
                margin: 0 !important;
                margin-top: 0.35rem !important;
            }

            @media (max-width: 800px) and (min-width: 561px) {
                .values-grid {
                    grid-template-columns: repeat(2, 1fr) !important;
                }
                .value-item:nth-child(n) {
                    padding-left: 0 !important;
                    padding-right: 1.5rem !important;
                    border-left: 0 !important;
                }
                .value-item:nth-child(even) {
                    padding-left: 2rem !important;
                    border-left: 1px solid var(--border) !important;
                }
            }

            @media (max-width: 560px) {
                .values-grid {
                    grid-template-columns: 1fr !important;
                }
                .value-item:nth-child(n) {
                    border-left: 0 !important;
                    padding-left: 0 !important;
                    padding-right: 0 !important;
                    padding-block: 1rem 1.2rem !important;
                }
                .value-item h3 {
                    font-size: 1.7rem !important;
                }
            }
        </style>
        <script>
            (function() {
                function updateFooterLogo() {
                    var imgs = document.querySelectorAll('.footer-brand img');
                    for (var i = 0; i < imgs.length; i++) {
                        if (!imgs[i].src || !imgs[i].src.includes('logo-white.png')) {
                            imgs[i].src = '/images/arab-women-for-women-logo-white.png';
                        }
                    }
                }
                if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', updateFooterLogo);
                } else {
                    updateFooterLogo();
                }
                var obs = new MutationObserver(updateFooterLogo);
                obs.observe(document.documentElement, { childList: true, subtree: true });
            })();
        </script>

    </head>
    <body class="font-sans antialiased">
        <x-inertia::app />
    </body>
</html>
