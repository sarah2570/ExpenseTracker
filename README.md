# 💰 SpendSmart — Personal Expense Tracker

## 🌐 Live Demo
[View Live App](https://splendorous-liger-d2245d.netlify.app/)

A modern, single-page application for tracking personal expenses. Built with **React 19**, **Vite**, **Tailwind CSS 4**, and **Recharts** — featuring a sleek dark-mode interface, interactive charts, and full CRUD functionality with local data persistence.

---

## ✨ Features

### Core Functionality

- **Add Expenses** — Quick-add via a polished modal form with fields for title, amount, category, date, and optional notes.
- **View All Expenses** — Responsive card-based layout displaying expenses sorted by date (most recent first).
- **Edit Expenses** — Click the edit button on any card to update its details in a pre-populated modal.
- **Delete Expenses** — Remove entries with a confirmation dialog to prevent accidental deletions.
- **Spending Summary** — At-a-glance dashboard cards showing total spent, expense count, and top spending category.
- **Visual Charts** — Interactive donut chart (category breakdown) and bar chart (daily spending) powered by Recharts.
- **Data Persistence** — All data is saved to `localStorage` and persists across browser sessions and page reloads.

### Bonus Features

- **Advanced Filtering** — Filter expenses by keyword search, category dropdown, and date range (from/to).
- **Input Validation** — Required field checks, no negative or zero amounts, with animated inline error messages.
- **Fully Responsive** — Adapts seamlessly from mobile (375px) to desktop (1440px+) with a hamburger slide-out menu on small screens.
- **Smooth Animations** — Staggered card entrances, modal transitions with backdrop blur, hover micro-interactions, and floating SVG empty-state illustrations.
- **UI Library** — Styled with Tailwind CSS v4 using custom `@theme` design tokens for a consistent brand palette.
- **Charting Library** — Recharts v3 for responsive, interactive pie and bar charts with custom tooltips and labels.

---

## 🛠 Tech Stack

| Layer       | Technology                                                      |
| ----------- | --------------------------------------------------------------- |
| Framework   | [React 19](https://react.dev/)                                  |
| Build Tool  | [Vite 8](https://vite.dev/)                                     |
| Styling     | [Tailwind CSS 4](https://tailwindcss.com/) + Vanilla CSS        |
| Charts      | [Recharts 3](https://recharts.org/)                             |
| Icons       | [Lucide React](https://lucide.dev/)                             |
| Persistence | Browser `localStorage`                                          |
| Linting     | ESLint with React Hooks & React Refresh plugins                 |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x (or yarn / pnpm)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/sarah2570/B0626-Sarah-Shahid-Innovaxel-FrontendDeveloperIntern.git
cd B0626-Sarah-Shahid-Innovaxel-FrontendDeveloperIntern

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173/**

### Other Scripts

```bash
npm run build      # Create a production build in /dist
npm run preview    # Preview the production build locally
npm run lint       # Run ESLint checks
```

---

## 📁 Project Structure

```
Frontend Assessment/
├── index.html                  # HTML entry point with SEO meta tags
├── vite.config.js              # Vite config with Tailwind CSS + React plugins
├── package.json                # Dependencies and scripts
├── public/                     # Static assets (favicon)
├── src/
│   ├── main.jsx                # React DOM entry point
│   ├── App.jsx                 # Root component — state management, CRUD, filtering
│   ├── App.css                 # Global component styles (navbar, grid, buttons, etc.)
│   ├── index.css               # Tailwind imports, theme tokens, animations
│   └── components/
│       ├── ExpenseModal.jsx    # Add/Edit expense form modal with validation
│       ├── ExpenseCard.jsx     # Individual expense card with category badges
│       ├── FilterBar.jsx       # Search, category filter, and date range controls
│       ├── SummaryCards.jsx    # Dashboard summary cards (total, count, top category)
│       ├── ExpenseCharts.jsx   # Pie chart + bar chart visualizations
│       └── ConfirmDialog.jsx   # Reusable delete confirmation dialog
└── dist/                       # Production build output
```

---

## 📋 Usage Guide

| Action             | How To                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------- |
| **Add expense**    | Click the **"+ Add Expense"** button in the navbar (or mobile menu) and fill out the form.  |
| **Edit expense**   | Click the **Edit** button on any expense card. The modal opens pre-filled with its data.    |
| **Delete expense** | Click the **Delete** button on any card. Confirm in the dialog to remove it permanently.    |
| **Filter results** | Use the search bar, category dropdown, or date range inputs in the filter section.          |
| **Clear filters**  | Click the **Clear** button that appears when any filter is active.                          |
| **View charts**    | Scroll to the charts section to see spending by category (pie) and daily spending (bar).    |

---

## 🎨 Design Highlights

- **Dark Mode Interface** — Rich `#0a0a0a` background with `#141414` card surfaces for comfortable viewing.
- **Brand Palette** — Orange (`#f97316`) accent paired with deep blue (`#1e3a8a`) navbar gradient.
- **Inter Typeface** — Clean, modern font loaded from Google Fonts with weights 400–900.
- **Glassmorphism Effects** — Backdrop blur on modals and overlays for depth.
- **12 Custom Animations** — Including `fadeInUp`, `scaleIn`, `dialogBounceIn`, `float`, and more.
- **Category Color System** — Each expense category has a unique color applied consistently across badges, charts, and icons.

---

## 📱 Responsive Breakpoints

| Viewport     | Layout                                                |
| ------------ | ----------------------------------------------------- |
| **< 640px**  | Single-column cards, hamburger menu, stacked filters  |
| **640–1023px** | Two-column card grid, full navbar                   |
| **≥ 1024px** | Three-column card grid, side-by-side charts           |

---

## 🧩 Categories

The app supports the following expense categories, each with a distinct color:

| Category       | Color    |
| -------------- | -------- |
| Food           | Emerald  |
| Transport      | Sky      |
| Utilities      | Amber    |
| Shopping       | Fuchsia  |
| Health         | Rose     |
| Entertainment  | Violet   |
| Other          | Neutral  |

---

## 📄 License

This project was built as a take-home frontend assessment. Feel free to use and modify it for learning purposes.
