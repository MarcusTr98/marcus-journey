# Marcus Journey

Interactive 3D portfolio for Marcus Tran — Production, Kaizen and Technology.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Production checks:

```bash
npm run typecheck
npm run lint
npm run build
npm run test
E2E_PRODUCTION=1 npm run test:e2e
```

The production browser suite starts the latest build on port 3101. Run it after `npm run build`. For development, `npm run test:e2e` starts or reuses a server on port 3100.

## Deploy to Vercel

Import the GitHub repository in Vercel and deploy with the default Next.js configuration. No environment variables or custom build command are required for the static portfolio.

## Architecture

- `src/components/world`: Three.js/R3F scene, road, car and landmarks
- `src/components/journey`: journey experience and scroll UI
- `src/components/portfolio`: portfolio, project details and production report viewer
- `src/data`: typed portfolio content and report loader
- `src/reports`: local production reports, shared theme and diagrams
- `src/stores`: Zustand journey state
- `src/lib`: shared helpers

The English and Chinese CV files live in `public/cv`. Public routes are `/vi`, `/en`, and `/zh`; `/` redirects to Vietnamese. Future optimized assets belong in `public/models`, `public/textures`, and `public/audio`.

## Foundation 0.3

- Locale-specific routes and metadata for Vietnamese, English, and Chinese
- Milestone localization resolved by stable IDs
- Adaptive 3D quality with instanced trees and rocks
- Playwright content invariants and browser journey checks
- Feature CSS and journey navigation extracted from the main application shell

## Release checks

Run `npm run check` and then `E2E_PRODUCTION=1 npm run test:e2e` to test the production build on desktop and mobile emulation. Vercel Git deployments are enabled only for `main` in `vercel.json`.

Gallery screenshots and thumbnails live in `public/products/<project>/`. Store, Electronics and Quiz use sample data. The Video images come from the project repository. Keep production reports free of internal records and company formulas.
