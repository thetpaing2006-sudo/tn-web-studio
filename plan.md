# T&N Web Studio — implementation plan

## Goal and architecture

Build a responsive one-page studio website that promotes bespoke websites and web apps, presents illustrative template concepts, and captures inquiries with a selectable project checklist. The visitor-facing UI offers English and Burmese language switching and persistent light/dark themes. Use the initialized React + TypeScript + Vite static client for the Manus preview, then add a Cloudflare Workers static-assets configuration with a same-origin JSON API. The Worker will validate and store inquiries in Cloudflare D1; an R2 bucket binding will be reserved for logo/template media. Include an idempotent D1 SQL migration and `.dev.vars.example`/README setup notes. Do not expose secrets, invent a Cloudflare account/database/bucket, deploy, or claim GitHub/Cloudflare resources are already linked. Supply `.env.example`/configurable same-origin API behavior and an explicit, useful local-preview fallback when the Worker API is unavailable. No email notification provider is configured, so do not claim that inquiries send email.

The client will use a shared translated content dictionary and typed service/theme data; checklist state, contact details, form validation, submit-pending/success/error feedback, and API serialization remain separate from presentation. The owner's supplied light/dark logo files are used in the theme-aware site lockup. The refreshed hero and four showcase cards are photo-led, with custom original imagery used as illustrative starter directions, not falsely represented client work. The Vite static build additionally prerenders the public home page into its initial HTML for search/social crawlers; canonical and `og:url` are added only when an actual public origin is configured.

## Project structure

- `client/src/pages/Home.tsx`: landing page sections, language and theme controls, template previews, and inquiry interaction.
- `client/src/index.css`: design tokens, light/dark palettes, typography, responsive layout, accessible focus/reduced-motion states, preview card styling.
- `client/src/App.tsx` and `client/index.html`: theme setup, application shell, page metadata and browser language/description.
- `client/public/manus-routes.json`: static declaration of the one-page route.
- `client/public/social-card.png`: bespoke share card and page-preview art.
- `client/src/pages/Home.tsx`: references original managed editorial hero/concept photography for Manus Preview and provides colored visual backdrops when an independently hosted site cannot access that storage.
- `scripts/prerender.mjs`: insert rendered public page body and environment-derived canonical metadata into the static output after Vite build.
- `workers/index.ts`: Cloudflare Worker static-asset fallthrough, request validation, and `POST /api/inquiries` D1 handler.
- `migrations/0001_inquiries.sql`: D1 inquiry table and index; persist checklist as structured JSON text.
- `wrangler.toml`, `.dev.vars.example`, `.env.example`, `README.md`: documented placeholder D1/R2 bindings, static asset build path, local preview and Cloudflare resource setup. Never commit actual credentials or account identifiers.
- `TODO.md`: acceptance criteria preserved from the user request and explicit deployment boundaries.

## Design exploration and selection

- Warm Editorial Studio — expressive editorial type, cream paper, coral signature accent, handcrafted browser-window motifs. Probability 0.075.
- Monsoon Modernism — grounded monsoon greens, quiet modular layouts, and soft neutral surfaces. Probability 0.041.
- Electric Craft — vivid cobalt/lilac contrast, expansive negative space, and sharp geometric type. Probability 0.063.

Selected: **Warm Editorial Studio**, a low-probability option sampled from the requested tail. It best frames a personable Myanmar-focused digital studio while making the portfolio and project inquiry feel approachable.

## Design system

- **Design movement:** warm editorial studio, borrowing the expressive hierarchy and intentional whitespace of an independent design journal.
- **Core principles:** personal rather than corporate; vivid preview compositions grounded in clear service information; bilingual parity without crowding; durable contrast in both themes.
- **Color philosophy:** soft parchment and ink make the light theme feel crafted; deep aubergine-black and warm charcoal keep dark mode welcoming; coral, vivid greens, cobalt and warm citrus accents give the portfolio more energy while preserving legibility in both themes. Layered photography in preview and saturated gradient fallbacks keep visual concepts vivid across hosting environments.
- **Layout paradigm:** an editorial, left-aligned hero and asymmetric portfolio showcase with full-bleed accent breaks; a compact sticky utility header; the long-form inquiry section is split into guidance and form on wide screens and stacks naturally on mobile.
- **Signature elements:** a custom overlapping T/N monogram made in CSS; fine ruled separators and small numbered section labels; miniature coded browser/device frames inside template previews.
- **Interaction philosophy:** purposeful, clear controls; keyboard-operable selectors; show an obvious selected state; communicate whether the Worker stored an inquiry or the preview only saved a draft locally.
- **Animation:** restrained short opacity/translate entrance when supported, smooth theme transition, hover elevation for links/cards; disable nonessential transitions under reduced-motion preference.
- **Typography:** "DM Sans" for Latin interface/display and "Noto Sans Myanmar" for Burmese coverage, using robust native/system fallbacks. Display headlines use strong compact weights; Burmese text receives comfortable line height and never relies on display typography alone.
- **Brand essence:** custom digital homes and tools for people-ready ideas; clear, resourceful, warm.
- **Brand voice:** confident, friendly, specific. Example headline: “Thoughtful websites. Made around you.” CTA: “Tell us what you’re imagining.”
- **Wordmark & logo:** compact CSS monogram “T/N” with an ampersand-like joining stroke beside the T&N Web Studio wordmark, swappable for supplied theme-specific logos.
- **Signature brand color:** persimmon coral `#E66D55`.

## Backend and operational limits

D1 record fields: generated UUID, name, email, optional phone, project type, requirements JSON, budget/timeline strings, message, preferred locale, explicit contact consent, and created timestamp. Validate and bound all inputs at the edge, strip the honeypot field, use parameterized D1 statements, limit payload length, and respond with 201 only after a successful write. Return non-sensitive error messages. Do not log submitted personal details. Serve static assets via the Worker assets binding and route `/api/*` to the Worker. D1 database name and R2 bucket name/IDs remain clearly marked resources to create; API endpoints are same-origin for easy future external API replacement.

This is a prototype-to-deployment handoff, not an already-published service: no credentials or resource identifiers were provided. Cloudflare account configuration, actual D1/R2 provisioning, GitHub connection, and publication remain user-side setup tasks. Avoid using Manus-managed MySQL because the requested hosting/data target is Cloudflare D1. 
