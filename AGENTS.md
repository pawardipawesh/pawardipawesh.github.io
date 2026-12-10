# Prototype Instructions

## Project direction

- Personal portfolio for Dipawesh Pawar, grounded in his LinkedIn PDF and any confirmed professional project materials.
- User selected a light editorial direction: warm ivory grid-paper texture, dark text, serif display typography, restrained blue/orange accents only where they improve clarity, and skimmable content.
- Keep the first impression short and plain-language; use concise sections and measurable proof points to invite deeper reading.
- Do not use a dark developer/editor theme. Do not borrow Arpit Bhayani's identity or photo from the style reference.
- Avoid inventing claims, dates, course credentials, or project descriptions. Do not publish the phone number.
- Keep the current live website's visual design unless the user explicitly requests a redesign; content updates should reuse existing components and styles.

## Recorded design preferences

- Keep the site light, minimalist, calm, and easy to scan. Avoid bold or saturated color blocks, repeated explanations, crowded layouts, and large gaps between content.
- Navigation already identifies each page, so do not repeat its name as a large visible page heading. Keep a semantic heading for assistive technology and search engines.
- On the About page, keep the name followed by the Oracle Fusion Data Intelligence link and Bengaluru location. Do not restore the removed hero slogans, decade summary, or teammate recommendations preview; keep the bio and portfolio links.
- On the Testimonials page, reproduce recommendation wording exactly as it appears on LinkedIn and keep the requested order: Vikas, Praneeth, Karthik, Ritika, Madhuri. Make the cards flow responsively without awkward gaps.
- Put project outcomes and measurable impact with their relevant projects. Present academic milestones as separate bullets at the existing detail-text size.
- Keep the footer at the viewport bottom on short pages and after the content on longer pages. Make layouts adapt across desktop, laptop, tablet, and mobile widths.

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.
