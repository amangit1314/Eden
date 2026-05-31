# Eden

Eden is a modern Next.js landing page for an AI-powered system design diagram product. The current app showcases a polished marketing page built with Tailwind CSS and React, describing a product that generates architecture diagrams from natural language prompts or GitHub repositories.

> Note: The current repository includes a landing page and UI scaffolding. The dashboard route and Prisma backend are present as work-in-progress scaffolding, but the core experience today is the styled Next.js landing page.

## What this project does

- Renders a responsive landing page for an AI system design product called **Eden**
- Uses animated UI components for hero, demo, features, and call-to-action sections
- Demonstrates a design system with reusable components such as `FeatureCard`, `CodeExample`, and `DiagramPreview`
- Includes a partially scaffolded dashboard route under `src/app/(routes)/dashboard/page.tsx` (currently commented out)
- Includes Prisma configuration in `prisma/schema.prisma` for future database support

## Tech stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4
- Prisma 6 (configured, but no models defined yet)
- Lucide React icons
- `next/font` for font optimization

## Project structure

- `src/app/page.tsx` — landing page entry
- `src/components/landingPage/` — landing page feature components
- `src/app/layout.tsx` — root layout and metadata
- `prisma/schema.prisma` — Prisma datasource configuration

## Setup

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open the app in your browser:

```text
http://localhost:3000
```

## Available scripts

- `npm run dev` — start Next.js in development mode
- `npm run build` — build the production app
- `npm run start` — run the production build locally
- `npm run lint` — run ESLint checks

## Notes

- `prisma/schema.prisma` is configured with PostgreSQL support, but it currently contains no models.
- If you plan to enable database functionality, add your data models to `prisma/schema.prisma` and set `DATABASE_URL` in your environment.
- The dashboard page at `src/app/(routes)/dashboard/page.tsx` is currently a commented scaffold for a future admin/dashboard interface.

## Customize

- Update the hero and feature content in `src/components/landingPage/LandingPage.tsx`
- Add new diagram visuals in `src/components/landingPage/DiagramPreview.tsx`
- Extend the dashboard experience by uncommenting and completing `src/app/(routes)/dashboard/page.tsx`
