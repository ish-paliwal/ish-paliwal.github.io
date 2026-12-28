# Design System: Midnight Oscilloscope (Ish Portfolio)

Source of truth. Tokens live in `tokens.css`; components live in `../../styles.css`; live preview in `preview.html` (it loads both, so it shows what the site shows).

## Principles
1. Content first. The background and glows stay quiet enough that text never competes with them.
2. Midnight blue-green surfaces, cool slate text, one teal accent.
3. Teal means something: interactive elements, highlights, hover states and small metadata. Not body copy or headings.
4. Hairline borders. The only glows are card hover, the cursor spotlight on card borders and the portrait ring.
5. Motion is quiet: hover changes color, border and glow; only clickable cards grow, by 3%. Reveals rise 8px.

## Color
| Token | Value | Contrast on `--color-bg` | Use |
|---|---|---|---|
| `--color-bg` | `#040b0e` | — | Page base |
| `--color-heading` | `#f0fdfa` | 19.0:1 | Name, headings |
| `--color-text` | `#cbd5e1` | 13.4:1 | Body |
| `--color-text-muted` | `#94a3b8` | 7.7:1 | Secondary copy |
| `--color-text-faint` | `#8493aa` | 6.4:1 | Low-priority labels |
| `--color-accent` | `#2dd4bf` | 10.6:1 | Links, hover, focus, metadata |
| `--color-on-accent` | `#042f2e` | 7.8:1 on accent | Text on the primary button |
| `--color-chip-text` | `#b5e4de` | 14.3:1 | Tags |

| Surface token | Value |
|---|---|
| `--color-surface` (glass card) | `rgba(8,22,29,.55)` + 8px blur |
| `--color-surface-2` (hover tint) | `rgba(45,212,191,.1)` |
| `--color-border` | `rgba(94,234,212,.14)` |
| `--color-border-strong` (hover) | `rgba(45,212,191,.45)` |
| `--color-border-button` | `rgba(45,212,191,.5)` |
| `--color-nav` | `rgba(4,11,14,.75)` + 10px blur |
| `--color-menu` (phone menu) | `#061218`, solid so page text never shows through |
| `--color-chip` / `--color-chip-border` | `rgba(15,35,42,.7)` / `rgba(94,234,212,.2)` |

## Background
`body::before`, fixed, `z-index: -1`, no pointer events. Layers from top to bottom:
1. 1px grid, `--color-grid` `rgba(94,234,212,.04)`, every 36px (`--grid-size`).
2. Teal glow `rgba(20,184,166,.14)`, upper left.
3. Slate blue glow `rgba(15,76,129,.18)`, right side.
4. Vertical gradient `#06151b` → `#040a0e` → `#030709`.

## Typography
- Headings: Newsreader 400 (`--font-display`), tracking -.01em.
- Body: Inter 400 and 500.
- Labels (eyebrow, dates, card meta, chips, skill group titles): `--font-mono` (JetBrains Mono or Fira Code if installed, else the system monospace). Mono is for labels only.
- Scale: 12 / 14 / 16 / 18 / 24 / 28–44 / 40–72px. Body line-height 1.7, headings 1.1, measure 62ch.

## Spacing / shape / motion
- **Site scale**: `--root-size` sets the root font size: 16px up to about 940px wide, 21px at 1536px, 26px at most. Sizes are in rem so the whole site grows in proportion; use rem, not px, for new sizes. Hairlines, focus rings, blur, glows and the background grid stay in px. The px figures in this file are at the 16px base.
- 4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Container 60rem (960px at base, about 1263px at 1536px wide); gutter clamp(1.25rem, 5vw, 3rem); section padding 96px (64px mobile).
- Radius 6 controls / 10 cards / 14 containers.
- `--glow-card`: `0 0 24px rgba(45,212,191,.08)`. Portrait: 1.5px teal ring + `0 0 36px rgba(45,212,191,.18)`.
- Durations: 150ms color/border, 200ms card hover, 400ms scroll reveal. Ease `cubic-bezier(.2,0,0,1)`. All collapse to 0 under reduced motion.

## Components
- **Button**: 44px min height, 6px radius. Primary = solid teal, dark text, brightens on hover. Secondary = teal outline, faint teal fill on hover. Ghost = text, teal on hover.
- **Chip**: pill, dark translucent fill, muted teal border, mono 12px. A tag too long for its box wraps.
- **Card** (project category, project, skill group): glass surface, hairline; hover brightens the border and adds the glow. Clickable cards also scale to 1.03 (off for touch and reduced motion). Home page category cards stack, then sit three across from 960px with 1.3rem titles.
- **Cursor spotlight**: white glow that follows the mouse along the borders of cards and skill groups, never the inside. Targets are listed at the top of `spotlight.js`; look is set by `--color-spotlight`, `--spotlight-size` and `--spotlight-width`. Off for touch and reduced motion.
- **List row**: 52px, top hairline, label left / value right, value turns teal on hover.
- **Job row**: 180px date column + content, hairline divider.
- **Nav**: sticky, 56px, frosted; links turn teal on hover.
- **Icon**: chip outline in teal with pale teal pins on `#040b0e`.

## Rules for implementation
- Use semantic tokens in components. The background and glow colors in `body::before` are the one place raw values appear.
- Focus ring: 2px `--color-focus`, 3px offset, never removed.
- `theme-color` is `#040b0e` with `color-scheme: dark`.

## Pre-delivery checklist
- [ ] No emoji icons (inline SVG if icons are added)
- [ ] All clickable elements have hover + focus states, `cursor: pointer`
- [ ] Contrast ≥4.5:1 for all text
- [ ] Reduced motion honored
- [ ] Checked at 375 / 768 / 1024 / 1536 / 1920px
- [ ] No horizontal scroll on mobile
