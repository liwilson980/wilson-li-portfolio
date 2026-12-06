# Product Requirements

## Summary

- **Product:** Wilson Li product management portfolio
- **Version:** v1
- **Status:** Proposed kickoff scope
- **Primary artifact:** Responsive public website and three dedicated case-study pages
- **Source of truth for career facts:** Founder-provided brief and `Wilson Li Resume.pdf` (provided December 2026)
- **Audience:** Heads/VPs/Directors of Product, hiring managers, technical leaders, founders, and recruiters at established technology companies and AI startups.

## Bounded first website iteration

This iteration implements the small set of homepage and navigation improvements requested by the December 6, 2026 `DESIGN_REVIEW.md`. That review is a **simulated portfolio visitor review**: it uses fictional perspectives and observations, not real customer research or validated user findings. It does not broaden the approved v1 scope or replace the source hierarchy in this PRD.

### Priority capabilities

1. **Hero clarity — Must**
   - Keep the approved headline and supporting positioning.
   - Show Wilson's name, `Growth & Personalization Product Manager` role, `Product Manager, Personalization · American Express` current role, visible HP attribution and proof point, prior HP/BMW/SiriusXM experience only as source-supported, New York City, and a status line that does not imply active job seeking.
   - Keep `Explore My Work` as the primary action and show `View Resume` only when an approved public resume asset exists.

2. **Predictable primary navigation and Experience access — Must**
   - Provide direct primary navigation destinations for `Work`, `About`, `Experience`, and `Contact`, plus `Wilson Li` as the brand/home link.
   - Make Experience a first-class direct destination to the career timeline.
   - Keep navigation usable at desktop and narrow/mobile widths without JavaScript-dependent core navigation.

3. **Privacy cleanup — Must**
   - Remove the unrequested resume phone number from all public-facing homepage and navigation/footer content.
   - Do not add it to metadata, contact copy, assets, or alternate states.

4. **Skip-link accessibility — Must**
   - Add `Skip to main content` as the first keyboard-focusable page control.
   - On activation, move keyboard focus to the page's main content; the link remains hidden until it receives keyboard focus and then becomes visible.

### Iteration acceptance criteria

- **IC-1 First-screen hero:** At a 320px-width viewport and at desktop width, the first screen includes Wilson's name and role, the approved headline and supporting positioning, current AmEx role, source-backed HP proof point with HP attribution, prior-employer/location/status context, and a working `Explore My Work` CTA.
- **IC-2 Proof precision:** The first-screen HP proof states incremental ARR and the 20% relative conversion lift with the 5.0% to 6.0% baseline/result; it does not present percentage-point change as relative lift.
- **IC-3 Primary navigation:** `Work`, `About`, `Experience`, and `Contact` each resolve to their corresponding homepage sections or real destinations. A visitor can reach Experience directly without using a generic project or side-project control.
- **IC-4 Narrow-screen navigation:** At 320px, the header exposes a labeled Menu control, all primary destination controls remain available, no link text or control is clipped or overlapping, and there is no horizontal scrolling.
- **IC-5 Keyboard navigation:** Every primary link and control is reachable with the keyboard, has visible `:focus-visible` styling, and does not create a keyboard trap.
- **IC-6 Skip link:** Pressing Tab on a fresh page load moves focus first to a visible `Skip to main content` link; activating it moves focus to the main content and the next Tab sequence begins within or after that main content.
- **IC-7 No public phone number:** A text and source/DOM review of the public homepage, header, footer, and release metadata finds no resume phone number.
- **IC-8 Scope guard:** The iteration adds no real-research claims, no active job-seeking claim, no unapproved public metric or case-study detail, no AmEx realized-impact claim, and no public `[FOLLOW-UP: ...]` text.

## Product goal and positioning

Position Wilson as a high-potential Growth & Personalization Product Manager who connects business strategy, customer needs, technical execution, experimentation, and emerging AI capabilities.

**Professional headline:** Growth & Personalization Product Manager  
**Supporting positioning:** Building customer-centric digital experiences through personalization, experimentation, and intelligent technology.

The site must feel like an editorial-quality product portfolio, not a generic resume page. A visitor should quickly understand who Wilson is, the kinds of products he works on, the impact he has delivered, and how he approaches technical product problems.

**Homepage hero headline:** “Building products that drive growth and create better customer experiences.” Pair it with the current American Express role, the positioning statement, and a concise HP proof point: **+$10.8M incremental ARR and a 20% relative conversion lift (5.0% to 6.0%)**. Keep the HP attribution explicit. Show New York City and the previous employers HP, BMW, and SiriusXM as provided; do not imply active job seeking.

## Core user journeys

1. **Understand Wilson's fit:** Land on the homepage, recognize his role and positioning, scan selected impact, and navigate to experience or About.
2. **Evaluate product judgment:** Select a featured project and follow its context, problem, discovery, strategy, execution, technical collaboration, experimentation, results, and reflection.
3. **Review current AmEx work:** Understand the ongoing personalization scope and technical collaboration without mistaking projections for outcomes or seeing confidential details.
4. **Follow up:** Download the approved resume or use the requested email and LinkedIn links.

## Information architecture and v1 content

### Homepage

- Minimal sticky navigation: Wilson Li, Work, About, Experience, Contact, and a prominent Resume link.
- Hero uses the approved homepage headline and supporting positioning, current role, HP proof point, prior employers, New York City location, and a subtle availability/status indicator that does not imply active job seeking.
- Primary call to action: **Explore My Work**. Secondary action: **View Resume**.
- Impact-at-a-glance section presents the HP metrics below, explicitly attributed to HP.
- Three featured project cards link to dedicated detail pages.
- About section, career timeline, education, four product principles, interests, and requested contact links.
- Visual direction: warm-white/white background, charcoal typography, subtle neutral borders, one restrained accent, generous whitespace, editorial type hierarchy, refined cards, and subtle motion. Avoid generic corporate layouts, stock photography, excessive gradients, neon, and unnecessary 3D.

### Dedicated case-study pages

Create one page for each featured project:

1. **Driving $10.8M ARR Through Subscription Experience Redesign — HP**
2. **Building an AI-Powered Product Intelligence Assistant — HP**
3. **Engineering Personalized Digital Experiences at Scale — American Express**

Use a consistent narrative: Context, Problem, Discovery, Strategy, Product Execution, Technical Collaboration, Experimentation (when applicable), Results, and Reflection. Use only evidence available in the founder's brief or resume. Any unavailable project-specific detail must remain a clearly identified editorial placeholder until supplied; never invent an interview, hypothesis, feature, tradeoff, architecture, experiment design, screenshot, or reflection.

### About and profile

- Intro: “I'm a product manager passionate about building products that solve meaningful customer problems and create measurable business impact. My experience spans growth, personalization, digital experiences, and AI-powered tools. I've worked across American Express, HP, and BMW, partnering with engineering, design, analytics, and business stakeholders to turn complex problems into scalable product solutions. I enjoy working at the intersection of customer behavior, business strategy, and technology — particularly where data and AI can make digital experiences more intelligent and useful.”
- Headline: **Product-minded. Data-driven. Technically curious.**
- Career timeline, using dates from the supplied resume:
  - American Express — Product Manager, Personalization (August 2026–Present)
  - HP — Product Manager, Subscriptions & eCommerce Growth (June 2025–August 2026)
  - HP — Product Manager Intern (May–August 2024)
  - BMW — Strategy and Product Co-op (September 2023–May 2024)
- Education: Bucknell University, B.S. Business Administration, Technology Management; Boston University, M.S. Computer Information Systems (part-time/online, September 2025–Present).
- Do not add a graduation date, degree completion, or other credential not present in the supplied materials.

### Product philosophy

- **Start With the Problem:** Understand the customer, business context, and underlying problem before choosing a solution.
- **Think in Systems:** Design beyond individual features by understanding data, APIs, dependencies, and technical constraints.
- **Measure What Matters:** Use experimentation and meaningful business metrics to assess value.
- **Build for the Future:** Explore how AI, personalization, and emerging technology can make customer experiences more intelligent and useful.

### Beyond the Screen and contact

Include cooking (10+ years), travel and exploring new cultures, mentorship for aspiring product managers, and volunteering with Braven. Provide working links to `https://www.linkedin.com/in/wilson3/` and `mailto:Liwilson980@gmail.com`. Do not publish the phone number present on the resume; it was not requested for the site.

## Approved source facts and attribution rules

The founder-provided brief and supplied resume are the factual source for v1 copy. Preserve the distinction between **relative lift** and **percentage-point change**, and attribute the outcome metrics below to HP:

- Subscriber base: 450K to 650K (+44%) in 9 months.
- Churn: 13% to 10% (-23% relative).
- Subscription experience redesign: 20% relative conversion lift, 5.0% to 6.0% (+1.0 percentage point), and +$10.8M ARR through phased rollout.
- The founder brief identifies the product as HP All-In Plan and states that Wilson led a subscription-experience redesign with a new visual identity and improved end-to-end customer journey; A/B testing informed a phased rollout. Do not infer experiment variants, sample sizes, design details, or causal methodology.
- “How It Works” onboarding: 4.2% to 4.5% conversion (+7% relative, +0.3 percentage point), approximately 25K incremental users, and +$4.5M ARR.
- Internal SSOT Copilot AI agent: adopted by 100% of product teams; consolidated insights from 40+ A/B tests; reduced data retrieval time by over 90%.
- HP Product Manager Intern: identified three high-potential international markets and expanded TAM by approximately 100%; do not turn this into a launched market expansion.
- BMW: Tableau analysis informed charging-program product/vendor strategy and a successful vendor-contract renegotiation; competitive analysis covered 10+ EV manufacturers and informed assets for 350+ U.S. dealerships.
- American Express: ongoing personalization role since August 2026. Resume states cross-system solutioning for SMB employee card activation messaging, supporting **$60M in projected incremental spend per 1-percentage-point activation lift**; coordination with 20+ cross-functional partners (5 PMs and 15+ engineers); and defining backend requirements, APIs, data dependencies, and system capabilities for personalized web/mobile experiences focused on premium cardmembers.

AmEx statements must remain clearly ongoing and scoped to the founder-provided resume. The $60M figure is a projection/impact model, not an achieved result; label it as projected and conditional whenever shown, or omit it if the distinction cannot be made clear. Do not add AmEx launch results, realized impact, customer-level details, or confidential architecture.

## Acceptance criteria

### Positioning and navigation — Must

- On the first screen, a visitor can identify Wilson's name, role, product focus, current company, and a clear way to explore work.
- The homepage includes the specified profile headline, supporting positioning, NYC location, previous HP/BMW/SiriusXM experience only as appropriate to the founder-provided brief, and the subtle non-job-seeking availability indicator.
- Work, About, Experience, and Contact navigation reaches the correct content on desktop and mobile; navigation remains usable at narrow viewport widths.
- Resume controls point to an existing, founder-approved PDF and download/open correctly. If no approved portfolio resume asset is available, this remains a release blocker; do not make a dead link or substitute another file silently.

### Impact and project stories — Must

- All five requested hero metrics (+$10.8M ARR, +44% subscribers, -23% relative churn, +20% relative conversion, 100% AI assistant adoption) are labeled as HP outcomes.
- The conversion copy includes both the percentage and baseline/result values, and does not confuse percentage points with relative percent.
- The three featured projects each open a dedicated, responsive case-study page and share a consistent narrative structure.
- The HP AI project includes 40+ tests and over 90% retrieval-time reduction only as resume-supported claims; no unprovided implementation or evaluation details are fabricated.
- AmEx is explicitly presented as ongoing work. If the $60M projection is displayed, it is labeled projected and conditional on a 1-point activation lift; it is never described as realized results.
- Unsupported case-study facts are visible to the author as `[FOLLOW-UP: ...]` fields and are not published as assertions.

### About, contact, and usability — Must

- About, experience timeline, education, product principles, interests, email, and LinkedIn are present with source-accurate names/dates and working links.
- The unrequested resume phone number is not displayed on the public site.
- Case-study cards and links have clear interactive affordances, keyboard access, and visible focus.
- Layout adapts to mobile and desktop without clipping, overlap, or horizontal scrolling.
- Motion is subtle, respects reduced-motion preferences, and does not block content or navigation.
- Text and controls maintain readable contrast; images have meaningful alt text or are marked decorative.
- Each page has a descriptive title and SEO description; navigation and CTA links resolve to real destinations.

### Quality and delivery — Must

- Pages start and load cleanly using the repository's existing supported setup, and the implementation preserves existing working content unless the approved design explicitly replaces it.
- Images and other assets are optimized; no generic stock photography or fabricated artifacts are presented as evidence.
- No placeholder buttons, broken links, dummy metrics, or unresolved editorial placeholders appear in the public release.
- Final public copy, metrics, and assets receive founder approval before release.

## Explicit Out of Scope

- Replacing or redesigning the existing portfolio before the PRD, plan, and design are approved.
- Inventing or publishing unprovided case-study events, customer research, internal metrics, tests, technical details, or project artifacts.
- Publishing AmEx customer information, confidential architecture, or unverified realized outcomes.
- A backend, CMS, account system, newsletter, payments, or lead-capture workflow.
- Job-seeking claims, active availability claims, or the resume phone number.
- Analytics or tracking that collects visitor data without a separately approved privacy decision.
- Creating paid services or deploying to production during kickoff.
- Additional project pages or major features beyond the three selected case studies.

## Assumptions and open decisions

- The existing repository is the portfolio implementation to evolve; the architecture phase must confirm the current stack and deployment approach before proposing changes.
- The supplied resume is a reference for accurate career facts and metrics. The PDF itself is not automatically a downloadable website asset; the public resume link needs a deliberate, approved asset path.
- The homepage availability indicator should communicate current professional status, not active job seeking.
- The $60M AmEx figure is a conditional projection from the supplied resume, not realized impact.
- Detailed case-study discovery, strategy, tradeoffs, experiment designs, reflections, and public-ready artifacts still need founder-provided facts.
- The visual accent color and exact availability wording can be chosen in design; no business decision is blocked at kickoff.
