# 🚀 ProjectHub — Mini Projects Dashboard

A clean, modern React-based dashboard that serves as a central hub for 5 mini web applications. Built with Vite + React 19.

---

## 📁 Project Structure

```
ProjectHub/
├── public/                  # Static assets
├── src/
│   ├── assets/              # Images / icons
│   ├── components/
│   │   ├── Navbar.jsx       # Top navigation bar
│   │   ├── Dashboard.jsx    # Home dashboard with project cards
│   │   ├── TodoApp.jsx      # Mini Todo list app
│   │   ├── CounterApp.jsx   # Counter with increment/decrement
│   │   ├── WeatherApp.jsx   # Static weather UI
│   │   ├── Calculator.jsx   # Functional calculator
│   │   └── QuizApp.jsx      # Multiple-choice quiz app
│   ├── App.jsx              # Root component + React Router setup
│   ├── App.css              # Component-level styles
│   ├── index.css            # Global CSS variables & base styles
│   └── main.jsx             # React DOM entry point
├── index.html               # Vite HTML entry
├── vite.config.js           # Vite configuration
├── package.json             # Project metadata & scripts
└── eslint.config.js         # ESLint configuration
```

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **React** | v19.2.5 | UI framework (functional components) |
| **React DOM** | v19.2.5 | DOM rendering |
| **React Router DOM** | v7.14.2 | Client-side routing / navigation |
| **Lucide React** | v1.11.0 | Icon library (modern SVG icons) |
| **Vite** | v8.0.10 | Fast build tool & dev server |
| **ESLint** | v10.2.1 | Code linting |

---

## 📦 Dependencies

### Runtime (`dependencies`)
```json
"react": "^19.2.5"
"react-dom": "^19.2.5"
"react-router-dom": "^7.14.2"
"lucide-react": "^1.11.0"
```

### Dev (`devDependencies`)
```json
"vite": "^8.0.10"
"@vitejs/plugin-react": "^6.0.1"
"eslint": "^10.2.1"
"eslint-plugin-react-hooks": "^7.1.1"
"eslint-plugin-react-refresh": "^0.5.2"
"@types/react": "^19.2.14"
"@types/react-dom": "^19.2.3"
"globals": "^17.5.0"
```

---

## 🗺️ Routing (React Router v7)

| Route | Component | Description |
|---|---|---|
| `/` | `Dashboard` | Main home page with all project cards |
| `/todo` | `TodoApp` | Add/remove todo items |
| `/counter` | `CounterApp` | Increment / decrement counter |
| `/weather` | `WeatherApp` | Static weather UI |
| `/calculator` | `Calculator` | Fully working calculator |
| `/quiz` | `QuizApp` | Multiple-choice quiz |
| `/projects` | `Dashboard` | Alias for home |
| `/add` | Placeholder | Add Project (Coming Soon) |
| `/about` | Placeholder | About page (Coming Soon) |
| `/contact` | Placeholder | Contact page (Coming Soon) |

---

## 🎨 Styling

- **CSS Variables** defined in `index.css` for consistent theming (colors, spacing, typography)
- **Custom CSS** in `App.css` and `index.css` — no external UI libraries
- **Dark/Light** theme support via CSS custom properties (`--accent`, `--accent-bg`, `--accent-border`)
- Fully **responsive** layout

---

## ⚡ Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

---

## 🧩 Mini Apps Overview

| App | Key Features |
|---|---|
| **TodoApp** | Add tasks, mark complete, delete items |
| **CounterApp** | Increment, decrement, reset counter |
| **WeatherApp** | Static weather card UI with icons |
| **Calculator** | Full arithmetic operations |
| **QuizApp** | Questions, options, score tracking |

---

## 🚦 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

---

## 📌 Notes

- No backend, no API calls, no database — 100% static frontend
- All components are **functional components** using React Hooks
- Icons provided by **Lucide React** (`lucide-react` package)
- Routing handled by **React Router DOM v7** with `BrowserRouter`
