# Mfalme·0 Implementation Plan

Based on Design Brief v3.2 — Industrial Editorial × Digital Engineering Laboratory

---

## Phase 1: Foundation (Week 1-2)

### 1.1 Design Tokens & Colourway System
- [ ] Create `tokens.css` with mode × colourway CSS custom properties (per Section 3.4.3)
- [ ] Define TypeScript types for `Mode`, `Colourway`, `ThemeConfig`
- [ ] Create colourway definitions data file (single source of truth)
- [ ] Update Tailwind config to use semantic CSS variables
- [ ] Verify all 12 mode × colourway combinations pass WCAG 2.2 AA contrast

### 1.2 Theme Provider & Context
- [ ] Create `ColourwayProvider` React context
- [ ] Implement `useTheme` hook with `{ mode, colourway, setMode, setColourway }`
- [ ] Add localStorage persistence with try/catch wrapper
- [ ] Add inline `<head>` script for no-flash theme application
- [ ] Update `<meta name="theme-color">` on mode change
- [ ] Respect `prefers-color-scheme` and `forced-colors: active`

### 1.3 Motion Foundation
- [ ] Remove framer-motion dependency
- [ ] Install `motion` (Motion for React)
- [ ] Create motion tokens in `lib/motion.ts` matching CSS tokens
- [ ] Create base animation utilities (fade, slide, scale, stagger)

### 1.4 Layout Primitives & Typography
- [ ] Create `PageContainer`, `Section`, `SplitLayout`, `FullBleedSection`, `EditorialGrid`, `StickyAside`
- [ ] Implement fluid typography with `clamp()` per Section 4
- [ ] Create heading, body, caption, metadata text components
- [ ] Set up Geist Sans/Inter + IBM Plex Mono fonts

### 1.5 Navigation & Footer
- [ ] Create `SiteNavigation` with new IA: Home · Engineering · Lab · Play · Journal · About
- [ ] Create `MobileNavigation` drawer
- [ ] Create `ThemeToggle` button (opens ThemePanel)
- [ ] Create `NavigationIndicator` with `layoutId`
- [ ] Create site footer with contact links

---

## Phase 2: Homepage (Week 2-3)

### 2.1 Hero Section
- [ ] Split composition: typography + visual collage
- [ ] Headline: "I build systems, explore technology and enjoy figuring out how things work."
- [ ] Primary CTA: "Explore my work" → /engineering
- [ ] Secondary CTA: "Enter the lab" → /lab
- [ ] Real imagery: workstation, hardware, homelab, architecture fragment, gameplay capture

### 2.2 Identity Strip
- [ ] 5 compact cards: Engineering, Infrastructure, Intelligence, Play, Exploration
- [ ] Each links to relevant section

### 2.3 Selected Work
- [ ] Real project cards with: what, why, technical interest, status
- [ ] Candidates: ATLAS, NEXUS, Business Systems, Homelab, Esports Operations

### 2.4 Laboratory Preview
- [ ] Homelab architecture, hardware, local AI, networking, monitoring
- [ ] Real diagrams and images only

### 2.5 Play Section Preview
- [ ] Large showcase (setup photo or gameplay capture)
- [ ] Compact Shelf preview with favourites across categories
- [ ] Link to full Play page

### 2.6 Journal Preview
- [ ] Recent writing across categories

### 2.7 Closing
- [ ] Contact CTAs: Email, GitHub, LinkedIn, Blog

---

## Phase 3: Core Content Pages (Week 3-5)

### 3.1 Engineering (`/engineering`)
- [ ] Introduction, selected projects, backend, distributed systems, cloud/infra, architecture decisions, case studies
- [ ] Real engineering detail on each project page

### 3.2 Laboratory (`/lab`)
- [ ] Homelab overview, server inventory, network architecture, storage, self-hosted apps, monitoring, automation, hardware experiments
- [ ] Interactive: topology explorer, expandable hardware details, network diagrams

### 3.3 Play (`/play`)
- [ ] Overview: gaming/hardware/fandom connection to engineering mindset
- [ ] Setup: verified specs only
- [ ] Games: 5 known favourites with personal impressions
- [ ] The Shelf: anime, cartoons, comics, webtoons with filtering
- [ ] Performance: real observations only
- [ ] Esports Operations: LAN events, gaming infrastructure
- [ ] Gallery: full-width responsive with lightbox

### 3.4 About (`/about`)
- [ ] Person behind the work: intro, philosophy, interests, homelab, leadership, current explorations

### 3.5 Résumé (`/resume`)
- [ ] Experience, skills, projects, leadership, education, downloadable PDF

### 3.6 Contact (`/contact`)
- [ ] Email, LinkedIn, GitHub, socials, collaboration invitation

### 3.7 404 Page
- [ ] Personality moment, link home, no franchise imagery

---

## Phase 4: Interactive Experiences (Week 5-7)

### 4.1 ThemePanel
- [ ] Mode control (Dark, Light, System)
- [ ] 6 colourway swatches as radiogroup
- [ ] Arrow-key navigation, visible names
- [ ] Shared `layoutId="swatch-ring"` with 160-220ms glide
- [ ] AnimatePresence open/close (250-350ms)
- [ ] Escape dismiss, focus return
- [ ] Mobile: bottom sheet
- [ ] Reduced motion: drop ring glide and panel transition

### 4.2 Shelf (Full Implementation)
- [ ] `ShelfList`, `ShelfItem`, `ShelfFilters`, `TitleCard`, `FavouritesRow`, `CategoryTag`
- [ ] Dense typographic list on desktop, 2-col on mobile
- [ ] Filters by category and tag
- [ ] Favourites row with personal notes
- [ ] Hover/focus image reveal (not required for understanding)
- [ ] Keyboard operable, screen reader announced

### 4.3 Architecture & Hardware Explorers
- [ ] Interactive topology explorer for Lab
- [ ] Expandable hardware detail cards
- [ ] Network diagrams with SVG + CSS variables

### 4.4 Gaming Gallery & Lightbox
- [ ] Full-width responsive gallery
- [ ] Lazy-loaded, correct aspect ratios
- [ ] Lightbox with keyboard navigation

### 4.5 Project Transitions
- [ ] Page transitions with Motion for React
- [ ] Shared element transitions where appropriate

---

## Phase 5: Editorial & Refinement (Week 7-8)

### 5.1 Journal (`/journal` or `/blog`)
- [ ] Categories: Engineering, Infrastructure, AI, Hardware, Gaming, Esports, Personal
- [ ] Reading time, date, TOC, code highlighting, galleries, related articles

### 5.2 Research (`/research`)
- [ ] Experiments with: Question, Hypothesis, Setup, Method, Observations, Conclusion
- [ ] Clear separation from production

### 5.3 Search & Filtering
- [ ] Global search across content
- [ ] Filterable indexes

### 5.4 Responsive Refinements
- [ ] Test at 320, 390, 768, 1024, 1440, 1920, 4K
- [ ] Container queries where appropriate

### 5.5 Accessibility Review
- [ ] WCAG 2.2 AA across all 12 theme combinations
- [ ] Keyboard navigation everywhere
- [ ] Screen reader testing
- [ ] Focus visibility
- [ ] Reduced motion support

### 5.6 Performance
- [ ] Optimize fonts, images, bundles
- [ ] Lazy load below fold
- [ ] Minimal layout shift

---

## Content Migration Checklist

### From Current Site → New IA
| Current | New Location |
|---------|--------------|
| `/work` → `/engineering` | Engineering overview + case studies |
| `/case-studies/*` → `/engineering/*` | Project detail pages |
| `/homelab` → `/lab` | Laboratory overview |
| `/homelab/*` → `/lab/nodes/*` | Node detail pages |
| `/setup` → `/play/setup` | Gaming setup |
| `/setup/*` → `/play/setup/*` | Device detail pages |
| `/blog` → `/journal` | Journal index |
| `/guides/*` → `/journal/*` or `/research/*` | Articles/experiments |
| `/operations` → `/engineering/operations` | Operations subsection |
| `/research` → `/research` | Research index |
| `/ai-automation` → `/engineering/ai` | AI subsection |
| `/software-engineering` → `/engineering/backend` | Backend subsection |
| `/infrastructure` → `/engineering/infrastructure` | Infra subsection |
| `/about` → `/about` | Keep |
| `/contact` → `/contact` | Keep |
| `/hire` → remove or merge into `/contact` | |
| `/services/*` → remove (not in brief) | |
| `/pc-*` → `/play/setup` or remove | |
| `/gaming-pcs` → `/play/setup` | |
| `/LAN` → `/play/esports` | |
| `/tools/*` → remove or `/lab/tools` | |

---

## New Data Schemas to Create

### `lib/games.ts`
```ts
type Game = {
  slug: string;
  title: string;
  genre: string;
  image?: { src: string; alt: string; credit: "own" };
  impression?: string;
  status?: "playing" | "completed" | "on-hold";
  tags?: string[];
};
```

### `lib/shelf.ts`
```ts
type ShelfEntry = {
  slug: string;
  title: string;
  category: "anime" | "cartoon" | "comic" | "webtoon" | "game";
  tags?: string[];
  note?: string;
  favourite?: boolean;
  image?: { src: string; alt: string; credit: "own" | "licensed" };
  related?: string[];
};
```

### `lib/colourways.ts`
```ts
type Colourway = "ember" | "crimson" | "cobalt" | "verdant" | "solar" | "violet";
type Mode = "dark" | "light" | "system";

const colourwayDefinitions = {
  ember: { label: "Ember", dark: { accent: "#F07835", accentHover: "#FF9152" }, light: { accent: "#D65E25", accentHover: "#B94D1C" } },
  crimson: { label: "Crimson", dark: { accent: "#E5484D", accentHover: "#FF6B70" }, light: { accent: "#B3202F", accentHover: "#8F1824" } },
  cobalt: { label: "Cobalt", dark: { accent: "#5B8DEF", accentHover: "#7FA6F5" }, light: { accent: "#2F63C4", accentHover: "#244F9E" } },
  verdant: { label: "Verdant", dark: { accent: "#8FCB5A", accentHover: "#A8DB78" }, light: { accent: "#3F7D2A", accentHover: "#2F6320" } },
  solar: { label: "Solar", dark: { accent: "#F2C53D", accentHover: "#FFD65E" }, light: { accent: "#8A6A00", accentHover: "#6B5200" } },
  violet: { label: "Violet", dark: { accent: "#A5A0E8", accentHover: "#BDB9F2" }, light: { accent: "#625DAA", accentHover: "#4D4989" } },
};
```

---

## Acceptance Criteria (from Brief Section 16)

- [ ] First-time visitor understands "software engineer" within 5 seconds
- [ ] Play feels personal but never overtakes Engineering on homepage
- [ ] No fabricated numbers, specs, or statuses anywhere
- [ ] No unlicensed franchise artwork or quotes
- [ ] Shelf looks complete with zero images
- [ ] All 12 mode × colourway combinations pass contrast checks
- [ ] No flash of wrong theme on load, selections persist
- [ ] Colourways change only accent family; status colours and Play accent fixed
- [ ] No franchise names/logos/characters in theme UI
- [ ] Content entries never tinted by colourway
- [ ] Reduced-motion mode removes non-essential movement
- [ ] Structured data drives all lists; adding content needs no layout code

---

## Owner Inputs Needed (from Brief Section 17)

1. Real hardware specifications for gaming machine and homelab
2. Own photographs: setup, workstation, homelab, events
3. Own gameplay screenshots for 5 games
4. One-line personal notes for favourites (optional)
5. Which games currently being played
6. Confirmation of exact titles: *The Greatest Estate Developer*, *Gurren Lagann*, *Dexter's Laboratory*
7. Esports/LAN event details for public sharing
8. Favourites per category for homepage Shelf preview
9. Default colourway (Ember unless otherwise specified)
10. Contrast verification results for all 12 combinations (if tested)