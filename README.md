# Arab Women for Women

A premium English-language informational website for Arab Women for Women, built with Laravel 13, React 19, TypeScript, Inertia, Tailwind CSS, shadcn/ui, and GSAP.

## Requirements

- PHP 8.3 or newer
- Composer
- Node.js 22 or newer
- pnpm

## Local setup

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
pnpm install
composer run dev
```

The contact form stores validated submissions in the `contact_inquiries` table. Configure the database connection in `.env` before running migrations.

## Production assets

```bash
pnpm run types:check
pnpm run build
```

The public site includes Home, About, Programs, Impact, Get Involved, Partners, and Contact pages. Content is maintained in `resources/js/data/site-content.ts` and the page components under `resources/js/pages`.
