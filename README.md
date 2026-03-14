# 🍳 Recipe Manager

A beautiful, premium Electron desktop app for managing your personal recipe collection. Built with a dark glassmorphism aesthetic, vibrant gradients, and smooth micro-animations.

![Electron](https://img.shields.io/badge/Electron-28-47848F?logo=electron&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)

---

## ✨ Features

- **Browse Recipes** — Beautiful card grid with category-specific gradient banners and emoji icons
- **Add / Edit / Delete** — Rich form with dynamic ingredient & step lists, emoji picker, and category selector
- **Search** — Real-time full-text search across title, description, ingredients, and category
- **Category Filters** — Quick filter chips for Breakfast, Lunch, Dinner, Dessert, and more
- **Favorites** — Heart any recipe and access them in a dedicated Favorites view
- **Persistent Storage** — All data saved locally as JSON (no server or database required)
- **Sample Recipes** — Ships with 6 curated recipes so the app looks great on first launch
- **Dark Glassmorphism UI** — Premium dark theme with glass effects, gradients, and animations

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Desktop Shell | Electron 28 |
| Frontend | React 18 |
| Bundler | Vite 5 |
| Routing | React Router 6 |
| Styling | Vanilla CSS (custom design system) |
| Persistence | Local JSON via Electron IPC |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm v9 or later

### Install

```bash
git clone https://github.com/YOUR_USERNAME/RecipeManager.git
cd RecipeManager
npm install
```

### Run in Development

```bash
npm run dev
```

This starts both the Vite dev server and Electron concurrently. The Electron window will open automatically once the dev server is ready.

### Build for Production

```bash
npm run build
```

The packaged app will be output to the `release/` directory.

---

## 📁 Project Structure

```
RecipeManager/
├── electron/
│   ├── main.js          # Electron main process + IPC handlers
│   └── preload.js       # Secure context bridge
├── src/
│   ├── components/
│   │   ├── ConfirmDialog.jsx
│   │   ├── RecipeCard.jsx
│   │   ├── Sidebar.jsx
│   │   └── Toast.jsx
│   ├── data/
│   │   ├── sampleRecipes.js  # Seed data + category constants
│   │   └── store.js          # CRUD operations + persistence
│   ├── pages/
│   │   ├── FavoritesPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── RecipeDetailPage.jsx
│   │   └── RecipeFormPage.jsx
│   ├── App.jsx           # Root component + routing
│   ├── index.css         # Design system + global styles
│   └── main.jsx          # React entry point
├── index.html
├── package.json
└── vite.config.js
```

---

## 📄 License

MIT
