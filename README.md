# PulseBoard — React + Tailwind Dashboard

A modern admin dashboard sample built with **React**, **Vite** and **Tailwind CSS**.

## Live Demo

https://vijaythewebdev.github.io/react-tailwind-dashboard/

## Features

- Reusable React components
- React hooks: `useState`, `useMemo`, `useEffect`
- Tailwind CSS utility-first styling
- Responsive sidebar for mobile, tablet and desktop
- KPI stat cards
- Revenue bar chart
- Task search and status filters
- Add, complete and delete tasks
- Dark mode toggle
- Recent activity panel
- Smooth animations with reduced-motion support

## Tech Stack

- React 18
- Vite
- Tailwind CSS 3
- JavaScript (JSX)
- HTML
- CSS

## Project Structure

```text
react-tailwind-dashboard/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── docs/                  # Production build for GitHub Pages
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Sidebar.jsx
    │   ├── StatCard.jsx
    │   ├── RevenueChart.jsx
    │   └── TaskBoard.jsx
    └── data/
        └── dashboard.js
```

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production build is generated in the `docs/` folder for GitHub Pages.

## Note

This is a sample/demo project by Vijay S (VijayTheWebDev), web developer in Kottayam, Kerala. All dashboard data is sample content.

Portfolio: https://vijaythewebdev.github.io/portfolio/
