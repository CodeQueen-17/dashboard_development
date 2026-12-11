# React Dashboard

A responsive dashboard built with React, Vite and Tailwind CSS. Navigation is a top bar that collapses into a menu on mobile.

## Features
- Top navigation bar (hamburger menu on small screens)
- 4 summary cards
- 2 charts: revenue area chart and category donut chart (Recharts)
- Recent orders table and recent activity feed
- Responsive layout for desktop, tablet and mobile
- Reusable components, dummy data kept in `src/data/mockData.js`

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Structure
```
src/
  components/   Topbar, SummaryCard, ChartCard, RevenueChart, CategoryChart,
                OrdersTable, StatusBadge, RecentActivity
  data/         mockData.js
  App.jsx       page layout
```
