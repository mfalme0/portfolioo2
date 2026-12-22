# AI-Slop Research Notes (2025–2026)

**Purpose:** Practical guidance for making a personal developer portfolio feel human, authored, and specific — not machine-smoothed "AI slop."

**Project context:** A portfolio with two deliberate themed styles: (A) dark "secret-agency / corporate conspiracy" and (B) light "flat bright cartoon."
**Date:** 2026-12-18

## What "AI slop" means in web UI (working definition)

"AI slop" is not "made with AI." It's the *recognizable average* that generative tools converge on when prompted vaguely: safe composition, generic copy, decorative filler, and component choices that signal "template" rather than "someone decided this." It feels frictionless but forgettable because nothing bears the trace of a real person, a real project, or a real point of view.

The antidote is not maximalism or anti-design for its own sake. It's **specificity**: deliberate form tied to function, real content, and a few opinionated choices carried consistently.

## Sources consulted

| Source | Why it matters | URL |
|---|---|---|
| Karri Saarinen (Linear), "Design for the AI age" (2025) | Argues AI pushes toward generic chat/forms; designers must give AI/function a deliberate "workbench" (form/context) instead of defaulting to generic containers. Useful framing: form follows function, but specificity creates trust. | https://linear.app/now/design-for-the-ai-age |
| David Bryant Copeland, "Brutalist Web Design" (2024, still current) | A counterweight to decorative sameness: content-first, honest affordances, performance, no deception. Good "truth to materials" lens for portfolios. | https://brutalist-web.design/ |
| Anthony Hobday, "Visual design rules you can safely follow every time" | Concrete, testable visual rules (contrast, spacing, type scale, alignment, shadows, borders, nesting). Great for avoiding the "almost right" AI look. | https://anthonyhobday.com/sideprojects/saferules/ |
| Vercel, "Design Engineering at Vercel" (2024) | How polished, human-feeling product UI is actually made: tight design+build iteration, details (motion, a11y, perf, input modes), "iterate to greatness" over generic perfection. | https://vercel.com/blog/design-engineering-at-vercel |
| Laws of UX (Jon Yablonski) | Reminder that clarity beats novelty: aesthetic-usability effect is real, but cognitive load, Hick's/Jakob's, and consistency still govern comprehension. | https://lawsofux.com/ |
| Awwwards portfolio collection (reference scan) | Live market reference for portfolio patterns; useful to see both strong authored work and the sea of sameness to avoid. | https://www.awwwards.com/websites/portfolio/ |
| Google Fonts, "A checklist for choosing type" | Practical type-selection discipline (purpose, voice, readability, pairing restraint) to avoid default-font sameness. | https://fonts.google.com/knowledge/choosing_type/a_checklist_for_choosing_type |

> Note: Web search endpoints were unavailable in this session, so notes synthesize the fetched sources above with established 2025–2026 "AI slop" critiques common in design discourse (generic SaaS layouts, purple-gradient/glassmorphism defaults, stock-icon feature grids, hollow copy). Rules are framed to be verifiable in implementation.

## The "AI slop" smell test (common tells)

- **Layout:** Hero + 3 equal cards + 3-step "How it works" + testimonial carousel + CTA banner + fat footer. Everything centered, nothing opinionated.
- **Typography:** Default Inter/Roboto/system stack, timid size contrast, uniform font weights, safe line lengths ignored.
- **Color:** Purple/indigo-to-blue gradient on white, or generic dark glassmorphism; neon accent with no semantic role.
- **Surfaces:** Over-rounded cards (`rounded-2xl` everywhere), soft shadow haze, gradient borders, "glass" panels used as decoration.
- **Icons/imagery:** Abstract 3D blobs, generic line icons for every bullet, stock "diverse team smiling at laptop" energy, no real screenshots/artifacts.
- **Copy:** "Unlock", "supercharge", "seamlessly", "crafting digital experiences", "passionate developer", "leveraging cutting-edge solutions." Says nothing a hundred other portfolios couldn't say.
- **Motion:** Same fade-up-on-scroll on every section; parallax/blur for spectacle, not meaning.
- **Credibility:** Fake-feeling metrics, generic testimonials, logo-soup social proof with no context.

## 14 concrete rules (apply to both themes)

### 1. Lead with proof, not a tagline
- **Do:** Make the first meaningful thing a real artifact: a project, a screenshot, a shipped link, a case note, a weird constraint you solved.
- **Don't:** Open with "Hi, I'm X, a passionate developer crafting delightful digital experiences."
- **Theme mapping:** *Secret-agency* = a redacted case file / mission record with real project names and outcomes. *Cartoon* = a "toy box" of actual builds with playful labels, not generic "My Work" cards.

### 2. Write copy that only you could have written
- **Rule:** Every headline/intro sentence must contain a concrete detail (a domain, a tool choice, a constraint, a number, a taste, a failure). If it could sit on any dev's site, rewrite it.
- **Ban list (unless earned):** passionate, innovative, seamless, cutting-edge, elevate, unlock, supercharge, leverage, robust, scalable solutions, digital experiences.
- **Test:** Read the hero aloud. Does it sound like a person or a landing-page generator?

### 3. Pick a type voice and commit to it (no default stacks)
- **Do:** Choose 1–2 typefaces with character that match the theme; define a clear scale (e.g., display / heading / body / mono label) and use it consistently. Keep body >= 16px and ~60–80ch line length (Hobday).
- **Don't:** Default to Inter/Roboto/Arial/system-ui with timid size jumps. Don't use more than 2 families (Hobday).
- **Theme mapping:** *Secret-agency* = a sharp grotesk or utilitarian sans + a monospace for "classified"/metadata labels; tight tracking on big display, generous on small. *Cartoon* = a chunky, friendly display for headings + a highly readable rounded/humanist body; keep it legible, not novelty-font-for-everything.

### 4. Use color as meaning, not decoration
- **Do:** Give each color a job (background, surface, text, accent, danger/stamp). Saturate neutrals slightly toward the theme hue (Hobday). Use near-black/near-white, not pure #000/#fff (Hobday).
- **Don't:** Slap a purple/teal gradient on everything. Don't use accent color on non-interactive decoration.
- **Theme mapping:** *Secret-agency* = charcoal/ink base, paper/manila or cool off-white text, ONE signal accent (e.g., red stamp or amber highlighter) used sparingly for actions/"classified" marks. *Cartoon* = bright flat primaries with strong outlines; limit the palette (3–4 colors + ink) so it feels like a cartoon world, not confetti.

### 5. Design a spacing/layout system, not a pile of cards
- **Do:** Use a consistent spacing scale (e.g., 4/8px multiples) and align everything to something (Hobday). Vary section rhythm so the page has a narrative pace.
- **Don't:** Default to identical `card / gap-6 / rounded-2xl` grids for every section. Avoid the cookie-cutter "3 feature cards" row unless the content truly is three equivalent things.
- **Theme mapping:** *Secret-agency* = dossier/grid layout with columns, rules, stamps, and "file" groupings; asymmetry used deliberately. *Cartoon* = sticker/panel layout with chunky borders and playful offsets, but still on a consistent spacing scale.

### 6. Make surfaces/materials honest and theme-specific
- **Do:** Let the visual material match the metaphor. Borders/dividers should have clear contrast; nest corner radii properly (Hobday). Prefer one depth technique and stick to it (Hobday).
- **Don't:** Use glassmorphism, soft neumorphic shadows, or gradient borders as a default "premium" finish. Don't mix depth techniques.
- **Theme mapping:** *Secret-agency* = flat paper/film surfaces, hairline rules, stamped labels, no gummy shadows; "classified" redaction bars are a motif, not a blur filter. *Cartoon* = hard offset shadow or thick outline (sticker/comic), flat fills, no blurry "AI glow."

### 7. Use real imagery/artifacts; kill generic icon soup
- **Do:** Show real project screenshots, code snippets, diagrams, commit artifacts, or custom illustrations that carry information. If an icon is used, it must clarify (not decorate).
- **Don't:** Add a line-icon to every bullet. No abstract 3D blob heroes, no generic "orbiting tech logos" sphere unless it's your actual work.
- **Theme mapping:** *Secret-agency* = "evidence" imagery: cropped screenshots, file tabs, stamps, maps/redaction marks tied to real projects. *Cartoon* = hand-drawn/flat custom doodles or mascots with consistent stroke/fill rules; each illustration should label something real.

### 8. Motion must communicate, not just decorate
- **Do:** Animate state changes, hierarchy, and feedback (enter/exit, hover/focus, progress). Keep durations/easing consistent; respect `prefers-reduced-motion`. One signature motion per theme is enough.
- **Don't:** Apply the same fade-up-on-scroll to every block. No gratuitous parallax/blur/cursor trails that slow the page or obscure content.
- **Theme mapping:** *Secret-agency* = crisp "declassify/reveal" transitions, typewriter-ish label reveals (subtle, optional), snappy dossier open/close; no bouncy easing. *Cartoon* = bouncy/squash-and-stretch micro-interactions on buttons/stickers, playful hover pops; still fast and interruptible.

### 9. Make interaction states and affordances obvious
- **Do:** Links look like links; buttons look like buttons (Brutalist rule). Define hover/focus/active/disabled/visited states. Keep touch targets generous (Fitts's Law).
- **Don't:** Hide clickability behind plain text or card-only click regions with no affordance. Don't rely on color alone.
- **Theme mapping:** *Secret-agency* = underlined/marked links, button styling that reads like "action/authorize," visible focus rings (high-contrast). *Cartoon* = chunky buttons with pressed state (offset-shadow collapses), obvious hover lift/pop, thick focus outline.

### 10. Structure content like a narrative, not a SaaS funnel
- **Do:** Give the page a point of view and a reading order: who you are (concretely) -> proof of work -> how you think -> how to contact. Each section earns its place.
- **Don't:** Copy the startup funnel (hero, logos, features, testimonials, pricing-style CTA, FAQ) for a personal portfolio.
- **Theme mapping:** *Secret-agency* = "case file" sequence (identity -> missions/cases -> methods/tools -> secure contact). *Cartoon* = "episodes/levels" or "collectible cards" sequence with clear labels; playful, but navigable.

### 11. Show personality in the details (the "one human thing")
- **Do:** Include 1–2 authored details a generator wouldn't invent: a specific opinion, a side project with a story, a handwritten note/doodle, a quirky but usable interaction, a real photo/avatar treatment, a "currently" status.
- **Don't:** Fake personality with random emoji, quirky gradients, or "made with <3" alone.
- **Theme mapping:** *Secret-agency* = redacted-aside jokes that reveal on interaction, a "clearance level" gag tied to real skills, a fake form number that is actually an easter egg. *Cartoon* = a small mascot/character with consistent behavior, hand-drawn arrows/notes, playful empty states.

### 12. Treat performance and accessibility as part of the aesthetic
- **Do:** Fast load, stable layout, semantic HTML, keyboard navigation, contrast that passes WCAG AA, alt text, reduced-motion support. Performance is a feature (Brutalist) and a design-engineering concern (Vercel).
- **Don't:** Ship heavy 3D/blur/video effects that hurt LCP/INP or make text unreadable. "Cool" that breaks reading is not cool.
- **Theme mapping:** Both themes: use CSS/SVG for motifs (stamps, stickers, outlines) over heavy images; keep fonts subsetted; avoid autoplay-heavy media.

### 13. Footer/contact: make it useful and human
- **Do:** Clear contact paths (email, GitHub, LinkedIn/resume), a small personal sign-off, timezone/location if relevant for work, and maybe one genuine "last updated / built with" note.
- **Don't:** End with a giant generic CTA ("Let's build something amazing together!") + 4 columns of filler links + social icon row copied from a template.
- **Theme mapping:** *Secret-agency* = "secure channel / drop a message" with plain, working contact links and a small classified stamp. *Cartoon* = friendly "say hi" panel with a clear button and a playful but readable sign-off.

### 14. Be consistent inside the theme (the anti-slop superpower)
- **Do:** Write down the theme's rules (palette roles, type scale, border/shadow style, motion easing, copy voice) and apply them everywhere. Consistency makes even a bold theme feel authored.
- **Don't:** Mix metaphors (secret-agency page with bubbly pastel gradients and generic SaaS cards; cartoon page with glassmorphism and corporate jargon).
- **Test:** For any new component, ask: "would this exist in this world?" If not, redesign it.

## Portfolio-specific checklist (quick pass)

- [ ] Hero states a real specialty + shows real work within one scroll.
- [ ] At least 2 projects include context: problem, what you did, outcome/link.
- [ ] No generic 3-card "services" grid.
- [ ] No purple-gradient-on-white default palette.
- [ ] No decorative icon-per-bullet.
- [ ] Type has visible hierarchy and character.
- [ ] Every interactive element has hover/focus/active states.
- [ ] Motion respects `prefers-reduced-motion`.
- [ ] Copy contains no "passionate/seamless/unlock" filler.
- [ ] Footer gives a direct, human way to reach you.

## How to use this in this project

1. **Pick the theme's "materials" first** (type, palette roles, surface style, motion voice) and document them as tokens.
2. **Draft real content before polishing layout** — real project names/outcomes force specific design decisions (Brutalist "content is the material").
3. **Design the signature components** for each theme (agency: dossier card, stamp, redaction bar, file tab; cartoon: sticker card, chunky button, speech/tag label, mascot note).
4. **Run the smell test** against the checklist above before calling a section "done."
5. **Review like a design engineer** (Vercel model): iterate on the live build, not just mockups; verify keyboard, touch, contrast, and performance.
