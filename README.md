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
# Personal-Finance-Tracker
