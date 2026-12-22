# Console navigation

Every console page uses one condensed section-name rail instead of the browser's
visual scrollbar. The native bar is hidden with CSS; the rail is the only visible
scroll affordance, and it doubles as a jump list.

## Behaviour

- **Desktop:** a fixed vertical rail pinned to the right edge of the viewport.
- **Mobile:** a sticky horizontal condensed bar directly under the site header.
- The active label snaps to the section currently in view as the user scrolls.
- Clicking a label smooth-scrolls to its section; with reduced motion enabled,
  the scroll is instant.
- `console-shell` is the page wrapper; the content lives in
  `<main className="console-main">`.

## Page section map

Each rail item maps to one rendered `<ConsoleSection>` with the same `id` and
`label`. Order is significant.

| Page | Section `id` → `label` |
| --- | --- |
| `app/page.tsx` | `top` → `Home`, `profile` → `Profile`, `gateways` → `Explore`, `work` → `Work`, `lab` → `Lab`, `notes` → `Notes`, `contact` → `Contact` |
| `app/experience/page.tsx` | `intro` → `Intro`, `career` → `Career`, `education` → `Education`, `notes` → `Notes` |
| `app/homelab/page.tsx` | `intro` → `Overview`, `servers` → `Servers`, `hardware` → `Hardware`, `network` → `Network`, `services` → `Services`, `flow` → `Flow`, `notes` → `Notes`, `source` → `Source` |
| `app/homelab/[slug]/page.tsx` | `intro` → `Node`, `specs` → `Specs`, `runs` → `Workloads`, `exposed` → `Network`, `notes` → `Notes` |
| `app/projects/page.tsx` | `intro` → `Projects`, `flagship` → `Flagship`, `more` → `More`, `notes` → `Notes`, `all` → `GitHub` |

Every page includes `notes` → `Notes`.

## Verification and checks

Run from the repository root:

```sh
node scripts/verify-console-sections.mjs
npm run typecheck
npm run lint
npm run build
```

`verify-console-sections.mjs` reads the page source only (Node built-ins, no
dependencies). For each page it confirms the `SectionRail` import/render, parses
the `const sections = [...] as const satisfies readonly SectionRailItem[]`
block, compares its ids and labels in order against every `<ConsoleSection>`
tag, checks the required `notes`/`Notes` entry on both sides, and verifies the
`console-main` and `console-shell` markers. It prints `PASS <file>` or
`FAIL <file>: <reason>` per page, then `X/5 pages wired`, and exits non-zero on
any failure.
