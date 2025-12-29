# AGENTS.md

## Commands
- **Dev**: `pnpm dev` (localhost:4321)
- **Build**: `pnpm build`
- **Type check**: `pnpm exec tsc --noEmit` or `pnpm astro check`
- **Test**: `TEST_URL=http://localhost:4321 node scripts/test-website.js` (Lighthouse audits)

## Architecture
Astro 5.6 + React 18 static site for 3 business verticals: Farming, Real Estate, Legal Services.
- `src/components/ui/` - shadcn/ui components (Radix primitives)
- `src/components/islands/` - React interactive islands
- `src/pages/businesses/{farming,real-estate,legal-services}/` - Business pages
- `src/lib/utils.ts` - Utility functions (clsx + tailwind-merge)
- Path alias: `@/` → `./src/`

## Code Style
- Use existing shadcn/ui components as templates for new components
- Tailwind CSS with CSS variables for theming (see `tailwind.config.mjs`)
- TypeScript strict mode enabled; run type checks before committing
- React Hook Form for forms, EmailJS for email integration
- Astro pages use `.astro` format; interactive components use React islands
