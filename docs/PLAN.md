# Architecture and Build Plan

**PRD:** Wilson Li Product Management Portfolio v1  
**Plan date:** 2026-12-06  
**Status:** Proposed for founder approval

## Goals and constraints

- Deliver a public, editorial-quality portfolio and three dedicated case-study pages.
- Preserve the existing working portfolio content and vanilla implementation unless the approved design replaces it.
- Meet responsive, keyboard, contrast, reduced-motion, SEO, and fast-load requirements.
- Do not invent career facts or publish unapproved, confidential, or unresolved content.
- Keep infrastructure static and low-maintenance: no CMS, backend, database, account system, lead capture, or analytics.
- Confirmed repository implementation: `index.html`, `styles.css`, `script.js`, and `images/`; no package manifest or build pipeline is present. README instructions use Live Server or a browser.

## Proposed stack

| Area | Choice | Reason |
| --- | --- | --- |
| Frontend | Vanilla HTML, CSS, and a small amount of JavaScript | Matches the confirmed existing stack, needs no dependency installation or build step, and is sufficient for four public pages and subtle interactions. |
| Page model | Real static HTML pages; no SPA routing | Gives crawlers and link-sharing clear URLs and keeps the portfolio independent of JavaScript for core content. |
| Reusable structure | Shared CSS primitives and repeated, semantic HTML patterns | Avoids framework overhead while keeping navigation, cards, metrics, case-study narrative, and CTAs consistent. |
| Content source | HTML plus reviewed asset files, with a founder approval record | The resume and founder brief are the only public-fact sources. This is visible and reviewable without a CMS. |
| Assets | Static files under `images/` and `assets/` | Optimized JPG/PNG/WebP plus one approved PDF as appropriate; no image service or transformation pipeline. |
| Backend / API | None | The PRD has no dynamic or personalized behavior. |
| Database / storage | None | Public content and assets are deployed with the site. |
| Hosting | To be selected at deploy time; recommend the lowest-cost static host with HTTPS and atomic deploy/rollback | GitHub Pages is preferred if the repository has a GitHub Pages-supported remote; otherwise a comparable static host. No service is created during planning. |
| External fonts | Prefer system fonts or self-hosting | Avoids a runtime third-party font dependency and privacy/network cost. |

## System boundaries

**In scope**

- One homepage and three dedicated case-study documents.
- Existing portfolio content only where source-accurate and not conflicting with the PRD.
- Shared navigation, footer/contact, SEO metadata, accessibility behavior, and public asset delivery.
- Git-based content review, static hosting, HTTPS, and rollback to a previous commit.

**Out of scope**

- CMS, authentication, backend, database, server-side rendering, forms, newsletter, payments, lead capture, and visitor analytics.
- React, Next.js, TypeScript, Tailwind, or other application/build frameworks, unless a future requirement creates sufficient value.
- AmEx confidential architecture, customer information, or realized AmEx outcomes.
- Additional projects, active job-seeking language, the resume phone number, and stock/fabricated evidence.

**Request/data flow**

1. A user requests a static URL from the host/CDN.
2. The host serves the matching HTML, shared CSS/JS, and optimized assets over HTTPS.
3. All content rendering occurs locally in the browser or before deployment in source files; no application data request or server action occurs.
4. External LinkedIn navigation and `mailto:` links leave the site. There is no tracking form or embedded external service.

## URL and page architecture

| URL | Purpose | SEO title pattern |
| --- | --- | --- |
| `/` | Homepage; positioning, impact, work, about, experience, principles, interests, and contact | `Wilson Li | Growth & Personalization Product Manager` |
| `/work/subscription-experience-redesign/` | HP $10.8M subscription experience case study | `Subscription Experience Redesign | Wilson Li` |
| `/work/ai-product-intelligence-assistant/` | HP SSOT Copilot case study | `AI Product Intelligence Assistant | Wilson Li` |
| `/work/amex-personalized-digital-experiences/` | Ongoing AmEx personalization scope | `Personalized Digital Experiences at Scale | Wilson Li` |
| `/assets/Wilson-Li-Resume.pdf` | Approved downloadable public resume | Public PDF only; name depends on founder approval |
| `/404.html` | Optional static not-found page | `Page Not Found | Wilson Li` |

- `/work/.../` directory URLs require a static host that supports directory index files; equivalent `.html` URLs are not necessary for v1.
- Homepage section navigation uses real anchors such as `/#work`, `/#about`, `/#experience`, and `/#contact`. The existing `#hp-project` hash case-study route must be replaced by a real page.
- All case-study cards, header links, CTAs, back-to-work links, and footer links must resolve with status 200.
- Recommended static files: `robots.txt` and `sitemap.xml` for deployed canonical URLs. Use one canonical URL per page and one H1 per page.

## Content and data model

This static site has no runtime database. The equivalent content entities are:

| Entity | Important fields | Relationships / notes |
| --- | --- | --- |
| Profile | Name, approved headline, supporting positioning, location, status wording, intro | Singleton for the homepage and metadata. |
| CareerRole | Employer, title, start/end dates, current flag | Timeline entries; source-limited to founder brief/resume. |
| Education | School, degree/program, status/dates | Show only supplied facts; no inferred graduation date. |
| ImpactMetric | Label, value, unit, attribution, metric type (realized/projection), source | HP metrics attributed to HP; AmEx projections explicitly conditional. |
| Project | Slug, title, employer, summary, status, evidence state | Parent of all story sections and public-ready artifacts. |
| StorySection | Section name, narrative, evidence status | Required structure: Context, Problem, Discovery, Strategy, Product Execution, Technical Collaboration, Experimentation, Results, Reflection. |
| Principle | Ordered title and body | Exactly four approved product principles. |
| Interest | Name and source-supported detail | Cooking, travel/cultures, mentorship, and Braven. |
| Asset | Type, path, alt text, approved state, source | PDF or image; public assets require an approval flag and accessibility metadata. |
| Link | Label, href, purpose, external/open behavior | LinkedIn and email are source-required; resume link depends on an approved asset. |

**Content-boundary rule:** only the founder brief or supplied resume may become public fact. Founder approval is an explicit release gate. Material without evidence remains `[FOLLOW-UP: ...]` in author working content and must not appear in public HTML. Unsupported facts are omitted or supplied before release; they are never inferred. The AmEx $60M figure is omitted unless founder-approved copy clearly labels it projected and conditional on a one-percentage-point activation lift.

## Reusable UI and design primitives

- **Page shell:** skip link, header/navigation, main, and footer.
- **Navigation:** desktop/mobile responsive menu, real links, visible focus, narrow-screen wrapping or menu behavior, and no hidden content dependency.
- **Hero:** name, role, positioning, status, location, and primary/secondary CTA.
- **Metric:** value, label, attribution, and optional baseline/result/relative distinction.
- **Project card:** title, employer, summary, evidence-safe outcome, affordance, and real dedicated-page link.
- **Timeline:** role, employer, dates, and current flag.
- **Case-study header:** title, employer, status, summary, and back-to-work action.
- **Narrative section:** consistent heading hierarchy and repeatable section spacing.
- **About/principles/interests:** reusable editorial blocks rather than new frameworks or custom component libraries.
- **Contact:** approved email and LinkedIn controls; no phone or social additions.
- **Motion:** short nonessential transitions only, with `prefers-reduced-motion` handling.
- **Typography/color:** warm-white/white backgrounds, charcoal text, subtle neutral borders, one restrained accent, editorial hierarchy, and responsive spacing.

## API contracts

None. There are no application APIs, forms, server actions, databases, or dynamic routes. The only contracts are static URL resolution and external navigation:

| Operation | Method / route | Input | Output | Authorization |
| --- | --- | --- | --- | --- |
| Load homepage | `GET /` | None | `200` with public HTML/CSS/JS/assets | None |
| Load case study | `GET /work/{slug}/` | Valid approved slug | `200` case-study HTML | None |
| Load approved resume | `GET /assets/Wilson-Li-Resume.pdf` | None | Existing PDF with correct media type | Public |
| Send email | `mailto:Liwilson980@gmail.com` | Email client data | External email composer | None |
| Open LinkedIn | `https://www.linkedin.com/in/wilson3/` | None | External profile | None |

The static host returns `404.html` or host-standard not found behavior for unknown routes.

## Security, privacy, and operations

- **Authentication/authorization:** not applicable; public content only.
- **Data:** no visitor database or lead data; no contact form or account system.
- **Tracking:** none in v1. Any future analytics requires separate founder approval and a privacy decision.
- **Secrets:** none required; do not commit credentials or deployment tokens. Deployment credentials stay in the selected host.
- **External links:** use `rel="noopener"` for new-tab external links; email/LinkedIn links are public and approved.
- **Resume:** do not publish until a founder-approved PDF exists at a documented path. Never display the resume phone number.
- **Confidentiality:** keep AmEx scope ongoing and limited to resume-supported information; omit unsupported customer or architecture detail.
- **Dependency risk:** no package dependencies or runtime framework. Limit third-party scripts and use the system font stack.
- **Security headers:** recommend HTTPS, secure host defaults, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and a CSP if it can be implemented without breaking the static assets. Exact headers depend on the host.
- **Backup/recovery:** Git is the source of truth; retain commits, approved assets, and an exact deployed commit.
- **Monitoring:** host availability and deploy status only; no visitor analytics. Browser/manual checks serve as the v1 quality baseline.
- **Content validation:** verify every metric against the resume/brief, every link, every public PDF asset, and public absence of phone numbers and placeholders.

## Estimated monthly costs

Amounts are in USD, rounded, and based on normal founder-traffic for a static portfolio. Kickoff creates no paid resources or deployment.

| Service | Expected usage assumption | Estimated monthly cost | Notes |
| --- | --- | --- | --- |
| Static hosting/CDN | One public site, small asset volume, low/moderate traffic | $0 | Free tier on a suitable static host; subject to host limits. |
| Domain/DNS | Existing founder-owned domain or no custom domain | $0–$2/month equivalent | A typical $12–$24/year domain is about $1–$2/month. DNS may be included by the host. |
| Image/PDF storage | Under 100 MB and low traffic | $0 | Included in normal static-host storage. |
| Analytics/tracking | None approved | $0 | Paid privacy-respecting analytics are not included. |
| Build/developer tooling | Existing vanilla toolchain; no CI service required | $0 | Live Server or browser local preview. |
| **Estimated total** |  | **$0/month; $1–$2/month if amortizing a domain** | Low confidence on a custom domain price because registrar and renewal are unknown. |

**Main cost drivers:** custom-domain renewal, increased usage beyond a host free tier, paid CI/preview services, or a future analytics/CMS decision. None is expected for v1. There is no paid service, spend, or external resource creation in this plan.

## Build slices (highest risk first)

| Order | Slice | User outcome | PRD criteria | Dependencies | Goal and validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Public-content and approval gate | No unsupported or confidential content can accidentally ship | Unsupported facts / public copy approval | Founder brief, supplied resume, explicit decisions on missing case-study facts | Build a source and approval checklist: map every claim to source; mark unresolved facts `[FOLLOW-UP: ...]` in author work only; approve exact public copy and assets. Validate a public review build has no placeholder text, unapproved metrics, or resume phone number. Release blocker: absent approval or approved PDF. |
| 2 | Static route and SEO shell | Every planned page has a real, shareable destination | Navigation/CTA links resolve; title/description; responsive setup | Slice 1 source map; approved page slugs | Create `/`, three `/work/.../` pages, and `/assets/` only as approved assets exist. Implement shared semantic shell and metadata. Validate all routes resolve in Live Server/browser and each page has a unique title/description, H1, and canonical target. |
| 3 | Resume asset/link dependency | Visitor can download/open the correct founder-approved resume | Resume control; no dead link or silent substitute | Founder-approved PDF; final public filename | Add only the approved PDF, test open/download and MIME behavior, and remove public phone text. If the asset is absent, keep release blocked rather than ship a dead or alternate link. |
| 4 | HP subscription case study | Visitors see a consistent, evidence-safe $10.8M story | Dedicated page; +$10.8M, 44%, 13→10%, 20% relative and 5→6% conversion | Slice 1 facts; route shell | Present discovery, strategy, execution, collaboration, experimentation, results, and reflection only from approved source. Validate relative lift versus percentage-point language and HP attribution. |
| 5 | HP AI and AmEx case studies | Visitors understand both the proven HP AI adoption and ongoing AmEx scope | AI 40+ tests/100%/>90%; AmEx ongoing; projection caveats | Slice 1 facts; route shell | HP uses only resume-supported claims. AmEx shows ongoing scope and omits or clearly qualifies the $60M projection. Validate no launch result, confidential architecture, customer detail, or unsupported implementation is published. |
| 6 | Homepage and information architecture | Visitor can identify Wilson and reach work/about/experience/contact quickly | First-screen positioning; all homepage navigation; impact metrics | Final source-approved copy and project slugs | Implement hero, impact, cards, about, timeline, education, principles, interests, and contact. Validate desktop/mobile first screen, correct order, and real destination links. |
| 7 | Visual/accessibility/responsive hardening | Portfolio is readable and usable across devices and input modes | Narrow viewport; contrast; focus; reduced motion; alt text | Completed HTML pages and approved assets | Verify no horizontal scroll/clipping, visible focus, keyboard menu/card access, decorative/image alt handling, reduced-motion behavior, and readable contrast. |
| 8 | Asset/SEO/quality release checks | Public pages start cleanly and contain only approved release content | Optimized assets; no broken/dummy links/placeholders | All prior slices | Optimize assets, run link/title/metadata/link checks, compare public copy to approval record, and test in Live Server/browser. |
| 9 | Static deploy and rollback rehearsal | A specific commit can be previewed and released or reversed | Quality/delivery; no production spend in kickoff | Approved static-host choice, domain decision if applicable | Perform a static preview if the chosen host offers a free preview, then document production deploy and rollback steps. Deploy only after founder approval; no production service creation or spend during kickoff. |

**Highest-risk unresolved decisions**

- Approved public resume PDF and public filename.
- Which HP/AmEx case-study facts can be supplied and approved; no unsupported facts may ship.
- Whether the AmEx $60M projection appears. Recommended default: omit unless approval allows precise projected/conditional wording.
- Exact availability wording and accent color are nonblocking design choices.

## Deployment outline

- **Source control:** deploy a commit containing only approved HTML/CSS/JS/assets; keep PDFs and visual assets in the repository or host static file storage.
- **Local validation:** use Live Server or open `index.html` directly, then test dedicated pages and no-JS critical content in a browser.
- **Staging/preview:** use a static-host preview/development URL when available at no paid tier. Preview routes must enforce the same public-content gate as production.
- **Production:** publish the reviewed commit to a static host with HTTPS and canonical URLs. Preserve `/` and `/work/{slug}/` behavior. No server process or database setup.
- **Rollback:** revert the public commit and redeploy it, or use the host's prior-deployment rollback. Verify resume and routes after rollback.
- **Post-release smoke test:** homepage, three case studies, approved PDF download/open, LinkedIn, email, mobile navigation, title/description, and no public placeholder text or phone number.

## Open founder decisions

| Decision needed | Options | Recommended default | Blocking? |
| --- | --- | --- | --- |
| Approved public resume PDF | Provide/approve a PDF for a documented path | Use an approved PDF named for the portfolio; remove phone number if present | **Yes** |
| Public AmEx $60M line | Omit; include with explicit projected/conditional wording | Omit | No, if omitted safely |
| Missing case-study narrative/details | Supply founder evidence; omit unsupported section; withhold affected page until evidence exists | Supply/approve only supported facts; do not publish unsupported `[FOLLOW-UP]` content | **Yes** for a complete, truthful page release |
| Custom domain | Existing domain; host subdomain; defer | Preserve existing/public host URL until a domain is confirmed | No |
| Accent and availability wording | Design selection | Choose in design from the approved visual direction; no active job-seeking implication | No |
