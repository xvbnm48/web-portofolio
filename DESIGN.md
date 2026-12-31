# DESIGN.md

## Identity & Brief

- **Owner:** M Fariz Wisnu Prananda (Backend / Software Engineer, Jakarta, Indonesia)
- **Audience:** Engineering managers, technical recruiters, and fellow software engineers reviewing real backend systems and career history.
- **Voice:** Direct, calm, factual, technical. No hype, no slogans, no fabricated metrics.
- **Language:** English.
- **Deployment Target:** Static site on Cloudflare Pages (`*.pages.dev`), zero heavy client frameworks.

## Design Read & Dials

Reading this as: Technical Monograph / Engineering Dossier portfolio for engineering leaders and peers evaluating a Go backend engineer, in a warm archival-paper and muted Prussian-blue editorial style, dial `ENERGY 1 / RHYTHM 2 / MOTION 1`.

Dial: ENERGY 1 / RHYTHM 2 / MOTION 1

- **ENERGY 1 (Calm):** Quiet authority. The typography, whitespace, and real system descriptions carry weight without visual theatrics.
- **RHYTHM 2 (Consistent with deliberate breaks):** Hairline grid discipline throughout, but each section uses a composition suited to its content (asymmetric dossier hero, featured architecture split + ledger, chronological split log, specification matrix, live repo list, two-column education/writing split).
- **MOTION 1 (Functional interaction states only):** Subtle 150ms transitions on hover, focus, active press, theme switch, and filter state changes. No scroll-reveal choreography, no loops, no floating elements. All transitions stop under `prefers-reduced-motion: reduce`.

## Color Palette (Muted Blue Focus)

Maximum 2 core surface/ink tones + 1 muted Prussian/steel blue accent, verified with WCAG AA contrast across both themes:

### Light Mode (Default, Warm Archival Paper)
- `--bg`: `#F6F5F1` (warm off-white paper ground, avoids sterile pure white)
- `--surface`: `#ECECE5` (recessed stone surface for architecture diagram and code/meta panels)
- `--surface-raised`: `#FCFBF8` (subtle elevated surface for buttons and filter controls)
- `--ink`: `#171C24` (deep ink-navy charcoal, 15.68:1 on `--bg`)
- `--ink-muted`: `#4B5666` (secondary text and metadata, 6.82:1 on `--bg`, 6.27:1 on `--surface`)
- `--border`: `#C8D0DC` (structural hairline rules)
- `--border-strong`: `#69778C` (interactive control borders, 4.17:1 on `--bg`, 3.83:1 on `--surface`)
- `--accent`: `#254E7A` (calm Prussian blue, 7.86:1 on `--bg`, 7.22:1 on `--surface`)
- `--accent-hover`: `#1B3B5E`
- `--accent-soft`: `#E4ECF5` (subtle tint for active pills and diagram highlight, 7.19:1 with `--accent`)
- `--on-accent`: `#F8FAFC` (text on filled accent button, 8.19:1 on `--accent`)

### Dark Mode (Full Toggle, Maritime Slate)
- `--bg`: `#10151C` (grounded deep slate, avoids pitch-black neon look)
- `--surface`: `#171F2A` (recessed diagram and panel surface)
- `--surface-raised`: `#1E2836` (interactive surface)
- `--ink`: `#E7ECF2` (crisp off-white, 15.43:1 on `--bg`)
- `--ink-muted`: `#9FB0C4` (secondary text, 8.27:1 on `--bg`, 7.49:1 on `--surface`)
- `--border`: `#2A3748` (hairline rules)
- `--border-strong`: `#687E99` (interactive control borders, 4.39:1 on `--bg`, 3.98:1 on `--surface`)
- `--accent`: `#7EAAD8` (desaturated steel blue, 7.53:1 on `--bg`, 6.82:1 on `--surface`)
- `--accent-hover`: `#9CC0E6`
- `--accent-soft`: `#1B2B3E` (subtle active tint, 5.90:1 with `--accent`)
- `--on-accent`: `#0E151E` (dark ink on accent button, 7.54:1 on `--accent`)

## Typography

- **Display & Section Headings:** `Newsreader` (serif, optical size, medium/regular weight) with Georgia fallback. Adds human editorial character so the page reads like an engineering monograph rather than a generic SaaS template.
- **Body & UI Controls:** `IBM Plex Sans` with system sans-serif fallback. Chosen for technical legibility and crisp numeric/letter distinction instead of defaulting to Inter or Space Grotesk.
- **Technical Metadata Only:** `IBM Plex Mono` with monospace fallback. Used strictly for dates, section index numbers (`01` to `06`), stack tags, and diagram node labels, never for primary headings (R-06).
- **Scale:** Fluid `clamp()` headings, comfortable 16px (`1rem`) minimum body and form/control base size, readable measure (`62ch` max on prose).

## Identity Motif & Visual Decisions (R-31)

- **Why warm paper + muted blue?** Fits a serious backend engineer who requested calm, non-bright blue without falling into dark neon terminal clichés.
- **Why hairline rules and mono index numbers (`01` to `06`)?** Creates a repeatable technical-specification motif that anchors the identity without adding decorative icons, shadows, or gradients.
- **Why one inline SVG architecture diagram?** Visualizes the real MyBluebird Chat Service (`Go`, `Redis`, `PubSub`, `Microservices`) directly from the CV, giving the page a domain-authentic focal point instead of generic stock art or a fake terminal.
- **Why no profile photo or logo icon?** No photo or logo was supplied (R-23); typographic wordmark keeps the layout honest and avoids fabricated assets.
- **Why subtle radius (`4px` controls, `6px` featured diagram panel, `0` hairline tables)?** Keeps visual language crisp and architectural instead of pill-shaped everywhere (R-11).
- **Why zero box shadows and zero glassmorphism?** Flat archival-paper hierarchy relies on spacing, hairlines, and typographic contrast rather than floating cards (R-10, R-12).

## Section Architecture & Breakpoints

1. **Header:** Wordmark (`M Fariz Wisnu Prananda`), 5 real section links (`Systems`, `Experience`, `Stack`, `GitHub`, `Contact`), Theme toggle, and mobile `"Menu"` toggle button opening an accessible drawer/panel.
2. **Hero:** Asymmetric 2-column split (left: `<h1>`, concise factual bio, primary CTA `Read selected systems` + `Email Fariz`; right: structured engineering dossier summary table).
3. **01 Selected Systems:** Featured split layout for MyBluebird Chat Service (with real inline SVG topology diagram), followed by domain filter buttons (`All`, `Messaging`, `Operations`, `Finance`) and a clean hairline-divided ledger for CashWithdraw, WebConfig, and BigBird School Bus services.
4. **02 Experience:** Two-column chronological timeline (BlueBird Group, KodingWorks, Loko IT) with sticky/aligned dates on desktop and stacked headers on narrow viewports.
5. **03 Technical Stack:** 4-row specification matrix (Languages, Data & Messaging, Cloud & Tooling, Foundations) with zero fake progress bars.
6. **04 GitHub:** Lightweight static link bar pointing directly to `github.com/xvbnm48?tab=repositories` with zero client-side API fetch so the page loads immediately.
7. **05 Education & Writing:** Asymmetric 2-column block (Sriwijaya State Polytechnic, GPA 3.38, 2019-2022; Medium technical writing and interests).
8. **06 Contact & Footer:** Direct email action, one-click Copy Email button with accessible `aria-live` feedback, GitHub link, location, and clean single-row footer with back-to-top link.

### Responsive States (3-Band Reflow)
- **Phone (`< 640px`):** Single column, compact sticky header with labeled `"Menu"` button, 44px+ tap targets, reduced mobile padding and fluid type, diagram stacks cleanly without overflow.
- **Tablet / Small Laptop (`640px` to `960px`):** Balanced intermediate two-column splits for dossier/education/GitHub cards while keeping hero and diagram readable without cramped side-by-side squeezing.
- **Desktop (`>= 960px`):** Full asymmetric editorial grid (`max-width: 1080px`), generous structural whitespace, crisp two-column experience and featured system layouts.
