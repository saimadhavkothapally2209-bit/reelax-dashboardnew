# Reelax Dashboard — React Assignment

A pixel-perfect, fully responsive React dashboard built from the Reelax Figma assignment brief.

---

## 🚀 Quick Start

### 1. Clone / unzip the project
```bash
cd reelax-dashboard
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the dev server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for production
```bash
npm run build
npm run preview   # preview the production build locally
```

---

## 🛠️ Tech Stack

| Tool            | Purpose                                      |
|-----------------|----------------------------------------------|
| **Vite**        | Build engine — fast HMR & optimised bundles  |
| **React 18**    | Component tree, hooks, state management      |
| **Tailwind CSS**| Utility-first styling, design tokens         |
| **DM Sans**     | Body font (Google Fonts)                     |
| **Syne**        | Display / heading font (Google Fonts)        |

---

## 📁 Project Structure

```
reelax-dashboard/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/                  # SVGs, logos, images
│   ├── components/
│   │   ├── common/              # Atoms — Button, Badge, SearchBar, Toast
│   │   ├── layout/              # Shells — LayoutWrapper, Sidebar, Header
│   │   └── dashboard/           # Organisms — StatCard, TeamTable, Tabs …
│   ├── hooks/                   # useWindowSize, useDebounce
│   ├── utils/
│   │   ├── data.js              # All mock data & style maps
│   │   └── helpers.js           # Pure helper functions
│   ├── App.jsx                  # Root — wires layout & global state
│   ├── index.css                # Tailwind directives + custom CSS layers
│   └── main.jsx                 # React DOM entry point
├── tailwind.config.js           # Custom design tokens
├── vite.config.js
└── package.json
```

---

## ✨ Features Implemented

- **Collapsible Sidebar** with section labels, active state indicator, and badge counts
- **Responsive Header** with live search, notification bell, and sidebar toggle
- **4 KPI Stat Cards** with positive/negative change badges
- **Tab Navigation** — Overview · Analytics · History
- **Team Table** with avatar initials, role/status tags, mini bar trend chart, pagination
- **Filter Chips** — filter by status (Active, Inactive, Pending) or role (Admin, Editor, Viewer)
- **Add Member Modal** with form validation and Escape-key close
- **Analytics Panel** — skill progress bars, traffic source bars, weekly sparkline
- **History Log** — timestamped activity feed
- **Toast Notifications** — auto-dismiss success messages
- **Fully Responsive** — desktop · tablet · mobile layouts

---

## 🎨 Design Tokens (tailwind.config.js)

| Token          | Value     | Usage                          |
|----------------|-----------|--------------------------------|
| `brand-500`    | `#d4a853` | Primary accent — active states |
| `navy`         | `#0c0f1a` | Sidebar, text, primary button  |
| `sand`         | `#f0ede8` | Page background                |
| `font-heading` | Syne      | All headings & logo            |
| `font-sans`    | DM Sans   | Body text & UI                 |

---

*Built for the Reelax assignment. Good luck! 🎯*
