# FinTrack — Finance Dashboard

A premium, Apple-inspired finance dashboard built with React, TypeScript, and Tailwind CSS. Designed with obsessive attention to whitespace, typography, and interaction design.

---

## Setup

```bash
# Clone and enter the project
cd finance-dashboard

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server runs at `http://localhost:5173`.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript 5.9 |
| Build | Vite 8 |
| Styling | Tailwind CSS 4 (CSS-first config) |
| State | Zustand 5 with `persist` middleware |
| Charts | Recharts 3 |
| Icons | Lucide React |
| Dates | date-fns 4 |
| Animation | Framer Motion |

---

## Design Approach

The UI follows Apple's design philosophy: generous whitespace, restrained color, typographic hierarchy through weight and size alone, and subtle depth through layered shadows.

**Typography** — SF Pro Display fallback chain (`-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter'`). Page titles are 56–112px bold with tight tracking. Labels use 12–13px bold uppercase with widest tracking. Values use 28–56px bold with tighter tracking. This creates a clear visual hierarchy without relying on color.

**Spacing** — Every component uses generous padding (2.5rem default on cards, 1.25rem on inputs). Section gaps range from 32px to 192px. The content grid uses a 3-column centering technique (`1fr / min(100%, 1400px) / 1fr`) with 1.5rem mobile and 4rem desktop side margins.

**Cards** — 32px border-radius, a barely-visible 1px border (`rgba(0,0,0,0.04)`), and a two-layer diffused shadow. On hover, cards lift 2px with an expanded shadow. In dark mode, cards use `backdrop-filter: blur(40px)` with a semi-transparent background for a frosted glass effect.

**Color** — Apple's system color palette: `#34c759` green, `#ff3b30` red, `#007aff` blue, `#86868b` gray. One accent color (`#0071e3`) for interactive elements. Dark mode uses true black (`#000000`) background with `rgba(29,29,31,0.6)` card surfaces.

**Navigation** — Desktop uses a sticky frosted-glass pill with a diffused purple ambient glow (two blur layers at 60px and 80px). Mobile uses a fixed bottom bar with safe-area-inset padding for notched devices. Active states use inverted fills (dark pill on light, white pill on dark).

---

## Features

### 1. Dashboard Overview

The landing page presents three summary cards (Total Balance, Income, Expenses) with large-format numbers, trend indicators, and category icons. Below, a dual-panel layout shows:

- **Cash Flow Chart** — An area chart (Recharts) plotting monthly income vs expenses with gradient fills, custom dark-mode-aware tooltips, and dashed cursor lines.
- **Spending Breakdown** — An interactive donut chart where hovering a slice or legend row highlights that category and updates the center label with the category name and amount.

### 2. Transactions (Ledger)

A full transaction management interface with:

- **Search** — Real-time text filtering across description and category fields.
- **Filters** — Pill-style dropdowns for type (income/expense), category (11 categories), and sort order (date or amount, ascending or descending).
- **Transaction Rows** — Each row shows a color-coded category indicator, description, category badge, date, and formatted amount. Income is green with a `+` prefix; expenses show in the default text color with a `−` prefix.
- **CRUD Operations** — Admin role can add, edit, and delete transactions. The add/edit modal is a bottom-sheet on mobile (with drag handle and safe-area padding) and a centered dialog on desktop.
- **CSV Export** — One-click export of the current filtered view to a CSV file.

### 3. Insights

Analytical views derived from the transaction data:

- **Stat Cards** — Top spending category, month-over-month trend (with directional icon), average expense per transaction, and total transaction count.
- **Monthly Comparison** — A bar chart comparing income vs expenses across all available months with custom tooltips.
- **Category Breakdown** — A ranked list of the top 6 spending categories with color-coded rank badges and proportional progress bars.

### 4. Role-Based UI

A frontend-only RBAC simulation toggled via the header:

- **Admin** — Full access: can add new transactions, edit existing ones, and delete records. The "Add Record" button and row-level edit/delete actions are visible.
- **Viewer** — Read-only: all data is visible but mutation controls are hidden. No add button, no edit/delete icons on rows.

The active role is persisted in localStorage so it survives page refreshes.

### 5. Dark Mode

A full dark theme toggled via the header button. The implementation uses Tailwind v4's `@custom-variant dark` directive with the `.dark` class strategy on `<html>`. Every component has explicit dark mode styles. The preference is persisted in localStorage via Zustand's persist middleware.

### 6. State Management

All application state lives in a single Zustand store with the `persist` middleware:

- `role` — Current user role (admin/viewer)
- `darkMode` — Theme preference
- `transactions` — The full transaction array (initialized from mock data)
- `filters` — Search query, type filter, category filter, sort field, sort order

The store exposes `getFilteredTransactions()` which applies all active filters and sorting in a single derived computation. Persisted fields: `darkMode`, `role`, `transactions`.

### 7. Responsive Design

- **Desktop (1024px+)** — Full-width centered layout at max 1400px. Sticky frosted-glass navigation with purple ambient glow. Side-by-side chart layout (1.5fr / 1fr). Multi-column filter toolbar.
- **Tablet (640–1024px)** — Stacked chart layout. Wrapped filter controls. Compact header with icon-only role switcher.
- **Mobile (<640px)** — Fixed bottom navigation bar with safe-area-inset padding. Single-column card layout. Bottom-sheet modal with drag handle. Touch-optimized tap targets (minimum 44px).

### 8. Optional Enhancements Included

- **Data Persistence** — All transactions, role, and theme preference persist in localStorage across sessions.
- **CSV Export** — Export filtered transactions to a downloadable CSV file.
- **Empty States** — Every list and chart gracefully handles zero-data scenarios with centered icons and helpful messages.
- **Hover Interactions** — Cards lift on hover, donut chart slices highlight with opacity transitions, transaction row actions reveal on hover (always visible on mobile for touch).

---

## Project Structure

```
src/
├── components/
│   ├── Header.tsx              # Brand, role switcher, theme toggle
│   ├── SummaryCards.tsx         # Balance, income, expenses cards
│   ├── BalanceTrendChart.tsx    # Area chart with custom tooltip
│   ├── SpendingBreakdown.tsx    # Interactive donut + legend
│   ├── TransactionList.tsx      # Search, filters, transaction rows
│   ├── TransactionModal.tsx     # Add/edit form (sheet on mobile)
│   └── InsightsPanel.tsx        # Stats, bar chart, category ranking
├── data/
│   └── transactions.ts         # Mock data + category colors
├── store/
│   └── useStore.ts             # Zustand store with persist
├── types/
│   └── index.ts                # TypeScript interfaces
├── utils/
│   └── helpers.ts              # Currency formatting, date formatting,
│                                 summary calculations, CSV export
├── App.tsx                      # Root layout, navigation, routing
├── index.css                    # Tailwind config, card/input classes
└── main.tsx                     # React entry point
```

---

## Key Design Decisions

**Zustand over Context/Redux** — Minimal boilerplate, built-in persist middleware, no provider wrapper needed. The entire store is ~80 lines including all CRUD operations and filtering logic.

**Tailwind v4 CSS-first config** — All theme tokens (colors, fonts, radii) are defined in `index.css` using `@theme`, not a JS config file. Dark mode uses `@custom-variant dark` with the class strategy for manual toggle control.

**No router** — Tab-based navigation with local state. For a dashboard with 3 views, a router adds complexity without value. The active tab drives conditional rendering directly.

**3-column grid centering** — `grid-cols-[1fr_min(calc(100%-Xrem),1400px)_1fr]` with `[&>*]:col-start-2` forces all children into the center column. More reliable than `max-width + margin: auto` when dealing with sticky elements and nested grids.

**Separate mobile/desktop nav** — The mobile bottom bar is a fixed overlay outside the scroll container (so it never scrolls away). The desktop nav is a sticky element inside the scroll flow (so it scrolls with content but sticks at the top). Two separate DOM elements, each optimized for their context.
