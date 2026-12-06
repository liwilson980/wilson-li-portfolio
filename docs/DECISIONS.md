# Architecture Decision Log

**Last updated:** 2026-12-06

## Decision: Preserve the existing vanilla static stack for v1

- **Status:** Proposed
- **Date:** 2026-12-06
- **Context:** The repository is confirmed as a small static implementation with `index.html`, `styles.css`, `script.js`, and `images/`. README instructions use Live Server or a browser. There is no package manifest or build pipeline. The PRD requires four public pages, responsive behavior, accessibility, SEO, real links, and fast static delivery. It does not require server rendering or dynamic application state.
- **Decision:** Preserve vanilla HTML/CSS/JavaScript. Replace hash-only project routing with separate static HTML pages, keep shared styling in `styles.css`, and use a small amount of JavaScript only for interactions that need it.
- **Alternatives considered:**
  - **React SPA:** better component reuse, but introduces package/build tooling and does not improve the static content use case.
  - **Next.js:** strong routing and SEO tooling, but requires dependencies, build/deploy setup, and unnecessary server/application complexity for v1.
  - **TypeScript:** catches some client-side mistakes, but the existing portfolio has no typed application domain or build pipeline and would add tooling without a demonstrated v1 benefit.
  - **Tailwind:** consistent utilities and component potential, but introduces build/configuration and is disproportionate for a few editorial pages.
  - **Astro or another static site generator:** useful for generated components and content collections, but introduces a toolchain and migration cost for no CMS or dynamic need.
- **Trade-offs and consequences:** HTML is more repetitive and component reuse is less automated than in a framework. That cost is small for four pages and avoids package maintenance, framework upgrades, client bundles, hydration, and build failures. Shared CSS primitives and semantic HTML patterns will provide consistency.
- **Cost / operational impact:** $0 for framework/tooling or hosting build complexity. No package install or build is needed for local preview.
- **Decision owner:** Technical implementation; founder approves public design/copy, not this stack choice.

## Decision: Use real dedicated URLs instead of hash or JavaScript-only routes

- **Status:** Proposed
- **Date:** 2026-12-06
- **Context:** The existing implementation uses a hash route for a project. The PRD requires dedicated, responsive case-study pages, crawler-visible content, descriptive metadata, and navigation/CTAs that resolve.
- **Decision:** Use `/work/subscription-experience-redesign/`, `/work/ai-product-intelligence-assistant/`, and `/work/amex-personalized-digital-experiences/`. Keep homepage section links as normal anchors such as `/#work` and `/#about`.
- **Alternatives considered:**
  - **Hash routes:** lowest migration cost, but weak discoverability, sharing, and independent page metadata.
  - **Single-page JavaScript-generated case studies:** not suitable for crawlability or no-JS resilience and would add routing state.
  - **Separate `.html` files at shallow paths:** viable, but directory URLs are cleaner and allow consistent future content placement.
- **Trade-offs and consequences:** The existing hash project route is intentionally replaced. Three static HTML files add source duplication, mitigated by shared CSS and repeated semantic patterns rather than a new framework.
- **Cost / operational impact:** No additional cost. Static hosts can serve directory index pages.
- **Decision owner:** Technical implementation.

## Decision: No backend, CMS, database, forms, or visitor analytics for v1

- **Status:** Proposed
- **Date:** 2026-12-06
- **Context:** The PRD explicitly excludes dynamic account, lead, CMS, newsletter, payment, and tracking requirements.
- **Decision:** Treat source HTML and static assets as the content store. Use Git approval history for versioning and static-host rollback; do not add a CMS or database.
- **Alternatives considered:**
  - **Headless CMS:** better editorial workflows, but adds provider cost/operations and is disproportionate for founder-maintained static copy.
  - **Static JSON/data-driven generation:** possible, but without a build pipeline it would add client code or custom tooling with little v1 benefit.
  - **Analytics:** not approved for v1 and explicitly requires a separate privacy decision.
- **Trade-offs and consequences:** Copy changes require source editing and redeployment, which is acceptable for a small portfolio and is more transparent than a CMS. Any future recurring content pipeline should trigger a new decision.
- **Cost / operational impact:** $0 monthly for backend/CMS/database/analytics.
- **Decision owner:** Technical implementation and founder privacy approval.

## Decision: The founder brief and supplied resume are the public fact source; approvals are a release gate

- **Status:** Proposed
- **Date:** 2026-12-06
- **Context:** The PRD makes the founder brief and `Wilson Li Resume.pdf` the source of truth and forbids fabricated facts or public unresolved placeholders. Some project details and assets may still be missing.
- **Decision:** Every public career fact and metric must be mapped to one of those sources and receive founder approval. Working author text may contain `[FOLLOW-UP: ...]`, but no such marker or unsupported assertion may appear in public HTML. Unsupported details are omitted or supplied before release.
- **Alternatives considered:**
  - **Publish placeholders:** rejected because the acceptance criteria forbid unresolved public placeholders.
  - **Infer or synthesize case-study details:** rejected because it could misrepresent evidence and confidentiality.
  - **Use existing site text as a source:** rejected where it conflicts with the PRD or lacks supporting evidence.
- **Trade-offs and consequences:** It may narrow or delay individual case-study sections, but protects credibility and avoids invented narrative. The affected content or page is release-blocked if it cannot become truthful and complete enough for v1.
- **Cost / operational impact:** Founder review is the main cost. No paid research or content service is assumed.
- **Decision owner:** Founder approval; technical implementation performs source validation.

## Decision: Resume PDF and public resume link are release blockers

- **Status:** Proposed
- **Date:** 2026-12-06
- **Context:** The resume is a source for facts but is not automatically a public download, and the PRD explicitly forbids a dead link or silent substitute.
- **Decision:** Ship no resume control unless there is an existing founder-approved PDF. Place it at a documented `/assets/` path, test open/download behavior, and ensure the unrequested resume phone number is not published.
- **Alternatives considered:**
  - **Linking to an unapproved or non-portfolio resume:** rejected.
  - **Silently using a document copy or generated page:** rejected.
  - **Hiding the resume control until asset approval:** accepted and is safer than publishing an invalid link.
- **Trade-offs and consequences:** The resume CTA can be absent or disabled in an author preview, but must not ship as a placeholder or broken control.
- **Cost / operational impact:** $0 for asset storage.
- **Decision owner:** Founder.

## Decision: Omit the $60M AmEx projection by default

- **Status:** Proposed
- **Date:** 2026-12-06
- **Context:** The resume states `$60M in projected incremental spend per 1-percentage-point activation lift`, but the PRD requires ongoing framing and forbids describing this as realized impact.
- **Decision:** Default to omitting the amount in v1. Include it only if the founder approves exact copy that calls it projected and conditional on a one-percentage-point activation lift.
- **Alternatives considered:**
  - **Show the exact figure without caveat:** rejected.
  - **Describe it as current AmEx impact:** rejected.
  - **Summarize as a modeled opportunity:** accepted only with explicit projection/conditional wording.
- **Trade-offs and consequences:** The AmEx page is safer and still truthful, while omitting a potentially differentiating quantified scope.
- **Cost / operational impact:** No cost or separate service.
- **Decision owner:** Founder.

## Decision: Use static hosting with HTTPS and no paid service during kickoff

- **Status:** Proposed
- **Date:** 2026-12-06
- **Context:** The repository is static and no deployment target or custom-domain ownership was provided in the workspace context.
- **Decision:** Keep the deploy target as a final implementation choice. Recommend the static-host option with the least configuration that supports the repository and custom domain; GitHub Pages is the preferred default if the repository is hosted on GitHub and Pages can be enabled later. Otherwise use a comparable free static host. Require HTTPS, atomic deploy or redeploy, and rollback to a prior commit.
- **Alternatives considered:**
  - **GitHub Pages:** low cost and low setup for a public static repository; custom-domain/DNS setup depends on repository hosting.
  - **Netlify or Cloudflare Pages:** similarly low cost and often better previews, but adds vendor setup and possibly account/project configuration.
  - **Vercel:** strong previews and static support, but is unnecessary for an HTML-only site and can introduce account/environment complexity.
  - **A VPS or traditional server:** rejected for recurring maintenance and cost.
- **Trade-offs and consequences:** Deployment selection can wait until the repository remote and custom domain are known. A free host/subdomain can serve v1 while preserving the option to add a domain.
- **Cost / operational impact:** Target $0/month; about $1–$2/month equivalent if a custom domain is registered ($12–$24/year). No service is created or paid during planning.
- **Decision owner:** Founder for a custom domain; technical implementation for host selection.

## Decision: Avoid third-party runtime font assets

- **Status:** Proposed
- **Date:** 2026-12-06
- **Context:** The existing HTML references Google Fonts, while the PRD prioritizes fast delivery and the editorial visual direction. The system has no build pipeline.
- **Decision:** Prefer a clean system font stack or, if exact font delivery is approved, self-host the font files. Do not make the public portfolio depend on Google Fonts or another runtime font service.
- **Alternatives considered:**
  - **Continue Google Fonts:** familiar typography but introduces external requests and privacy/availability dependencies.
  - **Add a font framework/CDN:** rejected as unnecessary.
- **Trade-offs and consequences:** System typography may differ from an aspirational mockup, but is faster, more private, and lower-maintenance.
- **Cost / operational impact:** $0.
- **Decision owner:** Design implementation within the approved visual direction.
