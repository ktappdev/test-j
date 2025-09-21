# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a multi-business website built with Astro + React, serving three main business verticals: Farming, Real Estate, and Legal Services. The project uses a modern stack with Tailwind CSS for styling and shadcn-style UI components.

## Technology Stack

- **Framework**: Astro 5.6.1 (static site generation)
- **Frontend**: React 18.2.0 with TypeScript
- **Styling**: Tailwind CSS 3.4.1 with custom animations
- **UI Components**: shadcn/ui components with Radix UI primitives
- **Icons**: Lucide React
- **Forms**: React Hook Form with validation
- **Carousels**: Embla Carousel and Swiper
- **Email**: EmailJS browser integration

## Essential Commands

### Development
```bash
pnpm install        # Install dependencies
pnpm dev            # Start development server (localhost:4321)
pnpm build          # Build production site to ./dist/
pnpm preview        # Preview production build
```

### Type Checking
```bash
pnpm exec tsc --noEmit    # Type check without emitting files
pnpm astro check          # Astro-specific type diagnostics
```

### Testing
```bash
# Test local development server (ensure server is running first)
TEST_URL=http://localhost:4321 node scripts/test-website.js

# Test production URL
TEST_URL=https://your-domain.example node scripts/test-website.js
```

## Project Structure

```
src/
├── components/
│   ├── ui/                    # shadcn/ui components
│   ├── sections/              # Page sections and components
│   ├── businesses/            # Business-specific components
│   ├── real-estate/           # Real estate specific components
│   └── islands/               # React islands with interactivity
├── pages/
│   ├── businesses/
│   │   ├── farming/           # Farming business pages
│   │   ├── real-estate/       # Real estate business pages
│   │   └── legal-services/    # Legal services pages
│   ├── about.astro
│   ├── contact.astro
│   └── index.astro
├── layouts/                   # Astro layout components
├── lib/
│   └── utils.ts              # Utility functions (clsx + tailwind-merge)
├── styles/
│   ├── global.css            # Main styles with CSS variables
│   ├── businesses/           # Business-specific themes
│   ├── animations.css        # Custom animations
│   └── carousel.css          # Carousel-specific styles
└── assets/                   # Static assets
```

## Key Architecture Patterns

### Component Organization
- **UI Components**: Located in `src/components/ui/` following shadcn/ui patterns
- **Business Components**: Business-specific components in dedicated directories
- **React Islands**: Interactive components in `src/components/islands/`
- **Astro Pages**: Server-rendered pages in `.astro` format

### Styling System
- **CSS Variables**: Theme customization through CSS custom properties
- **Dark Mode**: Built-in dark mode support with class-based switching
- **Animations**: Custom keyframe animations defined in `tailwind.config.mjs`
- **Tailwind Config**: Extended with business-specific colors and utilities

### Data Flow
- **Static Props**: Data passed to Astro components via props
- **React State**: Interactive components use React state management
- **Form Handling**: React Hook Form for form validation and submission
- **Email Integration**: EmailJS for contact form functionality

## Configuration Files

### Astro Configuration (`astro.config.mjs`)
- React integration enabled
- Tailwind CSS integration
- Path aliases: `@/` maps to `./src/`
- Static output generation
- Vite alias configuration

### Tailwind Configuration
- Dark mode support via class strategy
- Custom animations and keyframes
- Extended color palette with CSS variables
- Container centering with custom breakpoints

### TypeScript Configuration
- Strict type checking enabled
- Path aliases matching Astro configuration
- React type definitions included

## Development Workflow

1. **Component Creation**: Use existing shadcn/ui components as templates
2. **Styling**: Leverage Tailwind utility classes and CSS variables
3. **Type Safety**: Run TypeScript checks before committing
4. **Testing**: Use the provided test script for Lighthouse audits
5. **Build**: Static generation with Astro for optimal performance

## Business-Specific Features

### Farming
- Equipment showcase with image galleries
- Service descriptions and pricing
- Seasonal content sections

### Real Estate
- Property listings with filters
- Agent profiles and contact information
- Interactive property galleries

### Legal Services
- Attorney profiles and specialties
- Service descriptions and case studies
- Consultation booking forms

## Testing Infrastructure

The project includes comprehensive testing via `scripts/test-website.js`:
- Lighthouse performance audits
- Accessibility compliance checks
- SEO validation
- Broken link detection
- Responsive design verification

Test results are saved to `./test-results/` with individual page results and summary reports.