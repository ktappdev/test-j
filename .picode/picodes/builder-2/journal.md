
<!-- 2026-08-02 22:12 -->
Working on: Revamp /tax page — full rewrite to warm dark editorial theme matching /4 design language.
Done: Read all prerequisites — tax.astro frontmatter (taxServices/consultingServices data, SEO/structuredData), 4.astro (design reference, data-reveal script, fonts, style patterns), auditing.astro (page-scoped style overrides pattern, skip-link), ContactForm.tsx (props, shadcn components, theme accent), Layout.astro (props, chrome structure, WhatsAppButton), Nav.astro, WhatsAppLink.astro. Confirmed image_11.jpeg + image_13.jpeg exist in public/images. Found ContactForm shadcn classes needing dark overrides. Found auditing.astro theme prop only passes accent — will pass theme={{ accent: '#4A5DB5' }}.
Doing: Writing full rewrite of src/pages/tax.astro — Layout import, indigo accent, 5 sections (hero image_11 + rgba overlay, ruled-list compliance, 5/7 consulting + image_13, manifesto, 5/7 contact + ContactForm dark restyle via page-scoped CSS overrides).
Next: Write tax.astro, then run pnpm exec tsc --noEmit + pnpm build, verify dist output, reply to coordinator.
Blockers: none — but noting ContactForm uses shadcn Input/Textarea/Button with hardcoded `bg-white/10 border-white/20 text-white` classes; will override via page-scoped CSS targeting .bg-white\/10 etc. Theme prop only controls submit button accent.
