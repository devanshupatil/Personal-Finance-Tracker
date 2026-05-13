# FinTrack Animated README — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the plain README.md with a beautiful animated B&W branded README using two committed SVG files for GitHub-rendered animations.

**Architecture:** All animations live inside SVG files (`assets/banner.svg`, `assets/stats.svg`) committed to the repo. GitHub renders CSS/SMIL animations inside SVG files when referenced via `<img>` tags. The README uses `<div align="center"><img src="assets/...svg" width="100%"/></div>` for each animated block, then plain markdown for all remaining sections.

**Tech Stack:** Pure SVG (SMIL `<animate>` + `<animateTransform>`), GitHub-flavored Markdown, no external services or build steps.

---

## File Map

| File | Action | Responsibility |
|------|--------|----------------|
| `assets/banner.svg` | Create | Animated 800×164 header — shimmer title, flow-line, tagline, badges left; pulsing bars + spinning donut right |
| `assets/stats.svg` | Create | Animated 800×88 stat cards — 4 staggered fade-in cards |
| `README.md` | Full rewrite | Assembles SVGs + markdown sections |

---

## Task 1: Create `assets/banner.svg`

**Files:**
- Create: `assets/banner.svg`

- [ ] **Step 1: Create the assets directory**

```bash
mkdir -p assets
```

- [ ] **Step 2: Write `assets/banner.svg`**

Write the following complete SVG file. Every coordinate is exact — do not approximate.

```xml
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="164" role="img"
     aria-label="FinTrack — Personal Finance Tracker">
  <title>FinTrack — Personal Finance Tracker</title>
  <defs>
    <!-- Shimmer gradient: sweeps left→right across title text -->
    <linearGradient id="shimmer" x1="-1" y1="0" x2="0" y2="0">
      <stop offset="0%"   stop-color="#555"/>
      <stop offset="45%"  stop-color="#ffffff"/>
      <stop offset="55%"  stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#555"/>
      <animate attributeName="x1" values="-2;1"  dur="3s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="-1;2"  dur="3s" repeatCount="indefinite"/>
    </linearGradient>

    <!-- Flow-line gradient: bright spot travels left→right along divider -->
    <linearGradient id="flowLine" gradientUnits="userSpaceOnUse"
                    x1="-560" y1="0" x2="0" y2="0">
      <stop offset="0%"   stop-color="transparent"/>
      <stop offset="50%"  stop-color="rgba(255,255,255,0.7)"/>
      <stop offset="100%" stop-color="transparent"/>
      <animate attributeName="x1" values="-560;28"  dur="2.5s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="0;588"    dur="2.5s" repeatCount="indefinite"/>
    </linearGradient>
  </defs>

  <!-- ── BACKGROUND + BORDER ── -->
  <rect width="800" height="164" rx="12" fill="#0d1117"/>
  <rect x="1" y="1" width="798" height="162" rx="11"
        fill="none" stroke="#21262d" stroke-width="1"/>

  <!-- ══════════════════════════════════════
       LEFT ZONE  (x=28 … x=570)
  ══════════════════════════════════════ -->

  <!-- FINTRACK shimmer title -->
  <text x="28" y="55"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="34" font-weight="900" letter-spacing="5"
        fill="url(#shimmer)">FINTRACK</text>

  <!-- Flowing gradient divider line -->
  <line x1="28" y1="67" x2="565" y2="67"
        stroke="url(#flowLine)" stroke-width="1"/>

  <!-- Tagline -->
  <text x="28" y="84"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="9.5" letter-spacing="2.5"
        fill="rgba(255,255,255,0.28)">PERSONAL FINANCE TRACKER  ·  2026 EDITION</text>

  <!-- ── Tech badges (pill shape: rect + centered text) ── -->
  <!-- HTML5 -->
  <rect x="28"  y="100" width="46" height="18" rx="9"
        fill="#161b22" stroke="#30363d" stroke-width="1"/>
  <text x="51"  y="113"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="9" fill="#8b949e" text-anchor="middle">HTML5</text>

  <!-- CSS3 -->
  <rect x="80"  y="100" width="40" height="18" rx="9"
        fill="#161b22" stroke="#30363d" stroke-width="1"/>
  <text x="100" y="113"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="9" fill="#8b949e" text-anchor="middle">CSS3</text>

  <!-- JS ES6 -->
  <rect x="126" y="100" width="46" height="18" rx="9"
        fill="#161b22" stroke="#30363d" stroke-width="1"/>
  <text x="149" y="113"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="9" fill="#8b949e" text-anchor="middle">JS ES6</text>

  <!-- Chart.js -->
  <rect x="178" y="100" width="52" height="18" rx="9"
        fill="#161b22" stroke="#30363d" stroke-width="1"/>
  <text x="204" y="113"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="9" fill="#8b949e" text-anchor="middle">Chart.js</text>

  <!-- No Build -->
  <rect x="236" y="100" width="60" height="18" rx="9"
        fill="#161b22" stroke="#30363d" stroke-width="1"/>
  <text x="266" y="113"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="9" fill="#8b949e" text-anchor="middle">No Build</text>

  <!-- LocalStorage -->
  <rect x="302" y="100" width="76" height="18" rx="9"
        fill="#161b22" stroke="#30363d" stroke-width="1"/>
  <text x="340" y="113"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="9" fill="#8b949e" text-anchor="middle">LocalStorage</text>

  <!-- ══════════════════════════════════════
       RIGHT ZONE — Chart Art Box
       x=588, y=12, w=196, h=140 (bottom y=152)
  ══════════════════════════════════════ -->
  <rect x="588" y="12" width="196" height="140" rx="9"
        fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.07)" stroke-width="1"/>

  <!--
    7 bars, 10px wide, 6px gap → total 106px
    Center of box: x=686  →  start x = 686 - 53 = 633
    x positions: 633, 649, 665, 681, 697, 713, 729
    Baseline (bar bottom): y=100
    Heights + y (y = 100 - height):
      Bar1: h=28 y=72  Bar2: h=50 y=50  Bar3: h=36 y=64
      Bar4: h=62 y=38  Bar5: h=44 y=56  Bar6: h=30 y=70  Bar7: h=53 y=47
    Animation: height ±6, y compensates inversely, opacity 0.35→0.85
  -->

  <!-- Bar 1 -->
  <rect x="633" y="72" width="10" height="28" rx="2" fill="rgba(255,255,255,0.65)">
    <animate attributeName="height"  values="22;28;22" dur="2s" begin="0.0s" repeatCount="indefinite"/>
    <animate attributeName="y"       values="78;72;78" dur="2s" begin="0.0s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.35;0.85;0.35" dur="2s" begin="0.0s" repeatCount="indefinite"/>
  </rect>

  <!-- Bar 2 -->
  <rect x="649" y="50" width="10" height="50" rx="2" fill="rgba(255,255,255,0.65)">
    <animate attributeName="height"  values="44;50;44" dur="2s" begin="0.2s" repeatCount="indefinite"/>
    <animate attributeName="y"       values="56;50;56" dur="2s" begin="0.2s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.35;0.85;0.35" dur="2s" begin="0.2s" repeatCount="indefinite"/>
  </rect>

  <!-- Bar 3 -->
  <rect x="665" y="64" width="10" height="36" rx="2" fill="rgba(255,255,255,0.65)">
    <animate attributeName="height"  values="30;36;30" dur="2s" begin="0.4s" repeatCount="indefinite"/>
    <animate attributeName="y"       values="70;64;70" dur="2s" begin="0.4s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.35;0.85;0.35" dur="2s" begin="0.4s" repeatCount="indefinite"/>
  </rect>

  <!-- Bar 4 (tallest) -->
  <rect x="681" y="38" width="10" height="62" rx="2" fill="rgba(255,255,255,0.65)">
    <animate attributeName="height"  values="56;62;56" dur="2s" begin="0.6s" repeatCount="indefinite"/>
    <animate attributeName="y"       values="44;38;44" dur="2s" begin="0.6s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.35;0.85;0.35" dur="2s" begin="0.6s" repeatCount="indefinite"/>
  </rect>

  <!-- Bar 5 -->
  <rect x="697" y="56" width="10" height="44" rx="2" fill="rgba(255,255,255,0.65)">
    <animate attributeName="height"  values="38;44;38" dur="2s" begin="0.8s" repeatCount="indefinite"/>
    <animate attributeName="y"       values="62;56;62" dur="2s" begin="0.8s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.35;0.85;0.35" dur="2s" begin="0.8s" repeatCount="indefinite"/>
  </rect>

  <!-- Bar 6 -->
  <rect x="713" y="70" width="10" height="30" rx="2" fill="rgba(255,255,255,0.65)">
    <animate attributeName="height"  values="24;30;24" dur="2s" begin="1.0s" repeatCount="indefinite"/>
    <animate attributeName="y"       values="76;70;76" dur="2s" begin="1.0s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.35;0.85;0.35" dur="2s" begin="1.0s" repeatCount="indefinite"/>
  </rect>

  <!-- Bar 7 -->
  <rect x="729" y="47" width="10" height="53" rx="2" fill="rgba(255,255,255,0.65)">
    <animate attributeName="height"  values="47;53;47" dur="2s" begin="1.2s" repeatCount="indefinite"/>
    <animate attributeName="y"       values="53;47;53" dur="2s" begin="1.2s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.35;0.85;0.35" dur="2s" begin="1.2s" repeatCount="indefinite"/>
  </rect>

  <!-- WEEKLY label -->
  <text x="686" y="110"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="7" fill="rgba(255,255,255,0.2)" text-anchor="middle" letter-spacing="2">WEEKLY</text>

  <!-- Section divider inside box -->
  <line x1="596" y1="114" x2="776" y2="114"
        stroke="rgba(255,255,255,0.06)" stroke-width="1"/>

  <!-- Donut ring: center (686, 133), r=13 -->
  <!-- Track ring (dim) -->
  <circle cx="686" cy="133" r="13"
          fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="3"/>
  <!-- Spinning arc (75% of circumference ≈ 61 of 82) -->
  <circle cx="686" cy="133" r="13"
          fill="none" stroke="rgba(255,255,255,0.75)"
          stroke-width="3" stroke-dasharray="61 21" stroke-linecap="round">
    <animateTransform attributeName="transform" type="rotate"
                      values="0 686 133;360 686 133"
                      dur="4s" repeatCount="indefinite"/>
  </circle>

  <!-- BUDGET label -->
  <text x="686" y="149"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="7" fill="rgba(255,255,255,0.2)" text-anchor="middle" letter-spacing="2">BUDGET</text>
</svg>
```

- [ ] **Step 3: Visual verification**

Open `assets/banner.svg` directly in a browser (`python3 -m http.server 8080` then navigate to `http://localhost:8080/assets/banner.svg`). Confirm:
- "FINTRACK" shimmer sweeps left→right continuously
- Flow line highlight travels along the divider
- 7 bars pulse in staggered sequence
- Donut ring rotates
- All 6 tech badges are visible on the left

- [ ] **Step 4: Commit**

```bash
git add assets/banner.svg
git commit -m "feat: add animated SVG banner — shimmer title, pulsing bars, donut ring"
```

---

## Task 2: Create `assets/stats.svg`

**Files:**
- Create: `assets/stats.svg`

- [ ] **Step 1: Write `assets/stats.svg`**

Layout: 800×88, 4 cards of 196px each with 4px gaps, 2px side padding.
Card x positions: 2, 202, 402, 602. Card center x: 100, 300, 500, 700.

```xml
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="88" role="img"
     aria-label="FinTrack Stats">
  <title>FinTrack Stats</title>

  <!-- Card 1: 12 Features -->
  <rect x="2" y="2" width="196" height="84" rx="8"
        fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.07)" stroke-width="1">
    <animate attributeName="opacity" values="0;1" dur="0.6s" begin="0.0s" fill="freeze"/>
  </rect>
  <text x="100" y="42"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="24" font-weight="800" fill="#ffffff" text-anchor="middle">
    <animate attributeName="opacity" values="0;1" dur="0.6s" begin="0.0s" fill="freeze"/>
    12
  </text>
  <text x="100" y="60"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="8" letter-spacing="2" fill="rgba(255,255,255,0.28)" text-anchor="middle">
    <animate attributeName="opacity" values="0;1" dur="0.6s" begin="0.0s" fill="freeze"/>
    FEATURES
  </text>

  <!-- Card 2: 4 JS Modules -->
  <rect x="202" y="2" width="196" height="84" rx="8"
        fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.07)" stroke-width="1">
    <animate attributeName="opacity" values="0;1" dur="0.6s" begin="0.15s" fill="freeze"/>
  </rect>
  <text x="300" y="42"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="24" font-weight="800" fill="#ffffff" text-anchor="middle">
    <animate attributeName="opacity" values="0;1" dur="0.6s" begin="0.15s" fill="freeze"/>
    4
  </text>
  <text x="300" y="60"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="8" letter-spacing="2" fill="rgba(255,255,255,0.28)" text-anchor="middle">
    <animate attributeName="opacity" values="0;1" dur="0.6s" begin="0.15s" fill="freeze"/>
    JS MODULES
  </text>

  <!-- Card 3: 0 Dependencies -->
  <rect x="402" y="2" width="196" height="84" rx="8"
        fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.07)" stroke-width="1">
    <animate attributeName="opacity" values="0;1" dur="0.6s" begin="0.3s" fill="freeze"/>
  </rect>
  <text x="500" y="42"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="24" font-weight="800" fill="#ffffff" text-anchor="middle">
    <animate attributeName="opacity" values="0;1" dur="0.6s" begin="0.3s" fill="freeze"/>
    0
  </text>
  <text x="500" y="60"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="8" letter-spacing="2" fill="rgba(255,255,255,0.28)" text-anchor="middle">
    <animate attributeName="opacity" values="0;1" dur="0.6s" begin="0.3s" fill="freeze"/>
    DEPENDENCIES
  </text>

  <!-- Card 4: ∞ Local Storage -->
  <rect x="602" y="2" width="196" height="84" rx="8"
        fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.07)" stroke-width="1">
    <animate attributeName="opacity" values="0;1" dur="0.6s" begin="0.45s" fill="freeze"/>
  </rect>
  <text x="700" y="42"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="24" font-weight="800" fill="#ffffff" text-anchor="middle">
    <animate attributeName="opacity" values="0;1" dur="0.6s" begin="0.45s" fill="freeze"/>
    ∞
  </text>
  <text x="700" y="60"
        font-family="-apple-system,'Segoe UI',Arial,sans-serif"
        font-size="8" letter-spacing="2" fill="rgba(255,255,255,0.28)" text-anchor="middle">
    <animate attributeName="opacity" values="0;1" dur="0.6s" begin="0.45s" fill="freeze"/>
    LOCAL STORAGE
  </text>
</svg>
```

- [ ] **Step 2: Visual verification**

Open `http://localhost:8080/assets/stats.svg`. Confirm 4 cards fade in with staggered delay, all numbers and labels are visible and centered.

- [ ] **Step 3: Commit**

```bash
git add assets/stats.svg
git commit -m "feat: add animated SVG stats cards — 4 staggered fade-in metrics"
```

---

## Task 3: Rewrite `README.md`

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Overwrite `README.md` with the full content below**

```markdown
<div align="center">
  <img src="assets/banner.svg" width="100%" alt="FinTrack — Personal Finance Tracker"/>
</div>

<br/>

<div align="center">
  <img src="assets/stats.svg" width="100%" alt="FinTrack Stats — 12 Features · 4 JS Modules · 0 Dependencies · ∞ Local Storage"/>
</div>

<br/>

<div align="center">

| | | |
|:--|:--|:--|
| 💸 Add · Edit · Delete Expenses | 📊 Weekly Bar Chart | 🍩 Budget Health Donut |
| 🎯 Monthly Budget Tracker | 🏷️ Category Breakdown | 🔍 Search Expenses |
| 🌙 Dark / Light Mode | 📁 CSV Export | 📱 Fully Responsive |
| 💾 LocalStorage Persistence | 🎛️ Filter Chips | 🌱 Demo Data Seeded |

</div>

---

## Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Semantic single-page structure |
| CSS3 Custom Properties | B&W design system, responsive grid |
| JavaScript ES6 Modules | `app.js` · `storage.js` · `ui.js` · `charts.js` |
| Chart.js (CDN) | Bar chart + doughnut chart |
| LocalStorage API | Zero-backend data persistence |
| Plus Jakarta Sans | Google Fonts — primary typeface |

---

## Quick Start

> ES modules require an HTTP server — `file://` protocol won't work.

```bash
# Option 1 — Python (built-in)
python3 -m http.server 8080
# → http://localhost:8080

# Option 2 — Node.js
npx serve .
# → http://localhost:3000

# Option 3 — VS Code
# Install "Live Server" → right-click index.html → Open with Live Server
```

---

## Project Structure

```
Personal-Finance-Tracker/
├── index.html          ← Single page, all sections
├── assets/
│   ├── banner.svg      ← Animated header (shimmer + chart art)
│   └── stats.svg       ← Animated stat cards
├── css/
│   └── style.css       ← Full B&W design system
├── js/
│   ├── app.js          ← Entry point, event wiring
│   ├── storage.js      ← LocalStorage CRUD
│   ├── ui.js           ← DOM rendering
│   └── charts.js       ← Chart.js integration
└── README.md
```

---

## Evaluation Coverage

| Criterion | Details |
|---|---|
| UI/UX & Design (25%) | 2026 B&W glassmorphism, animated cards, responsive |
| Functionality (30%) | All 10 required features + dark mode, CSV export, animations |
| Code Quality (20%) | ES6 modules, clean separation of concerns, no globals |
| Data Handling (15%) | Full LocalStorage CRUD with JSON serialisation |
| GitHub & Presentation (10%) | Meaningful commits, complete animated README |

---

<div align="center">
  <sub>Made with ♥ by <strong>Devanshu Prakash Patil</strong> · 2026 · B&W Edition</sub>
</div>
```

- [ ] **Step 2: Visual verification**

Serve the repo locally (`python3 -m http.server 8080`) and open `http://localhost:8080/README.md` — or push to GitHub and view the rendered README. Confirm:
- Banner SVG renders with shimmer title animation
- Stats SVG shows 4 staggered fade-in cards
- Feature table, tech stack, quick start, structure, evaluation sections all present
- Footer credit line visible

- [ ] **Step 3: Commit**

> Prerequisite: Tasks 1 and 2 must be committed first — `assets/banner.svg` and `assets/stats.svg` must exist before the README references them.

```bash
git add README.md
git commit -m "feat: rewrite README with animated B&W branded design"
```
