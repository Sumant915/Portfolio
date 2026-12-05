# Sumantra Singh | AI/ML Engineering Portfolio

Personal portfolio for Sumantra Singh, an aspiring AI/ML engineer and B.Tech CSE (Artificial Intelligence and Machine Learning) student at LNCT Bhopal.

## Public deployment

- Live portfolio: https://portfolio-zeta-fawn-32.vercel.app/
- GitHub repository: https://github.com/Sumant915/Portfolio
- Production platform: Vercel Hobby
- Production branch: `main`

The Vercel project is connected to the GitHub repository. Approved pushes to `main` trigger an automatic production deployment.

## Local development

Use Node.js 24 and npm. From the project root, run:

```powershell
npm ci
npm run dev
```

Open the Local URL printed by Vite, usually `http://localhost:5173`.

```powershell
npm run lint      # Oxlint
npm test          # Local assistant retrieval and resume approval checks
npm run build     # TypeScript checks and Vite production build into dist/
npm run preview   # Serve the production build locally
```

## Production deployment

Vercel is configured with the Vite framework preset, repository root, `npm ci` installation, `npm run build` build, and `dist/` output.

Set `PORTFOLIO_SITE_URL` to the exact verified public HTTPS origin before a public SEO-enabled deployment:

```powershell
vercel env add PORTFOLIO_SITE_URL production
vercel --prod --yes --name portfolio
```

The live build uses `PORTFOLIO_SITE_URL=https://portfolio-zeta-fawn-32.vercel.app/`. Builds without a valid public URL remain `noindex, follow` and omit the canonical URL and sitemap.

## Architecture

- `src/data/` holds profile and social details, navigation, technical interests, projects, and the EPAM CoE experience.
- `src/components/layout/` provides the header, footer, section and container. `src/components/ui/` provides reusable UI primitives and decorative graphics.
- `src/sections/` holds the interactive Home Hero, About and Education, EPAM CoE Experience, Featured Projects, Technical Skills, Developer Activity, and Contact. Section-specific styles live alongside their components.
- `src/data/identity.ts` shares public profile details across the site and build. `build/portfolioSeo.ts` writes crawl and sharing metadata into the static build.
- `src/hooks/useActiveSection.ts` shares one scroll frame for active navigation, reading progress and Back to Top while preserving native anchor URLs. `src/index.css` defines the Tailwind v4 theme, global styles and responsive treatments.

## Interaction and performance

- **Uncertainty in Motion — Cinematic Editorial** uses charcoal `#1B1720`, ivory `#F3E8DE`, coral `#EF9D8E`, and plum `#28202B`. Archivo Black is bundled as a Latin WOFF2 with its SIL Open Font License in `public/fonts/`. Body text uses the system sans stack.
- `src/editorial.css` aligns the existing components to the approved visual system. Featured Projects uses sequential editorial chapters, with a full-width FreightIQ technical figure and alternating secondary chapters.
- The decorative Hero SVG only moves when visible and motion is enabled. Its Pause and Play controls are retained. The mobile menu, navigation indicator, and dialog transitions use CSS. Respect reduced motion for any new effects.
- Skills groups are expandable. Selecting a category opens that group with its project evidence. The assistant opens from the header and initially shows three suggested questions with more available on request.
- Phase 8 production JavaScript went from 501.9 kB across five files to 352.6 kB in one file. Node gzip measurements went from 166.4 kB to 113.0 kB. CSS grew from 52.9 kB to 59.4 kB. These are build sizes rather than field performance metrics.

## Developer Activity data

- GitHub uses its [public REST user endpoint](https://docs.github.com/en/rest/users/users#get-a-user) and [public events endpoint](https://docs.github.com/en/rest/activity/events#list-public-events-for-a-user). Recent events are time-limited. The full contribution graph is linked on GitHub.
- LeetCode solved counts come from the community-maintained [Alfa LeetCode API](https://github.com/alfaarghya/alfa-leetcode-api). LeetCode's direct endpoint did not allow browser cross-origin access. The official profile remains available alongside the community feed. Ranking and submission heatmaps are omitted.
- Requests start as the section approaches the viewport. Browser-local cache freshness is 15 minutes for GitHub and 30 minutes for LeetCode. The dashboard checks freshness when the tab regains focus and supports manual refresh with a one-minute cooldown and provider rate-limit backoff. A cached response up to 24 hours old is labeled and retained when refresh fails.
- All requests are credential-free. There is no server requirement or background polling.

## Technology icons

The Skills dashboard bundles brand symbols from [Simple Icons](https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md) and uses Lucide for tools and methods without a bundled brand icon. Both render locally as inline SVG.

## Contact and optional assets

- The Contact form prepares a draft for the visitor's email app. They review and send it there. The form can also copy the draft or display it for manual copying. It needs no service account or API keys.
- The confirmed recruiter address lives in `src/data/identity.ts`. Set `PORTFOLIO_CONTACT_EMAIL` in your build environment or `.env.local` to override it. Set the variable to an empty value to use the LinkedIn fallback.
- Add an approved portrait as `public/images/profile.webp`. PNG, JPG, JPEG and AVIF also work.
- The original resume in `public/resume/Sumantra_Singh_Resume.pdf` is private by owner choice. Vite blocks direct requests in development and excludes the PDF from production builds. Publish `dist/` only. The local resume path is Git-ignored.
- If a specific version is explicitly approved for sharing, set `PORTFOLIO_PUBLIC_RESUME_SHA256` to that exact file's SHA-256 hash in `.env.local` or the build environment. The site checks the filename, PDF signature, and hash. Rebuild and restart the dev server after changing the file or approval. A different file needs a new review and fingerprint.
- A portrait folder with one supported file can use another filename. Restart the dev server or rebuild after changing the portrait.
- The hero artwork has a Pause control and stays static when reduced motion is enabled.

## Search and sharing configuration

- Before publishing, set `PORTFOLIO_SITE_URL` to the site's final public HTTPS URL and run `npm run build`. Include the deployment subpath if applicable. The build sets Vite's asset base and emits the canonical URL, absolute sharing image URL, indexable robots metadata, and the single-page sitemap.
- A build without a site URL uses `noindex, follow` and omits the canonical URL and sitemap. The social preview JPG, favicon, and JSON-LD are included in either case.
- For subpath hosting, crawlers read `robots.txt` from the origin root. The generated sitemap can be submitted directly to the search engine using its full deployment URL.

## Ask Sumantra AI

- The assistant loads on first open. It normalizes questions, ranks curated topics, and formats responses with source links and follow-up prompts. It runs entirely in the browser, and conversation history clears on reload. Change `src/data/assistantKnowledge.ts` when supported topics change.
- Additional resume facts live in `src/data/resume.ts` and carry resume attribution. The assistant links to the Developer Activity dashboard for live or cached statistics.
- The one-page resume lists Bank Loan Risk Analysis and Rossmann retail forecasting as projects. The portfolio currently features FreightIQ, RenewalIQ, and StudyMate AI. For a future approved resume update, consider including the current featured work and EPAM CoE mentorship and removing the static LeetCode count. The current PDF remains private and unedited.

## Development roadmap

1. **Phase 1 · Complete** — Establish the design tokens, layout, responsive navigation, accessible interactions and section previews.
2. **Phase 2 · Complete** — Build the interactive Hero with a neural scene, verified profile highlights, social links and optional local portrait and resume.
3. **Phase 3 · Complete** — Build the About and Education section with a responsive bento grid, career interests, engineering principles and verified academic milestones.
4. **Phase 4 · Complete** — Document EPAM CoE participation, FreightIQ contributions, engineering competencies, and the interactive sprint timeline.
5. **Phase 5 · Complete** — Showcase FreightIQ, RenewalIQ, and StudyMate AI with category filters, architecture diagrams, and source-checked case studies.
6. **Phase 6 · Complete** — Add the Technical Skills dashboard with category filters, project evidence links, and the engineering workflow.
7. **Phase 7 · Complete** — Add the Developer Activity dashboard with public GitHub metrics, recent events, and a labeled LeetCode difficulty breakdown.
8. **Phase 8 · Complete** — Refine navigation and scrolling, add motion-aware interactions, improve the project and activity interfaces, and reduce the production JavaScript bundle.
9. **Phase 9 · Implemented locally** — Add Contact, email drafting, optional resume actions, footer, site metadata, sharing art, and crawl configuration. An approved resume PDF and final production URL are pending.
10. **Phase 10 · Implemented locally** — Add the local portfolio guide and gate resume access by file-specific sharing approval. The supplied PDF remains private. Check additional browsers before a separately authorized launch.
11. **Phase 10.5 · Implemented locally** — Apply the approved Cinematic Editorial direction across the existing portfolio. Publish only after final review and configuration of the public HTTPS URL.
