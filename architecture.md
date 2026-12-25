# Architecture & Design — NOESIS Landing Page

## Product / deployment shape
A single static-style React landing page served by the initialized Vite frontend. It uses the project's existing React, Vite, Tailwind CSS and lucide-react stack; no application server, database, assessment flow, or data collection is needed. Main route `/` is the only primary page. Static route manifest: `/manus-routes.json`.

## Approved Design

### Design movement
Signal Garden: editorial product design with crisp geometry, energetic cobalt, soft lilac fields, thoughtful humanist copy and confident whitespace. The confirmed blueprint selects saturated cobalt and lilac, with Manrope typography.

### Core principles
1. Make four-dimensional development legible at a glance; never imply one score defines a person.
2. Give each section a distinct visual cadence: warm white, lilac, deep ink, and cobalt accents.
3. Pair confident, concise headlines with clear supporting information and specific labels.
4. Make trust and non-diagnostic context visible rather than relegated to fine print.

### Color philosophy
Cobalt (#344CCB) is the ownable signal of intentional progress and clarity; soft lilac (#E9E7FF) creates a generous, imaginative canvas; warm white and near-black ink keep the service credible and readable. Supplement with gentle mint, coral and pale blue chips to distinguish quotients without treating them as ranks.

### Layout paradigm
A broad, editorial desktop canvas with an offset hero: copy and CTA on the left, an illustrated four-quotient profile/report composition on the right. Sections alternate full-width fields and asymmetric content rails, with a centered reading width only for long copy. Use a compact sticky-feeling navigation (not scripted), strong vertical rhythm, and responsive single-column collapse.

### Signature elements
- Four-color quotient markers and a rounded, softly layered radar profile.
- Lilac report-card panels with offset paper-like shadows and fine cobalt rules.
- Small uppercase eyebrow labels with generous tracking to orient each section.

### Interaction philosophy
Primarily presentational as requested. Use real anchor navigation and visible CTA links, but do not implement assessment logic, data capture, modal flows, or a fake interactive chart. Keep hover and focus states restrained and keyboard-visible.

### Animation
No mandatory motion. If used, only subtle entrance/hover transitions (150–250ms, easing), disabled under `prefers-reduced-motion`; avoid parallax and anything that suggests live scoring.

### Typography system
Manrope for all UI and body typography, with weight contrast and tight headline tracking. Use expressive 64–76px desktop hero display (clamped responsively), 42–54px section titles, 18–20px lead copy and 14–16px body copy. Keep paragraph widths restrained and use tabular numerals in sample metrics.

### Brand essence
A clear four-quotient development profile for individuals, schools and interview contexts—showing a fuller picture and a practical way forward. Personality: optimistic, precise, humane.

### Brand voice
Direct, encouraging and careful. Headlines promise clarity, never a diagnosis or a guaranteed outcome.
- “See the person beyond a single score.”
- “A baseline is a beginning, not a label.”

### Wordmark & logo
Set NOESIS in a custom-feeling typographic wordmark: Manrope bold, open tracking, paired with a compact four-orbit symbol built from four colored circles around a central point. QiDS appears as a small framework descriptor, not a competing brand.

### Signature brand color
Signal cobalt `#344CCB`.
