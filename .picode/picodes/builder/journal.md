
<!-- 2026-08-04 14:39 -->
Working on: Core Resend migration — replace EmailJS with Resend, add SSR adapter + secure API endpoint, rewrite ContactForm, update env
Done: None — task received, prerequisites identified (astro.config.mjs, ContactForm.tsx, .env.example, package.json)
Doing: Reading current files per prerequisites before starting changes
Next: pnpm add resend @astrojs/node + remove @emailjs/browser; switch astro.config to hybrid + node adapter; create src/pages/api/contact.ts; rewrite ContactForm (drop emailjs props, fetch /api/contact); update .env.example; run tsc + build
Blockers: none
