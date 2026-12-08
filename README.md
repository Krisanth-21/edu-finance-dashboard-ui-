# Edu Finance Firm India — Responsive Dashboard UI

A responsive React + Vite + Tailwind CSS financial dashboard for **Edu Finance Firm India** displaying active sales statistics, regional paid revenue, and filterable/sortable transaction logs.

## Setup
```bash
cd INPUT_FILES/STARTER
npm install
npm run dev       # Local development
npm run build     # Production build -> dist/
npm run preview   # Preview production build
```

## Architecture & Components (`INPUT_FILES/STARTER/src/`)
- **`hooks/useTransactions.js`**: Custom hook that fetches `/api/transactions.json` and `/api/metadata.json`, manages loading/error states, and computes filtered/sorted transactions, KPI summary totals, and regional paid revenue.
- **`components/Sidebar.jsx`**: Responsive navigation (`224px` desktop, `76px` compact tablet, hidden on mobile) with `#overview` and `#transactions` anchor links.
- **`components/Header.jsx`**: Displays workspace title ("Finance workspace" / "Edu Finance" on mobile) and fixed period ("Nov 2026").
- **`components/SummaryCard.jsx`**: Reusable KPI card for Paid revenue, Transactions, Paid orders, and Pending orders.
- **`components/RegionRevenue.jsx`**: Horizontal bar breakdown of paid revenue by region (North, South, East, West) with INR formatting.
- **`components/Filters.jsx`**: Search input (case-insensitive ID or account), Region select, Status select, Sort select (Date/Amount asc/desc), and Reset button.
- **`components/TransactionTable.jsx`**: Semantic `<table>` on tablet/desktop (`md:` and up) and card-view on mobile (`<768px`), with loading, error/retry, and empty states.

## API Integration
- `GET /api/transactions.json` → `{ currency, transactions: [{ id, date, customer, product, region, amount, currency, status }] }`
- `GET /api/metadata.json` → `{ period, regions, products, statuses }`

## Filtering & Sorting Logic
- **Search**: Case-insensitive match on `id` or `customer`.
- **Region & Status**: Combined with search using logical `AND`.
- **Sorting**: Defaults to `date` descending (tie-breaker: `id` descending); supports `date` and `amount` in both ascending and descending order.
- **Totals**: Summary cards and regional bars dynamically recalculate from the filtered dataset.
