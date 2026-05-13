# FinTrack README.md — Design Spec
**Date:** 2026-05-13  
**Project:** Personal Finance Tracker  
**Author:** Devanshu Prakash Patil

---

## Goal

Replace the plain README.md with a visually striking, animated document that matches the app's B&W 2026 glassmorphism identity. No screenshot available — animations and SVG art carry the visual weight.

---

## Design Decisions

| Decision | Choice | Reason |
|----------|--------|--------|
| Overall style | Dramatic & Branded | Mirrors the app's B&W glassmorphism identity |
| Animation type | Shimmer + Gradient Flow | Continuous premium motion; works via SVG `@keyframes` |
| Layout | Split header | Title left, animated chart art right — no screenshot needed |
| Hosting | Local SVG files in `/assets/` | No external services; animations work on GitHub via `<img src="*.svg">` |

---

## Structure

### 1. Header (Split Layout)
- **Left column**: Animated shimmer `FINTRACK` title + flowing gradient divider line + tagline + tech badge row
- **Right column**: Animated SVG chart art — pulsing weekly bar chart + spinning donut ring

Implemented as a single wide SVG file: `assets/banner.svg`  
Referenced in README as `<img src="assets/banner.svg" width="100%">`

### 2. Stat Cards Row
Four cards in a 2×2 table layout (GitHub-compatible):
- 12 Features · 4 JS Modules · 0 Dependencies · ∞ Local Storage

Implemented as a single SVG file: `assets/stats.svg`

### 3. Features Section
Section label (`<!-- FEATURES -->` heading) + 12 feature pills in a wrapped inline list. Each pill uses an emoji + label. No SVG needed — pure markdown.

### 4. Tech Stack
Standard markdown table: Technology | Usage. 6 rows.

### 5. Quick Start
Fenced code block with 3 setup options (Python, Node, VS Code Live Server). Brief note that ES modules require HTTP server.

### 6. Project Structure
Fenced plain-text file tree — top 2 levels only (root files + `css/` and `js/` contents, `docs/` collapsed).

### 7. Evaluation Coverage
Markdown table mapping criteria to implementation details (kept from original README — important for graders).

### 8. Footer
Centered text: `Made with ♥ by Devanshu Prakash Patil · 2026 · B&W Edition`

---

## Animation Implementation

GitHub renders CSS `@keyframes` animations inside SVG files when they are embedded via `<img>` tags. All animations live inside SVG files committed to the repo.

### `assets/banner.svg`
```
Width: 800px, Height: 160px
Left zone (560px): shimmer FINTRACK title, flow-line divider, tagline, badge row
Right zone (220px): 7 pulsing bars (staggered delays) + spinning donut ring
Background: #0d1117 (GitHub dark)
Border: 1px solid #21262d, border-radius: 12px
```

**Shimmer effect**: `<linearGradient>` with `<animate>` on `x1`/`x2` attributes, sweeping left-to-right continuously. No `<foreignObject>` — use SVG `<text>` with `fill="url(#shimmerGrad)"`.

**Bar pulse**: Each bar `<rect>` uses `<animate attributeName="opacity">` with staggered `begin` values.

**Donut spin**: `<animateTransform type="rotate">` on the arc `<path>`.

**Flow line**: Gradient `x1/x2` animated left-to-right continuously.

### `assets/stats.svg`
```
Width: 800px, Height: 80px
4 equal cards, fade-in with staggered opacity animation
Background per card: rgba(255,255,255,0.03) on #0d1117
```

---

## Files to Create/Modify

| File | Action |
|------|--------|
| `README.md` | Full rewrite |
| `assets/banner.svg` | New — animated header |
| `assets/stats.svg` | New — animated stat cards |

---

## Constraints

- GitHub sanitizes inline `<style>` in HTML blocks inside `.md` — all CSS must live inside SVG files
- GitHub renders SVG `@keyframes` only when SVG is in an `<img>` tag, not inline
- No `<foreignObject>` with HTML — GitHub strips it; use SVG `<text>` elements only
- Shimmer on text: use a `<linearGradient>` with animated stops or an `<animate>` on gradient `x1/x2`
- Table layout (not CSS grid) for side-by-side elements in README
