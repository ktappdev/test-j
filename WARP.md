# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.
``

Repository: multi-business-website (Astro + React, Tailwind, shadcn-style UI)

1) Quickstart and essential commands
- Prereqs: Node >= 18 and pnpm installed. Preferred package manager is pnpm (pnpm-lock.yaml present).
- Install deps:
  - pnpm install
- Local dev (default: http://localhost:4321):
  - pnpm dev
- Build and preview production output:
  - pnpm build
  - pnpm preview  # serves ./dist
- Astro CLI (via script):
  - pnpm astro -- --help
  - pnpm astro check  # type-aware Astro diagnostics
- Type checking (no emit):
  - pnpm exec tsc --noEmit

Testing (Lighthouse, responsive, broken links):
- Against local dev (ensure server is running first):
  - TEST_URL=http://localhost:4321 node scripts/test-website.js
- Against a deployed URL:
  - TEST_URL=https://your-domain.example node scripts/test-website.js
- Artifacts are written to ./test-results/*.json and a summary to ./test-results/test-summary.json
- Scope control: pages are defined in scripts/test-website.js (PAGES_TO_TEST). To test a single page, temporarily modify that array and run the command above.

2) High-level architecture and structure
- Framework: Astro with static output (astro.config.mjs sets output: 'static'). Vite is used under the hood via Astro.
- React islands: @astrojs/react is integrated. React is used for interactive components and UI primitives (e.g., Radix UI; shadcn-style components in src/components/ui). Prefer Astro components for static content and React for interactivity.
- Styling: Tailwind CSS via @astrojs/tailwind. Tailwind tokens (colors, radius, animations) are configured in tailwind.config.mjs. Global styles imported in src/layouts/Layout.astro.
- Aliases and TS config: The alias @ points to ./src (configured in astro.config.mjs vite.resolve.alias and tsconfig.json paths). TypeScript strict config extends astro/tsconfigs/strict.
- Routing: File-based routing in src/pages provides multi-business top-level pages:
  - / (index.astro), /about, /contact, and business verticals: /farming.astro, /real-estate.astro, /legal-services.astro
  - Additional nested content lives under src/pages/businesses when needed
- Layout and shared UI:
  - src/layouts/Layout.astro: global HTML shell, meta tags, transitions, Nav, footer, main content slot
  - src/components/Nav.astro, Footer.astro, and multiple business-oriented components under src/components/businesses and src/components/ui
- Build output: dist/ with assets under _assets (astro.config.mjs build.assets). Suitable for static hosting/CDN.

3) Project specifics and conventions
- Toolchain versions:
  - Node: engines >= 18 (package.json)
  - TypeScript present; run type checks with pnpm exec tsc --noEmit
- Package scripts (package.json):
  - dev, start (alias of dev), build, preview, astro
- Path aliases:
  - @/* -> src/* (usable in both Astro/TS/JS)
- UI libraries:
  - Radix UI (dropdown/menu/dialog/label), lucide-react icons, class-variance-authority, clsx, tailwind-merge
- Transitions:
  - Uses astro:transitions ViewTransitions in Layout.astro for page transition effects

4) Working with React in Astro (islands)
- Keep React components small and focused; use Astro for static rendering when possible to minimize hydration.
- Hydration: choose appropriate client directive (client:load, client:idle, client:visible) at the usage site when adding interactive islands.
- SSR constraints: Some UI libs expect browser APIs; ensure components are only hydrated client-side as needed.

5) Styling system
- Tailwind content scanning includes Astro/TSX files under ./src.
- Design tokens (colors, radius) defined in tailwind.config.mjs; extend as needed per business vertical.
- shadcn-style UI lives under src/components/ui. Prefer composing Tailwind utilities; extract to CSS only when utility composition becomes unwieldy.

6) Multi-business vertical model
- Current verticals/pages: Farming (/farming), Real Estate (/real-estate), Legal Services (/legal-services).
- Shared navigation (Nav.astro) provides access to verticals; shared layout and global styles maintain consistent shell.
- Extending with a new vertical:
  - Add a new Astro page under src/pages/<vertical>.astro using Layout.astro.
  - Create vertical-specific components under src/components/businesses as needed.
  - Add navigation entries and any themed styles or tokens.
  - Include the new route in scripts/test-website.js PAGES_TO_TEST and re-run tests.

7) Forms and EmailJS
- The project includes @emailjs/browser; contact forms are implemented as components under src/components (and/or src/components/businesses). When wiring EmailJS:
  - Use public keys only on the client; never commit secrets.
  - Provide keys via environment variables or safe config, and handle errors gracefully.
  - Validate form input on the client and provide user feedback.

8) QA and test workflow details
- Testing script (scripts/test-website.js) runs three checks per page:
  - Lighthouse audits (performance, accessibility, best-practices, SEO) via chrome-launcher+lighthouse
  - Broken link checks via broken-link-checker
  - Responsive checks with Puppeteer across desktop/tablet/mobile viewports
- Configure base URL using TEST_URL; default is http://localhost:3000 in the script, but use http://localhost:4321 for Astro dev unless overridden.
- Results: JSON per page in ./test-results; a summary report is written to ./test-results/test-summary.json with averages across pages.
- To adjust the page matrix, edit PAGES_TO_TEST inside scripts/test-website.js.

9) Notes from README
- Commands (using pnpm) align with the Astro starter:
  - pnpm install, pnpm dev (http://localhost:4321), pnpm build, pnpm preview, pnpm astro ...
- Testing notes in README reference this repository’s test script and where results are stored.

10) Troubleshooting
- If styles are missing, confirm Tailwind content paths include your files (tailwind.config.mjs) and that globals.css is imported by Layout.astro.
- If hydration warnings occur, ensure interactive components are wrapped as React islands and hydrated with an appropriate client directive.
- If the testing script fails to launch Chrome, ensure a headless-capable Chrome/Chromium is available on PATH.
- If tests hit the wrong port locally, set TEST_URL explicitly to your dev server URL (e.g., TEST_URL=http://localhost:4321).

11) Open questions and to-dos
- The testing script hardcodes PAGES_TO_TEST; consider parameterizing it (e.g., accept a comma-separated list via env or CLI) to enable single-page runs without editing the file.
- If EmailJS is actively used, document required public keys and service/template IDs in an example env file (without secrets) and reference where they’re consumed in components.

