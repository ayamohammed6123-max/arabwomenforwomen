import { createInertiaApp } from '@inertiajs/react';
import type { ComponentType } from 'react';
import '../css/app.css';

const appName = import.meta.env.VITE_APP_NAME || 'Arab Women for Women';
const pages = import.meta.glob<{ default: ComponentType }>([
    './pages/home.tsx',
    './pages/about.tsx',
    './pages/programs.tsx',
    './pages/activities-events.tsx',
    './pages/impact.tsx',
    './pages/get-involved.tsx',
    './pages/partners.tsx',
    './pages/contact.tsx',
]);

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) => {
        const page = pages[`./pages/${name}.tsx`];

        if (!page) {
            throw new Error(`Unknown page: ${name}`);
        }

        return page().then((module) => module.default);
    },
    strictMode: true,
    progress: {
        color: '#e67859',
    },
});
