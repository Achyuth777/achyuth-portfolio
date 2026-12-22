> Latest update: real landing-page screenshot previews replace 3D project displays. Capabilities is now a clean responsive technology grid, with larger body text and controls. Screenshots are provided by Achyuth and stored in `public/previews`. The production bundle no longer includes Three.js. Earlier design notes below document previous iterations.

# Achyuth PV / Cyber Ronin 2.0

Live portfolio: [https://achyuth.tech](https://achyuth.tech)  
Résumé: [https://achyuth.tech/resume](https://achyuth.tech/resume) (ATS-friendly PDF: [https://achyuth.tech/resume/achyuth-pv-resume-ats.pdf](https://achyuth.tech/resume/achyuth-pv-resume-ats.pdf))

A complete React + TypeScript portfolio with eleven prerendered pages, the original orange Cyber Ronin hero and project screenshot previews, project case studies and interactive explanatory models. Personal identity: **Achyuth PV · B.Tech IT · SRMIST Ramapuram · IT-A**.

## Run and build

Requires Node 22.13+ (Node 24 used for validation).

```sh
npm ci
npm run dev
```

Production verification:

```sh
npm test
npm run build
python3 scripts/verify-output.py
npm run preview
```

`npm run build` typechecks, creates the Vite client bundle, then prerenders every route into `dist`. No environment variables, API credentials or backend are required. Serve **dist**, not the source index.html. Do not open the source file directly from disk.

## Routes

| Route | Experience |
|---|---|
| `/` | Original Ronin image pair, cursor spotlight, project installation and original section anchors |
| `/about` | Personal story, identity card and interest explorer |
| `/projects` | Interactive project installation plus the retained filterable project index |
| `/projects/callcoach` | Interview practice case study and quote check |
| `/projects/potluck-pledge` | AWS hackathon case study and last-spot claim model |
| `/projects/treasuryflow` | Payment workflow case study and approval walkthrough |
| `/projects/supplylens` | Supply-chain case study and inventory runway model |
| `/projects/argus-ai` | Risk case study and stress/repayment model |
| `/skills` | Interactive capability constellation linked to real projects |
| `/experience` | Expandable milestones and original writing links |
| `/contact` | Copy email, signal interaction and email-draft composer |

Original home anchors `#home`, `#projects`, `#about`, `#skills`, `#journey`, `#contact` and `#main` are retained. The old project dialogs are now full, directly linkable case studies. Unknown URLs receive the built `404.html` on a compatible static host.

## Deployment

`main` deploys to production on Vercel through the GitHub integration. Other branches and pull requests get Vercel preview deployments.

`vercel.json` declares Vite, `npm ci`, `npm run build`, and `dist`. The root directory is the repository root. No environment variables are required.

## Adding a project

Add an entry to `projects` in `src/data.ts` and a 1600 × 900 screenshot named after its slug in `public/previews`. The project page, filters, counts and links follow from that. A new interactive model goes in `src/labs.ts` and `src/components/Labs.tsx`, and the slug goes in `scripts/verify-output.py`.

## Résumés

- `public/resume/achyuth-pv-resume.pdf` is the designed version. Its source is `scripts/resume/resume.html`: edit it, open it in Chrome, then print to PDF on A4 with no margins and background graphics on.
- `public/resume/achyuth-pv-resume-ats.pdf` is the plain version for applicant tracking systems. It is exported from a Word file that is not in this repository.

Keep the facts in both files and on the site the same.

## Architecture

- `src/App.tsx`: shared shell, native command dialog, client navigation, focus and native View Transitions enhancement.
- `src/pages/`: seven page components; one data-driven case-study template serves every project route.
- `src/data.ts`: verified identity/project data and route definitions.
- `src/components/UI.tsx`: shared headings, buttons, original SVG project portraits and project cards.
- `src/components/Scene.tsx`: static SVG fallback and viewport-triggered import.
- `src/components/three-scene.ts`: original 3D gates/networks; capped DPR, on-demand rendering, visibility and reduced-motion handling, disposal.
- `src/components/Labs.tsx` + `src/labs.ts`: interactive quote, claim, inventory, approval and stress models, with pure tested calculations. Loaded only on case-study pages.
- `src/vendor/`: selected official React Bits Magnet and SpotlightCard sources and license. See [component research](docs/COMPONENT-RESEARCH.md).
- `scripts/prerender.mjs`: server-rendered static output, distinct route titles and 404.
- `scripts/verify-output.py`: static route, link, markup and bundle-budget checks.

## Design and research

Read the [25-portfolio comparison](docs/RESEARCH.md), [audit and design decisions](docs/AUDIT.md), [component research](docs/COMPONENT-RESEARCH.md), and [verification report](docs/VERIFICATION.md).

Signature systems connect the site: Ronin reality-shift hero, mission index navigation, expanding project inspector with 1×–2× camera zoom, project labs, capability constellation, and closing signal composer. Decorative art is original code, not fabricated product screenshots. Orbitron-Medium and Inter load from the original external font providers, with system fallbacks. The technical demonstrations are explicitly simplified educational models, not live integrations.

## Important behavior and limitations

- Contact opens a `mailto:` draft. It does not send or store messages. Clipboard errors expose an email fallback.
- CallCoach scores are practice feedback, and its free server can take a minute to wake. Potluck Pledge has no account login: anyone with the private host link can edit that list.
- SupplyLens starts from synthetic data and its hosted workspace requires sign-in. TreasuryFlow demos do not move money. Argus AI uses demo positions and simulated protection.
- No internships, dates, testimonials, metrics or proficiency percentages were invented. Existing self-reported achievements are retained with their provenance.
- Content and normal links remain readable without JavaScript. Interactive controls require JavaScript; a no-script navigation is provided.
- Desktop and small-frame browser checks cover navigation, fallback rendering and key project controls. Real-device GPU rendering, screen-reader behavior, Core Web Vitals and Lighthouse still require review. No accessibility certification or performance score is claimed.

## Ronin restoration and project installations

The original orange/cream image pair, Orbitron headings, Inter supporting text and cursor spotlight replace the superseded Atelier film composition. A keyboard/touch-friendly “Shift reality” button reveals the complete alternate scene. All routes, project records, links and interactive case-study models remain.

`RoninHero.tsx` owns the restored hero; `ProjectOverview.tsx` provides the shared home/projects installation with project selection, unseal slider, close-up camera and direct case-study/demo links. `ronin.css` replaces the old cinematic stylesheet. The Vimeo reference ([Bruma Parfum](https://vimeo.com/1016048320)) informed warm lighting, textured surroundings and close-up product framing. Its footage, perfume bottle and proprietary assets are not embedded or copied.

Three.js renders original metal/amber network, ledger and optical-risk cores surrounded by displaced, faceted shells. Unsealing separates the surrounding pieces; camera zoom and pointer response provide inspection. The native-dialog inspector uses the same installation. WebGL is lazy, capped at 1–1.5 DPR, renders on demand, pauses when hidden and disposes resources. Lightweight project cards no longer create a renderer on every hover. An illustrated, zoomable fallback remains when WebGL is unavailable.
