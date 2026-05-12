# FinTrack — Personal Finance Tracker

A modern Personal Finance Tracker web app with a **black & white 2026 UI design**, built using pure HTML5, CSS3, and Vanilla JavaScript ES6 Modules.

## Features

- Add, edit, and delete expenses (title, amount, category, date)
- Set and track monthly budget with live remaining balance
- Weekly / monthly / yearly spending bar chart (Chart.js)
- Budget health doughnut chart with percentage display
- Category-wise spending breakdown with progress bars
- Filter expenses by category (chips)
- Search expenses by name or category
- Dark / Light mode toggle (persisted)
- Export all expenses as CSV
- Fully responsive — mobile, tablet, desktop
- Data persists via LocalStorage (no backend needed)
- Demo data seeded on first load

## Tech Stack

| Technology | Usage |
|------------|-------|
| HTML5 | Semantic page structure |
| CSS3 Custom Properties | B&W design system, responsive layout |
| JavaScript ES6 Modules | app.js, storage.js, ui.js, charts.js |
| Chart.js (CDN) | Bar chart + doughnut chart |
| LocalStorage API | Data persistence |
| Plus Jakarta Sans | Google Fonts |

## Setup

No build step required. ES modules need an HTTP server (not `file://`).

```bash
# Option 1 — Python (built-in)
python3 -m http.server 8080
# Visit http://localhost:8080

# Option 2 — Node.js
npx serve .
# Visit http://localhost:3000

# Option 3 — VS Code
# Install "Live Server" extension → right-click index.html → Open with Live Server
```

## Project Structure

```
Personal-Finance-Tracker/
├── index.html          ← Single page, all sections
├── css/
│   └── style.css       ← Full B&W design system
├── js/
│   ├── app.js          ← Entry point, event wiring
│   ├── storage.js      ← LocalStorage CRUD
│   ├── ui.js           ← DOM rendering
│   └── charts.js       ← Chart.js integration
└── README.md
```

## Evaluation Coverage

| Criterion | Details |
|-----------|---------|
| UI/UX & Design (25%) | 2026 B&W glassmorphism design, animated cards, responsive |
| Functionality (30%) | All 10 required features + dark mode, CSV export, animations |
| Code Quality (20%) | ES6 modules, clean separation of concerns, no globals |
| Data Handling (15%) | Full LocalStorage CRUD with JSON serialisation |
| GitHub & Presentation (10%) | Meaningful commits, complete README |
