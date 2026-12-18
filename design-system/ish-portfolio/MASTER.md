# Design System: Minimal Dark (Ish Portfolio)

Source of truth. Tokens live in `tokens.css`; live preview in `preview.html`.
Generated with ui-ux-pro-max (style: Minimalism & Swiss, dials: variance 2 / motion 2 / density 3), then adjusted by hand: the generated blue CTA and "scroll storytelling" pattern were dropped as too loud for this site.

## Principles
1. Content first. Chrome never competes with text.
2. One neutral ramp. Hierarchy through tone and size, not color or weight.
3. Hairlines, not shadows or thick rules.
4. Motion is quiet: nothing moves on hover; reveals rise 8px.
5. Sentence case everywhere. No all-caps, no engineering jargon labels.

## Audit summary (current site → target)
| Current | Target |
|---|---|
| Cream bg + 64px visible grid | `#0b0b0c`, flat, no pattern |
| 800-weight uppercase headings, up to 210px | 500 weight, sentence case, hero ≤72px, h2 ≤36px |
| 3px left bars, 2px hero rule, 1px black box borders | 1px `--color-border` hairlines |
| Card hover: −4px + 6px hard shadow | Border/background tone shift, 250ms |
| `SECT: A-02 // NET:`, `SCROLL_DOWN`, BOM `L1` refs | Removed; plain headings |
| Green accent `#0b6b2f` | Neutral; `#9db4ff` for focus/link-hover only |
| Contact row inverts to solid fill | Muted → bright text tone shift |
| Weights 400/500/700/800, tracking .04–.14em | Weights 400/500, tracking only on display (-.03em) |
| Color portrait | Grayscale portrait, slight opacity |
| `theme-color` #f3f2ee, green favicon | `#0b0b0c`, monochrome favicon |

Keep: semantic landmarks, skip link, `:focus-visible`, `prefers-reduced-motion`, 44px targets, Inter, `content.js` content model.

## Color
| Token | Value | Contrast on bg |
|---|---|---|
| `--color-bg` | `#0b0b0c` | — |
| `--color-surface` | `#111113` | — |
| `--color-surface-2` | `#17171a` | — |
| `--color-border` | `#1f1f23` | — |
| `--color-border-strong` | `#2c2c31` | — |
| `--color-text-faint` | `#8a8a93` | 5.7:1 (meta, dates; ≥12px only) |
| `--color-text-muted` | `#a6a6ae` | 8.1:1 (secondary body) |
| `--color-text` | `#ededee` | 16.8:1 |
| `--color-heading` | `#fafafa` | 18.8:1 |
| `--color-focus` | `#9db4ff` | 9.7:1 |

## Typography
Headings: Newsreader 400 (`--font-display`), tracking -.01em; a heading can fade from `--color-heading` to `--color-text-faint` mid-phrase for an editorial two-tone. Eyebrow/meta labels: Inter 12px all-caps, tracking .08em. Body: Inter 400 and 500 only. Scale: 12 / 14 / 16 / 18 / 24 / 28–36 / 40–72px. Body line-height 1.7, headings 1.1, measure 62ch. Tracking -.03em on h1/h2 only.

## Spacing / shape / motion
- 4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Container 960px; gutter clamp(20px, 5vw, 48px); section padding 96–128px (64px mobile).
- Radius 6 controls / 10 cards / 14 containers. No shadows.
- Durations 150 / 250 / 400ms, ease `cubic-bezier(.2,0,0,1)`. All collapse to 0 under reduced motion.

## Components
- **Button**: 44px min height, 6px radius. Primary = light fill on dark; secondary = hairline outline; ghost = text.
- **Chip**: pill, hairline, 12px muted text.
- **Card**: surface fill, hairline, 10px radius; hover shifts border + bg only.
- **List row**: 52px, top hairline, label left / value right, value brightens on hover.
- **Job row**: 180px date column + content, hairline divider.
- **Nav**: sticky, 56px, translucent bg with blur, muted links brighten on hover.

## Rules for implementation
- Use semantic tokens only in components; never raw hex/px.
- Focus ring: 2px `--color-focus`, 3px offset, never removed.
- Faint text is for metadata ≥12px only.
- Add an `<meta name="theme-color" content="#0b0b0c">` and `color-scheme: dark`.

## Pre-delivery checklist
- [ ] No emoji icons (inline SVG if icons are added)
- [ ] All clickable elements have hover + focus states, `cursor: pointer`
- [ ] Contrast ≥4.5:1 for all text
- [ ] Reduced motion honored
- [ ] Checked at 375 / 768 / 1024 / 1440px
- [ ] No horizontal scroll on mobile
