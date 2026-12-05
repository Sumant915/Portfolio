# Portfolio project context

This repository contains Sumantra Singh's personal AI/ML engineering portfolio. Sumantra is pursuing B.Tech CSE (Artificial Intelligence and Machine Learning) at LNCT Bhopal, graduating in 2028, and is affiliated with EPAM Center of Excellence, Team Binary. Keep profile claims grounded in user-supplied or verified information. Follow the roadmap in README.md and confirm before expanding scope to publishing or integrations.

## Architecture

- The site is a single-page React and TypeScript app built by Vite. Use native fragment links and stable IDs for section navigation. Keep the sticky header offset and scroll tracking aligned.
- Put reusable page structure in `src/components/layout` and UI primitives in `src/components/ui`. Put page-specific content in `src/sections`.
- Store profile details, social URLs, interests, project records and navigation labels in `src/data`. Keep data free of React presentation concerns. Extract hooks and utilities only when they simplify components.
- Use Tailwind CSS v4 through `@tailwindcss/vite`. Define shared color, type and radius tokens in the CSS `@theme` in `src/index.css`. Use Lucide for functional icons. Prefer CSS for short transitions and batch scroll or pointer work with a single animation frame.
- Vite resolves optional portfolio assets in `public/images/` and `public/resume/`. Use approved public assets and preserve the Hero and Contact fallbacks when the files are absent. See README.md for filenames and local setup.
- Store approved public contact details in `src/data/identity.ts`. Keep the contact workflow static and clearly distinguish preparing a draft from delivering it. Preserve the LinkedIn fallback when the address is unset.
- Keep SEO metadata and JSON-LD in the static HTML through `build/portfolioSeo.ts`. Use `PORTFOLIO_SITE_URL` for canonical and absolute share URLs and the sitemap. Keep unconfigured builds unindexed and the branded sharing image locally bundled.
- Treat resume presence and permission to distribute it as separate facts. Require approval for the exact file via `PORTFOLIO_PUBLIC_RESUME_SHA256`, block direct dev access, and omit private PDFs from the production output. Publish only `dist/`.
- Keep Ask Sumantra AI local, lazy-loaded, and backed by curated sources. Attribute resume-only information, keep private details out of its data, and send time-sensitive statistics questions to Developer Activity. Run `npm test` after changing assistant or resume logic.
- Keep the Hero data-transformation SVG decorative. Preserve its pause control and reduced-motion behavior when changing animations.
- Keep About and Education content grounded in centralized profile data. Display only confirmed dates and mark expected milestones explicitly. Keep decorative cards out of the keyboard tab order and limit cursor effects to fine pointers.
- Describe EPAM CoE as an educational and industry mentorship program. In Experience, keep personal contributions, team deliverables and planned capabilities distinct. Retain the FreightIQ data caveat and update sprint status only when confirmed. Keep sprint details operable with the keyboard and honor reduced-motion preferences.
- Keep Featured Projects limited to FreightIQ, RenewalIQ and StudyMate AI. Verify implementation details against source, distinguish implemented and planned stages, and keep case study dialogs keyboard operable with Escape and focus return.
- Keep skill contexts in `src/data/skills.ts`. Link only documented project uses, keep learning topics distinct, and use descriptive text instead of proficiency scores. Render technology icons locally and pair them with visible names.
- For Developer Activity, validate public responses before displaying metrics. Keep requests credential-free, respect provider backoff, label cached timestamps, and link to official profiles during outages. Recent events and solved counts describe their source data only.
- Keep native anchor scrolling, modal focus and keyboard behavior when updating interactions. Share scroll measurements for page progress and navigation. Pause the Hero artwork outside the viewport.

## Design and coding

- Follow the approved Uncertainty in Motion — Cinematic Editorial system. Use charcoal #1B1720, ivory #F3E8DE, coral #EF9D8E, and plum #28202B through the theme tokens in `src/index.css`. Use locally bundled Archivo Black for display text and the system sans stack for reading.
- Use editorial section transitions, restrained SVG artwork and flat separators. Emphasize FreightIQ with its full-width figure, preserve distinct secondary chapters, and clearly label project illustrations. Keep Skills disclosures compact and the assistant launcher in the header.
- Use responsive layouts, semantic HTML, clear keyboard focus, descriptive links and accessible state. Exclude decorative graphics from the accessibility tree and respect the user's reduced-motion setting in CSS and JavaScript. Keep pointer-only effects limited to fine pointers.
- Keep TypeScript strict and use named component exports, type-only imports and descriptive names. Match the existing single-quote, no-semicolon style. Use Oxlint for linting.
- Run `npm run lint` and `npm run build` after changes. Check deep links, keyboard navigation and mobile layout when changing navigation.

## Publication and maintenance

- Public portfolio: https://portfolio-zeta-fawn-32.vercel.app/
- Public repository: https://github.com/Sumant915/Portfolio
- Vercel production branch: `main`
- Keep Vercel preview deployments and unconfigured builds noindexed. Set `PORTFOLIO_SITE_URL` only to an exact verified public HTTPS URL.
- GitHub pushes to `main` trigger the existing Vercel production deployment.
- Run `npm ci`, `npm run lint`, `npm test`, and `npm run build` before approval and publication.
- Never stage `node_modules/`, `dist/`, `.env*` files, private resume PDFs, credentials, or temporary screenshots.
- The private resume remains outside Git and `dist/`; preserve the exact-fingerprint approval gate in `build/portfolioAssets.ts`.
