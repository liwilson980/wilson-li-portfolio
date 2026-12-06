# Simulated Portfolio Visitor Review

**Date:** December 6, 2026  
**Scope:** Current homepage and HP project view, reviewed against `docs/PRD.md` and `docs/DESIGN.md`.  
**Method:** A simulated interview exercise using five fictional product-minded visitor perspectives. These are not real customers, employees, or representatives of Meta, Amazon, Apple, Netflix, or Google; no external interviews were conducted. Observations below are checked against the current site, while persona reactions are hypotheses rather than research findings.

The persona observations describe the pre-iteration baseline. The implementation checkpoint below records the follow-up without treating the simulated panel as user validation.

## Simulated visitor perspectives

### 1. Growth PM lens — Meta-inspired

**Questions**
- Can I tell Wilson's product focus and current role from the first screen?
- Can I trace a growth metric to the work and context behind it?
- Are outcomes clearly separated from projections?

**Observed on the site**
- The homepage includes HP subscriber, churn, conversion, ARR, and AI-adoption claims.
- “My Work” and “Case Studies” are separate sections. The HP project uses a `#hp-project` hash route.
- The AmEx card labels the $60M figure as projected spend conditional on an activation lift.

**Simulated reaction and recommendation**
- A metrics-led visitor may want to see the role, employer, proof point, and next action together before scrolling.
- Put the approved role and HP proof point near the hero, and make each metric's employer and destination clear.

### 2. Evidence-first PM lens — Amazon-inspired

**Questions**
- Does the page quickly state the audience, role, and value Wilson brings?
- Can I identify the problem, Wilson's role, and evidence for each project claim?
- Are details omitted when the source material does not substantiate them?

**Observed on the site**
- The hero currently introduces Wilson as a product manager but does not state the current AmEx role or the approved HP proof point there.
- Project cards emphasize outcomes, but most are not links to a deeper, consistent case narrative.
- The site includes phone contact and project details not included in the approved public-content scope in the PRD.

**Simulated reaction and recommendation**
- An evidence-conscious visitor may need a clearer path from a claim to its source-backed context.
- Keep public claims within approved source material and use a consistent, concise case-study structure.

### 3. Usability and accessibility PM lens — Apple-inspired

**Questions**
- Can I find Work, Experience, About, and Contact quickly on desktop and mobile?
- Are interactive controls clear and operable with a keyboard?
- Does the layout stay readable at a narrow viewport?

**Observed on the site**
- The site has visible focus styling, native disclosure controls, and a single-column card layout at narrow breakpoints.
- There is no skip link. The header uses a fixed-height layout with wrapping navigation; it does not provide the menu behavior described in the design spec.
- The current navigation includes Side Projects and Case Studies, but not Experience.

**Simulated reaction and recommendation**
- The site may feel easy to scan visually while requiring extra navigation effort for keyboard and small-screen visitors.
- Add a skip link and make the primary navigation match the four key destinations; verify keyboard access and narrow-screen layout.

### 4. Experimentation PM lens — Netflix-inspired

**Questions**
- Can I distinguish relative lift from percentage-point change?
- Can I tell which outcomes belong to HP and which are ongoing or projected?
- Can I evaluate the product decision behind a result?

**Observed on the site**
- The HP project view includes 5.0% to 6.0% and describes it as a 20% relative lift.
- Some homepage metrics and cards do not consistently show employer attribution or a direct route to supporting context.
- The project view includes a Version A/Version B toggle.

**Simulated reaction and recommendation**
- An experimentation-minded visitor may trust metrics more when the baseline, result, attribution, and evidence are adjacent.
- Standardize attribution and metric language, then link the metric to the source-backed project explanation.

### 5. Technical PM lens — Google-inspired

**Questions**
- Can I find evidence of systems thinking, API/data work, and cross-functional execution?
- Is ongoing AmEx work clearly distinguished from completed outcomes?
- Do project links lead to durable, understandable destinations?

**Observed on the site**
- The AmEx card mentions backend requirements, APIs, data dependencies, and 20+ partners.
- The HP Copilot project mentions 40+ tests and over 90% faster retrieval.
- HP is the only project with a detail view; it is routed through JavaScript and a hash rather than a dedicated static URL.

**Simulated reaction and recommendation**
- A technical visitor may want the systems contribution and project scope to be as easy to inspect as the headline metrics.
- Keep AmEx explicitly ongoing and source-safe; prioritize durable case-study routes and consistent project narratives when the broader redesign is approved.

## Prioritized feedback for product development

1. **Improve first-screen clarity.** Put the approved role, current employer, positioning, HP proof point, location, and a clear work CTA near the top. This addresses the observed gap between the hero and the experience/impact content.
2. **Make primary navigation predictable.** Provide direct Work, Experience, About, and Contact destinations, with keyboard access and a narrow-screen layout that does not depend on cramped wrapping.
3. **Protect trust and privacy.** Remove the unrequested phone number and do not publish claims beyond approved sources. Keep the AmEx figure explicitly conditional and projected if shown.
4. **Connect outcomes to evidence.** Attribute HP results consistently and make major project cards/metrics lead to useful context. Longer-term, create dedicated, source-backed case studies rather than relying on one hash route.
5. **Preserve accessibility and responsive behavior.** Add a skip link and check focus, target size, contrast, and overflow at desktop and mobile widths.

The five perspectives are a lightweight design exercise, not validation. Real visitor interviews and usability tests would be needed to confirm these hypotheses.

## Product Manager iteration and implementation checkpoint

The Product Manager agent translated the simulated feedback into the bounded first iteration and acceptance criteria in `docs/PRD.md`. The implementation focuses on first-screen clarity, direct navigation, privacy, and keyboard access; it does not add unsupported project claims.

**Verified in the local preview**

- At 1280px and 320px viewport widths, the approved hero and `Explore My Work` CTA fit in the first viewport.
- At 320px, document width matches viewport width with no horizontal overflow.
- The mobile Menu opens, exposes Experience navigation, and closes on Escape while returning focus to the Menu control.
- Activating the homepage skip link moves focus to the main content.
- The subscription, AI assistant, and ongoing AmEx case-study routes each return HTTP 200.
- A source scan found no public phone-number text or `tel:` link in the website files.

These are implementation checks, not evidence that the five simulated personas or real visitors validated the design. Dedicated case-study pages now give each main project a durable destination; content-depth and factual-review requirements remain governed by the PRD.
