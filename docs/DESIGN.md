# Wilson Li Portfolio — Editorial Design Specification

## 1. Scope and source hierarchy

This specification implements v1 from `docs/PRD.md` and `docs/PLAN.md`.

- Public facts come only from the founder-provided brief and supplied resume.
- Public copy must not contain `[FOLLOW-UP: ...]`, invented details, projections labeled as results, or AmEx confidential information.
- `[FOLLOW-UP: ...]` text in this document is an author/editing note only and must never be written into HTML, metadata, PDF text, or visible UI.
- The approved public resume PDF is a release blocker. Do not render or link a resume control until an approved PDF exists at `/assets/Wilson-Li-Resume.pdf`.
- The $60M AmEx projection is omitted from public copy by default.
- AmEx is always described as ongoing work. No launch, realized outcome, customer, or confidential architecture may be added.

## 2. Design direction

### Visual tone

- Editorial, calm, and evidence-led; not a corporate template or résumé grid.
- Warm white or white page surfaces, charcoal primary text, neutral hairline borders, and one restrained accent.
- Generous section spacing, a readable long-form measure, asymmetrical/large editorial display type, and concise cards.
- No stock photography, gradients, neon, 3D, decorative charts, or synthetic artifacts.
- Photographs or project images are optional and must be approved, accurate, and meaningful. If no approved asset exists, use a type-led composition or neutral bordered rule; do not substitute a stock image or fabricate an interface artifact.

### Accent

Use a deep muted blue, `#315B9A`, as the sole accent. It remains legible on warm white and provides a credible link/interactive state without the urgency or use-case stereotypes of red or green. Do not use it as a full-bleed background or as decorative flooding.

- Primary text: `#202124`
- Secondary text: `#5C6066`
- Warm white: `#FBFAF7`
- Surface white: `#FFFFFF`
- Neutral border: `#D9D7D1`
- Accent: `#315B9A`
- Accent hover: `#24466F`
- Error text: `#9B2C2C`
- Error surface: `#FFF4F2`
- Focus ring: `#315B9A` plus `2px` offset

Use a 4.5:1 contrast minimum for normal text and 3:1 for large text and meaningful icons. The accent must be tested in its final text and link use. Secondary text must not fall below 4.5:1 on page surfaces.

### Typography

- Prefer the existing environment's system font stack or a local approved font; do not add a third-party runtime font.
- H1: 44–64px desktop, 38–44px mobile, line-height 0.98–1.05, tight tracking.
- H2: 32–40px desktop, 28–34px mobile, line-height 1.1.
- H3/card title: 22–26px desktop, 20–23px mobile, line-height 1.2.
- Body: 17–18px, line-height 1.65.
- Supporting/metadata: 14–16px, line-height 1.5.
- Use weight and spacing—not excessive underline or color—to establish hierarchy.

### Spacing

- Desktop content container: `1120–1200px`, 32–48px side padding.
- Mobile container: full width minus 24px (12px each).
- Section spacing: 96–128px desktop, 64–80px mobile.
- Card padding: 24–32px desktop, 20–24px mobile.
- No horizontal overflow at 320px or wider.

## 3. Static architecture and page shell

### URL hierarchy

1. `/` — homepage
2. `/work/subscription-experience-redesign/` — HP subscription experience
3. `/work/ai-product-intelligence-assistant/` — HP AI assistant
4. `/work/amex-personalized-digital-experiences/` — ongoing AmEx work
5. `/assets/Wilson-Li-Resume.pdf` — approved resume only
6. `/404.html` — optional static not-found page

Every dedicated page is real static HTML. No SPA routing or JavaScript-rendered core content.

### Global page shell

Order and semantics:

1. Skip link: **Skip to main content**
2. Header: brand link and navigation
3. `<main id="main-content">`
4. Footer

Header:

- Brand label: **Wilson Li**
- Desktop nav: **Work**, **About**, **Experience**, **Contact**
- CTA label when an approved resume exists: **Resume**
- Mobile: use a labeled menu button with the exact text **Menu** when closed and **Close** when open. The label may update; the icon is decorative.
- Do not hide navigation content as a dependency of JavaScript; the menu state is progressive enhancement.
- Mobile menu opens in document flow or a fully keyboard-contained overlay. Escape closes it and returns focus to the button.
- External resume opens through a PDF route with no new-tab requirement; use the native download/open behavior.
- LinkedIn and email are not in the primary header unless they are listed separately in contact.

Footer:

- Text: **Wilson Li**
- Text: **Growth & Personalization Product Manager**
- Links: **Work**, **About**, **Experience**, **Contact**, plus **Resume** only if approved
- Links: **Email Wilson** and **LinkedIn**
- No phone number or analytics UI.

## 4. Homepage screen hierarchy

### 4.1 Hero

Desktop:
- Top anchor: brand/header
- Name
- Role line: **Growth & Personalization Product Manager**
- H1: **Building products that drive growth and create better customer experiences.**
- Supporting positioning
- Source-backed HP proof point
- Current role/employer
- Prior employers
- Location/status
- Primary CTA
- Secondary CTA

Mobile:

- Header
- Name
- Role line
- H1
- Supporting positioning
- HP proof point
- Current role/employer
- Prior employers and location/status
- CTAs stacked full width

Exact copy:

- Eyebrow/name: **Wilson Li**
- Role line: **Growth & Personalization Product Manager**
- H1: **Building products that drive growth and create better customer experiences.**
- Supporting: **Building customer-centric digital experiences through personalization, experimentation, and intelligent technology.**
- Current-role line: **Product Manager, Personalization · American Express**
- Proof line: **Previously at HP, I led growth initiatives that delivered +$10.8M in incremental ARR and a 20% relative conversion lift (5.0% to 6.0%).**
- Prior-employer line: **Also worked at BMW and SiriusXM**
- Location/status line: **New York City · Open to thoughtful product conversations**

The status line is informational and must not imply active job seeking. Keep the proof line visibly attributed to HP.

CTAs:

- Primary: **Explore My Work**
- Secondary: **View Resume**
- `Explore My Work` goes to `/#work`.
- `View Resume` appears only with the approved PDF and goes to `/assets/Wilson-Li-Resume.pdf`.

### 4.2 Impact at a glance

Heading: **Impact at a glance**
Intro: **Selected outcomes delivered in HP product work.**

Use five metrics. Attribute each metric visibly to **HP**. Preserve exact distinctions:

1. **+$10.8M** / **Annual recurring revenue** / **HP subscription experience redesign · annual recurring revenue through phased rollout**
2. **+44%** / **Subscriber base growth** / **HP · 450K to 650K subscribers in 9 months**
3. **−23% relative** / **Churn reduction** / **HP · 13% to 10%**
4. **+20% relative** / **Conversion lift** / **HP subscription experience redesign · 5.0% to 6.0% conversion (+1.0 percentage point)**
5. **100%** / **AI assistant adoption** / **HP · adopted by all product teams**

Do not describe percentage-point change as a relative lift. The `-23%` value is explicitly relative churn reduction. Do not infer HP AmEx totals or add dates not supplied.

Desktop: five cards in a responsive 5-column grid if all fit; collapse to 3 + 2 or 2 + 1 to preserve readable width. Mobile: vertical one-column cards.

Each card is informational, not a link. No hover affordance.

### 4.3 Featured work

Heading: **Selected work**
Intro: **Three perspectives on growth, technical product judgment, and personalized digital experiences.**

#### Card 1 — HP subscription

- Eyebrow: **HP · Growth & Subscriptions**
- Title: **Driving $10.8M ARR Through Subscription Experience Redesign**
- Summary: **Redesigning the subscription experience to improve conversion, increase subscriber growth, and reduce churn.**
- Evidence line: **HP outcomes: +$10.8M ARR, +44% subscribers, −23% relative churn**
- Link label: **Read case study**
- Destination: `/work/subscription-experience-redesign/`

Do not expose unsupported discovery or rollout details on the card.

#### Card 2 — HP AI

- Eyebrow: **HP · AI & Product Intelligence**
- Title: **Building an AI-Powered Product Intelligence Assistant**
- Summary: **Creating an internal source-of-truth copilot that helps HP product teams retrieve and synthesize experiment insights.**
- Evidence line: **HP outcomes: adopted by 100% of product teams; 40+ A/B tests consolidated; >90% faster data retrieval**
- Link label: **Read case study**
- Destination: `/work/ai-product-intelligence-assistant/`

“Over 90%” must be retained in exact public copy: **Reduced data retrieval time by over 90%**. Do not invent implementation or evaluation detail.

#### Card 3 — AmEx

- Eyebrow: **American Express · Ongoing**
- Title: **Engineering Personalized Digital Experiences at Scale**
- Status: **Ongoing**
- Summary: **Defining backend requirements and data dependencies for personalized web and mobile experiences for premium cardmembers.**
- Scope line: **Cross-system solutioning for SMB employee card activation messaging with 20+ cross-functional partners.**
- Link label: **Read ongoing case study**
- Destination: `/work/amex-personalized-digital-experiences/`

Do not add a result or realized metric to this card.

Card behavior:

- The complete card is the link, or a title/body link plus explicit CTA. Use the explicit **Read case study** or **Read ongoing case study** affordance always.
- Keyboard focus appears on the card link or title; never make the entire card a `<div>` with a click handler.
- External-looking affordance is not used; all destinations are internal.

### 4.4 About

Heading: **About**
Exact intro: **I'm a product manager passionate about building products that solve meaningful customer problems and create measurable business impact. My experience spans growth, personalization, digital experiences, and AI-powered tools. I've worked across American Express, HP, and BMW, partnering with engineering, design, analytics, and business stakeholders to turn complex problems into scalable product solutions. I enjoy working at the intersection of customer behavior, business strategy, and technology — particularly where data and AI can make digital experiences more intelligent and useful.**

Headline: **Product-minded. Data-driven. Technically curious.**

### 4.5 Experience

Heading: **Experience**

Desktop/mobile: chronological vertical timeline, newest first. Each entry includes role, employer, dates, and a current badge only for the AmEx role.

Exact entries:

- **American Express** — **Product Manager, Personalization** — **August 2026–Present** — badge: **Current**
- **HP** — **Product Manager, Subscriptions & eCommerce Growth** — **June 2025–August 2026**
- **HP** — **Product Manager Intern** — **May–August 2024**
- **BMW** — **Strategy and Product Co-op** — **September 2023–May 2024**

Education subheading: **Education**

- **Bucknell University** — **B.S. Business Administration, Technology Management**
- **Boston University** — **M.S. Computer Information Systems** — **Part-time/Online · September 2025–Present**

Do not add completion, graduation, or inferred degree status.

### 4.6 Product philosophy

Heading: **How I work**

Four blocks in source order:

1. **Start With the Problem** — **Understand the customer, business context, and underlying problem before choosing a solution.**
2. **Think in Systems** — **Design beyond individual features by understanding data, APIs, dependencies, and technical constraints.**
3. **Measure What Matters** — **Use experimentation and meaningful business metrics to assess value.**
4. **Build for the Future** — **Explore how AI, personalization, and emerging technology can make customer experiences more intelligent and useful.**

Desktop: 2×2 editorial grid. Mobile: one-column.

### 4.7 Beyond the Screen

Heading: **Beyond the Screen**

Exactly four items:

- **Cooking** — **Cooking for 10+ years**
- **Travel** — **Traveling and exploring new cultures**
- **Mentorship** — **Mentoring aspiring product managers**
- **Community** — **Volunteering with Braven**

Use text-only editorial blocks; no stock photos or invented anecdotes.

### 4.8 Contact

Heading: **Contact**
Intro: **Let's talk about product work, growth, personalization, or thoughtful use of AI.**

Primary control: **Email Wilson**
- Destination: `mailto:Liwilson980@gmail.com`
- Visible secondary text may show **Liwilson980@gmail.com**.

Secondary control: **LinkedIn**
- Destination: `https://www.linkedin.com/in/wilson3/`
- Open in a new tab only if the implementation also identifies this behavior accessibly. Internal recommendation: same tab, no external ambiguity.
- `rel="noopener"` if target `_blank` is used.

No form, no newsletter, no phone, and no lead capture.

## 5. Case-study template

### 5.1 Shared page shell

Back action: **← Back to Work** linking to `/#work`.

Header metadata order:

- Employer and status eyebrow
- H1
- Summary
- Optional approved role line
- No fabricated “duration,” “team size,” or “platform” metadata

Footer:

- **Next case study:** title and real link
- **Back to Work** link
- global footer links

### 5.2 Required narrative structure

Every case-study page uses this exact section order and heading:

1. Context
2. Problem
3. Discovery
4. Strategy
5. Product Execution
6. Technical Collaboration
7. Experimentation
8. Results
9. Reflection

Omit an entire section from public HTML when no approved evidence exists. Never render headings with unresolved placeholder copy or `[FOLLOW-UP: ...]`. Narrative sections should be no longer than necessary and structured in short paragraphs or evidence-led bullets.

Desktop: title column/metadata rail if approved data exists, plus a 660–760px article measure. Mobile: single column with metadata above.

## 5.3 HP subscription experience redesign

**Public title:** **Driving $10.8M ARR Through Subscription Experience Redesign**
**Public eyebrow:** **HP · Growth & Subscriptions**
**Public summary:** **A phased redesign of HP's subscription experience that improved conversion and supported growth in the subscriber base.**

Source-backed public statements:

- **Context:** **The HP All-In Plan subscription experience.**
- **Product Execution:** **Wilson led a redesign of the subscription experience, developing a new visual identity and improving the end-to-end customer journey.**
- **Experimentation:** **A/B testing informed a phased rollout.** Do not add variants, sample sizes, or methodology not supplied by the founder.
- **Results:** **HP's subscription experience redesign delivered +$10.8M ARR through a phased rollout. The subscriber base grew from 450K to 650K (+44%) in 9 months, and churn decreased from 13% to 10% (−23% relative). Conversion increased from 5.0% to 6.0%, a +1.0 percentage-point change and a +20% relative lift.**
- **Results — onboarding:** **The “How It Works” onboarding conversion moved from 4.2% to 4.5%, representing +0.3 percentage point and +7% relative lift, with approximately 25K incremental users and +$4.5M ARR.**

No public copy may include the unsupported wordings below.

**Author-only notes; not public:**

- `[FOLLOW-UP: Supply and approve the subscription-experience customer problem, business context, and discovery work.]`
- `[FOLLOW-UP: Supply and approve the redesign strategy and specific product decisions.]`
- `[FOLLOW-UP: Supply and approve the scope of product execution and technical collaboration.]`
- `[FOLLOW-UP: Supply exact hypotheses, variants, or test analysis only if approved and available.]`
- `[FOLLOW-UP: Supply and approve a source-accurate reflection.]`

## 5.4 HP AI product intelligence assistant

**Public title:** **Building an AI-Powered Product Intelligence Assistant**
**Public eyebrow:** **HP · AI & Product Intelligence**
**Public summary:** **An internal source-of-truth copilot for HP product teams that consolidated experiment insights and reduced data retrieval time.**

Source-backed public statements:

- **Context:** **HP product teams used an internal SSOT Copilot AI agent as a source of truth for product insights.**
- **Results:** **The assistant was adopted by 100% of HP product teams, consolidated insights from 40+ A/B tests, and reduced data retrieval time by over 90%.**

**Author-only notes; not public:**

- `[FOLLOW-UP: Supply and approve the problem prompting the assistant.]`
- `[FOLLOW-UP: Supply and approve discovery and user research.]`
- `[FOLLOW-UP: Supply and approve strategy and product decisions.]`
- `[FOLLOW-UP: Supply and approve execution scope and responsible tradeoffs.]`
- `[FOLLOW-UP: Supply and approve technical collaboration details that are safe for public release.]`
- `[FOLLOW-UP: Supply and approve evaluation or experiment methodology if it exists and is public-safe.]`
- `[FOLLOW-UP: Supply and approve a reflection.]`

Do not fabricate models, prompts, architecture, screenshots, or performance methodology.

## 5.5 American Express personalized digital experiences

**Public title:** **Engineering Personalized Digital Experiences at Scale**
**Public eyebrow:** **American Express · Ongoing**
**Public status line:** **Ongoing personalization work · August 2026–Present**
**Public summary:** **Defining backend requirements and system capabilities for personalized web and mobile experiences for premium cardmembers.**

Source-backed public statements:

- **Context:** **Wilson's work is ongoing since August 2026.**
- **Context / scope:** **The role includes cross-system solutioning for SMB employee card activation messaging.**
- **Technical Collaboration:** **Wilson is coordinating with 20+ cross-functional partners: 5 product managers and 15+ engineers.**
- **Technical Collaboration:** **He is defining backend requirements, APIs, data dependencies, and system capabilities for personalized web/mobile experiences focused on premium cardmembers.**

Omit the $60M figure. If founder approval later changes this, the exact approved public sentence must say it is projected and conditional on a one-percentage-point activation lift. It must not be presented as realized spend or impact.

**Author-only notes; not public:**

- `[FOLLOW-UP: Supply and approve any public-safe discovery details.]`
- `[FOLLOW-UP: Supply and approve the product strategy, decision boundaries, and known tradeoffs.]`
- `[FOLLOW-UP: Supply and approve execution scope that is safe to publish.]`
- `[FOLLOW-UP: Supply and approve whether a single approved projection sentence is permitted.]`
- `[FOLLOW-UP: Supply and approve any public-safe experimentation detail.]`
- `[FOLLOW-UP: Supply and approve a reflection only if it is accurate about ongoing work.]`

Do not add AmEx launch results, customer count, customer-level examples, customer names, confidential architecture, or vendor details.

## 6. Public states

### 6.1 Loading

The static site has no initial content-loading state. Navigation and CTAs do not wait for JavaScript.

- A mobile menu may have no visual loading state.
- Do not use skeletons or spinners.
- An external PDF or LinkedIn request may use the browser's native state.

### 6.2 Empty

There is no dynamic empty state.

- The homepage always displays its source-approved impact and project content.
- If a case-study has no approved narrative evidence, omit that case-study from public featured cards and routes until approved, rather than rendering an unresolved card or page.
- Do not render a “No projects available” page in v1.

### 6.3 Success

There is no form or data submission.

- Successful navigation: destination loads normally.
- Successful resume action: approved PDF opens/downloads from `/assets/Wilson-Li-Resume.pdf`.
- Successful email action: default mail application or browser mail client opens with no prefilled body requirement.
- Successful LinkedIn action: approved public profile loads.

### 6.4 Errors

#### Resume unavailable

Do not show a resume button or link.

The exact author-facing release error is: **Release blocked: approved public resume PDF is missing.**

Do not show an error copy in public UI.

#### 404

Public heading: **Page Not Found**
Public copy: **The page you're looking for isn't available.**
Primary CTA: **Back to Home**
Destination: `/`
Secondary CTA: **View My Work**
Destination: `/#work`

The 404 page uses the same header/footer and no technical detail.

#### External destination failure

External failures are browser/host behavior. Use no custom modal or fabricated error. LinkedIn and email controls remain real links.

#### Broken-image fallback

Do not present broken-image icons. If an approved image fails, remove or hide it while preserving adjacent text and alt meaning. No public image is required by v1.

#### Confidential or unsupported content

Before release, remove the content rather than showing an error state. `[FOLLOW-UP: ...]` is never public.

## 7. Responsive behavior

### Desktop

- Sticky or static header may be used. If sticky: 72px maximum height, warm-white background, neutral bottom border, no content overlap.
- Navigation remains single-line.
- Hero: 2-column max where name/role and CTAs are readable; text-first and 55/45 at largest.
- Impact: 5-column at 1100px+, responsive 3/2 at tablet.
- Project cards: 3-column desktop.
- Experience: 2-column internal layout for timeline entries if desired, but employer/dates remain scannable.
- Case studies: consistent article measure and 220px metadata rail only if it uses approved facts.

### Tablet

- Breakpoint range: approximately 768–1099px.
- Nav may remain desktop at 768px+ if it fits; otherwise menu pattern.
- Hero can remain 2-column only when copy and CTAs fit; otherwise stack.
- Impact 2–3 columns.
- Project cards 1–2 columns.

### Mobile

- At 320px: no horizontal scrolling.
- Header height 64px maximum.
- Menu button is 44×44px minimum target.
- Nav links are full-width rows with 44px minimum height.
- Hero H1 and CTAs stack.
- Impact cards remain one column.
- Project cards remain one column.
- Timeline uses a single vertical list.
- Beyond the Screen and philosophy use one column.
- Contact controls are full width and 48px minimum height.

## 8. Interaction and accessibility

### Semantic structure

- One H1 per page.
- Page/section hierarchy is H1, H2, H3.
- Timeline uses `<time>` for dates where possible.
- Cards use article/heading/link semantics rather than interactive divs.
- Use `<nav aria-label="Primary">` and a skip link.
- Footer uses `<footer>`.
- Status and ongoing markers use text in addition to visual color.

### Keyboard and focus

- All links and controls are native keyboard elements.
- Focus ring: 2px accent outline with 2px offset.
- Never remove `:focus-visible`.
- Skip link becomes visible on keyboard focus.
- Mobile menu Escape closes and returns focus to the Menu/Close button.
- Open menu: Tab and Shift+Tab move only through menu controls until closed.
- Case-study cards, CTAs, email, LinkedIn, and resume are ordinary links.

### Motion

- Only subtle 150–200ms color, border, or transform transitions.
- Do not animate layout, text, or entrance while a visitor is navigating.
- Use `prefers-reduced-motion: reduce` to remove transitions and transforms.
- Motion must never block content or keyboard interaction.

### Images

- Meaningful images include concise descriptive alt text.
- Decorative images use empty alt.
- No stock or fabricated project imagery.
- Each image is static, optimized, and no more than needed for quality.

## 9. SEO and metadata

Use one canonical URL, one H1, and unique descriptive metadata per page.

### Homepage

- Title: **Wilson Li | Growth & Personalization Product Manager**
- Description: **Wilson Li is a growth and personalization product manager with experience at American Express and HP, building customer-centered digital products and intelligent tools.**
- Canonical: `/`

### Subscription case study

- Title: **Subscription Experience Redesign | Wilson Li**
- Description: **Explore Wilson Li's source-backed HP subscription experience work, including conversion, subscriber growth, churn, and ARR outcomes.**
- Canonical: `/work/subscription-experience-redesign/`

### AI case study

- Title: **AI Product Intelligence Assistant | Wilson Li**
- Description: **Wilson Li's HP work on an internal AI product intelligence assistant, including product-team adoption and A/B test insights.**
- Canonical: `/work/ai-product-intelligence-assistant/`

### AmEx case study

- Title: **Personalized Digital Experiences at Scale | Wilson Li**
- Description: **Wilson Li's ongoing American Express personalization work defining system capabilities for premium cardmember web and mobile experiences.**
- Canonical: `/work/amex-personalized-digital-experiences/`

### 404

- Title: **Page Not Found | Wilson Li**
- Description: **The requested Wilson Li portfolio page could not be found.**
- Use `noindex, follow` for `/404.html`.

- Add `lang="en"`, `<meta charset>`, and responsive viewport to every page.
- Add descriptive Open Graph title/description and canonical URL. Avoid unapproved image metadata.
- Add `sitemap.xml` and `robots.txt` for public canonical URLs.
- Do not expose `[FOLLOW-UP: ...]`, phone numbers, confidential details, or unsupported facts in metadata.

## 10. Resume behavior

Release control: the public resume is blocked until a founder-approved PDF exists.

Before a PDF is approved:

- Render no homepage, header, footer, hero, or 404 resume link.
- Render no Resume control in the design implementation.
- Do not link the current resume on a different domain or silently substitute another document.

After approval:

- Store the PDF at `/assets/Wilson-Li-Resume.pdf`.
- Label every public control **Resume** or **View Resume**.
- Verify it opens/downloads with PDF MIME behavior.
- Verify the PDF contains no resume phone number and no content contradicting public copy.

## 11. Reusable implementation patterns

### Metric

- Value
- Label
- Attribution
- Optional baseline/result and relative/percentage-point distinction
- Source-approved scope

Use no animated counters or visual graph abstraction.

### Project card

- Eyebrow
- H2 or H3
- Summary
- Evidence line
- Explicit label/link
- Real dedicated-page destination
- Optional status

### Timeline

- Employer
- Role
- Date range
- Current badge
- No inferred status or tenure

### Narrative section

- H2
- Short heading-led paragraphs or bullets
- Source-backed copy only
- Optional approved evidence callout
- No unsupported placeholders

### Editorial block

- H2 or H3
- Supporting copy
- Neutral border or whitespace
- 2-column desktop / 1-column mobile

## 12. Project-lead questions

These unresolved questions block or condition release; do not decide them in implementation copy.

1. Which exact public narrative details may Wilson provide and approve for the HP subscription case study's Context, Problem, Discovery, Strategy, Product Execution, Technical Collaboration, Experimentation, and Reflection sections?
2. Which exact public narrative details may Wilson provide and approve for the HP AI case study's Problem, Discovery, Strategy, Product Execution, Technical Collaboration, Experimentation, and Reflection sections?
3. Which exact public narrative details may Wilson provide and approve for the AmEx Context, Strategy, Product Execution, Discovery, Experimentation, and Reflection sections?
4. Is the HP “How It Works” onboarding copy approved for public use, or should it remain out of the public page?
5. Is the founder approved public resume PDF available, and should its public filename remain `/assets/Wilson-Li-Resume.pdf`?
6. Should the $60M AmEx figure remain omitted indefinitely, or will founder-approved projected/conditional wording be provided exactly?
7. Are there approved images or artifacts for any section; no stock or fabricated assets should ship if none are supplied?
8. Does a custom domain exist, or should the canonical public host remain the host-provided URL?
