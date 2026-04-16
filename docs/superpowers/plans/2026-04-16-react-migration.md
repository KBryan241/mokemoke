# React Migration — mokémoké Back Office Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convertir les pages HTML statiques du back office mokémoké en une SPA React avec React Router v7, Tailwind v4, et une architecture clean par feature.

**Architecture:** Single-page app avec AppShell layout (sidebar + topbar), routes protégées via ProtectedRoute, rôles (moke/partenaire/banque) gérés par AuthContext persisté en sessionStorage. Chaque page est un composant autonome sous `src/pages/backoffice/`.

**Tech Stack:** React 19, Vite 8, React Router v7, Tailwind CSS v4 (`@tailwindcss/vite`), Context API

---

## Fichiers créés / modifiés

| Action | Fichier | Responsabilité |
|---|---|---|
| Modify | `vite.config.js` | Supprimer MPA, ajouter plugin Tailwind v4 |
| Modify | `index.html` | Reset vers entrée React SPA |
| Create | `src/styles/index.css` | CSS vars + Tailwind v4 + Fredoka + composants custom |
| Create | `src/styles/animations.css` | Classes `.fu` `.fu2` `.fu3` `.fu4` staggered |
| Modify | `src/main.jsx` | Importer styles + AuthProvider |
| Create | `src/context/AuthContext.jsx` | `{ user, role, login, logout }` + sessionStorage |
| Create | `src/router/AppRouter.jsx` | Routes + ProtectedRoute |
| Create | `src/components/layout/AppShell.jsx` | Sidebar + Topbar + Outlet |
| Create | `src/components/layout/Sidebar.jsx` | Nav filtrée par rôle |
| Create | `src/components/layout/Topbar.jsx` | Breadcrumb + date range + avatar |
| Create | `src/components/ui/KpiCard.jsx` | Carte KPI avec accent coloré |
| Create | `src/components/ui/StatusBadge.jsx` | Badge actif/attente/refusé |
| Create | `src/components/ui/DataTable.jsx` | Table générique avec header/rows |
| Create | `src/pages/Landing/LandingPage.jsx` | Page publique landing |
| Create | `src/pages/Login/LoginPage.jsx` | Sélection rôle + formulaire login |
| Create | `src/pages/backoffice/Dashboard/DashboardPage.jsx` | KPIs + tables activités |
| Create | `src/pages/backoffice/NouveauDossier/NouveauDossierPage.jsx` | Formulaire dossier 6 sections |
| Create | `src/pages/backoffice/Partenaires/CreerPartenaireFinPage.jsx` | Form partenaire financier |
| Create | `src/pages/backoffice/Partenaires/CreerPartenairesEntPage.jsx` | Form partenaire entreprise |
| Create | `src/pages/backoffice/Partenaires/ListePartenairesFinPage.jsx` | Table partenaires financiers |
| Create | `src/pages/backoffice/Partenaires/ListePartenairesEntPage.jsx` | Table partenaires entreprises |
| Create | `src/pages/backoffice/Agents/CreerAgentPage.jsx` | Form création agent |
| Create | `src/pages/backoffice/Agents/ListeAgentsPage.jsx` | Table agents |
| Create | `src/pages/backoffice/Dossiers/ListeDossiersPage.jsx` | Table dossiers de crédit |
| Create | `src/pages/backoffice/Mandat/EditMandatPage.jsx` | Éditeur mandat PDF |
| Create | `src/pages/backoffice/Parametres/ParametresPage.jsx` | Formulaire sécurité |
| Delete | `index.html` (landing), `login.html`, `backoffice.html`, `creer-partenaire-fin.html`, `creer-partenaire-ent.html` | Fichiers MPA obsolètes |
| Delete | `public/style.css`, `public/main.js` | Remplacés par React |

---

## Task 1 — Dépendances + Vite config

**Files:**
- Modify: `vite.config.js`
- Modify: `package.json` (via npm install)

- [ ] **Installer les dépendances**

```bash
cd c:/Users/Bryan/Desktop/napessa/mokemoke/mokemoke
npm install react-router-dom
npm install -D @tailwindcss/vite tailwindcss
```

- [ ] **Réécrire `vite.config.js`** — supprimer la config MPA, ajouter Tailwind v4

```js
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

- [ ] **Vérifier que le build passe**

```bash
npm run build
```
Attendu : build réussi, pas d'erreur Tailwind.

- [ ] **Commit**

```bash
git add vite.config.js package.json package-lock.json
git commit -m "feat: install react-router-dom + tailwind v4"
```

---

## Task 2 — CSS Foundation

**Files:**
- Create: `src/styles/index.css`
- Create: `src/styles/animations.css`
- Modify: `index.html` (reset vers SPA entry)

- [ ] **Réécrire `index.html`** — entrée React SPA

```html
<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>mokémoké</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Créer `src/styles/index.css`**

```css
@import "tailwindcss";
@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@300;400;500;600&display=swap');

/* ── CSS VARS ── */
:root {
  --brand: #43438f;
  --brand-deep: #252570;
  --brand-mid: #3a3a8f;
  --brand-light: #6060b8;
  --brand-glass: rgba(67,67,143,0.08);
  --amber: #f59e0b;
  --emerald: #10b981;
  --rose: #f43f5e;
  --sky: #3b82f6;
  --orange: #f97316;
  --canvas: #f7f6f3;
  --card: #ffffff;
  --text: #1a1a2e;
  --text-muted: #6b7280;
  --text-faint: #94a3b8;
  --border: rgba(0,0,0,0.06);
  --border-mid: rgba(0,0,0,0.1);
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.05), 0 4px 12px rgba(0,0,0,0.04);
  --shadow-md: 0 4px 16px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05);
  --shadow-brand: 0 4px 20px rgba(67,67,143,0.3);
  --r-sm: 8px; --r-md: 12px; --r-lg: 16px; --r-xl: 20px; --r-2xl: 24px; --r-pill: 999px;
  --sidebar-w: 264px;
  --topbar-h: 60px;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { height: 100%; font-family: 'Fredoka', sans-serif; font-weight: 400; color: var(--text); background: var(--canvas); -webkit-font-smoothing: antialiased; }
input, select, textarea, button, label { font-family: 'Fredoka', sans-serif; }

/* ── APP SHELL ── */
.app-shell { display: flex; height: 100vh; overflow: hidden; }

/* ── SIDEBAR ── */
.sidebar { width: var(--sidebar-w); flex-shrink: 0; background: linear-gradient(165deg, var(--brand-deep) 0%, var(--brand-mid) 60%, #4848a8 100%); display: flex; flex-direction: column; position: relative; overflow: hidden; }
.sidebar::before { content: ''; position: absolute; inset: 0; background-image: radial-gradient(circle, rgba(255,255,255,.07) 1px, transparent 1px); background-size: 22px 22px; pointer-events: none; }
.sidebar::after { content: ''; position: absolute; top: -60px; right: -60px; width: 200px; height: 200px; background: radial-gradient(circle, rgba(108,96,255,.22) 0%, transparent 70%); pointer-events: none; }
.sidebar-brand { padding: 22px 20px 18px; border-bottom: 1px solid rgba(255,255,255,.1); position: relative; z-index: 1; }
.sidebar-logo { font-size: 1.8rem; font-weight: 600; color: #fff; text-transform: lowercase; letter-spacing: -.5px; display: block; margin-bottom: 7px; }
.sidebar-badge { display: inline-flex; align-items: center; gap: 5px; background: rgba(255,255,255,.12); border: 1px solid rgba(255,255,255,.15); color: rgba(255,255,255,.85); font-size: .625rem; font-weight: 500; letter-spacing: .07em; text-transform: uppercase; padding: 3px 10px; border-radius: var(--r-pill); }
.sidebar-badge::before { content: ''; width: 5px; height: 5px; background: var(--emerald); border-radius: 50%; display: block; }
.sidebar-nav { flex: 1; overflow-y: auto; padding: 14px 12px; position: relative; z-index: 1; scrollbar-width: none; }
.sidebar-nav::-webkit-scrollbar { display: none; }
.nav-group-label { display: block; font-size: .575rem; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; color: rgba(255,255,255,.3); padding: 12px 10px 5px; }
.nav-item { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: var(--r-md); cursor: pointer; margin-bottom: 2px; transition: background .18s, color .18s; color: rgba(255,255,255,.62); font-size: .875rem; user-select: none; text-decoration: none; }
.nav-item:hover { background: rgba(255,255,255,.1); color: #fff; }
.nav-item.active { background: #fff; color: var(--brand); font-weight: 600; box-shadow: 0 2px 12px rgba(0,0,0,.15); }
.sidebar-footer { padding: 12px; border-top: 1px solid rgba(255,255,255,.1); position: relative; z-index: 1; }
.sidebar-user { display: flex; align-items: center; gap: 10px; padding: 9px 10px; border-radius: var(--r-md); margin-bottom: 3px; }
.s-avatar { width: 33px; height: 33px; border-radius: 50%; background: rgba(255,255,255,.15); border: 2px solid rgba(255,255,255,.2); display: flex; align-items: center; justify-content: center; font-size: .7rem; font-weight: 600; color: #fff; flex-shrink: 0; }
.s-name { font-size: .8125rem; font-weight: 600; color: #fff; line-height: 1.2; }
.s-role { font-size: .625rem; color: rgba(255,255,255,.45); }
.sidebar-logout { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: var(--r-md); cursor: pointer; color: rgba(255,120,120,.8); font-size: .8125rem; transition: all .18s; border: none; background: none; width: 100%; }
.sidebar-logout:hover { background: rgba(244,63,94,.12); color: #ff8080; }

/* ── MAIN WRAPPER ── */
.main-wrapper { flex: 1; display: flex; flex-direction: column; min-width: 0; overflow: hidden; }

/* ── TOPBAR ── */
.topbar { height: var(--topbar-h); background: var(--card); border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; padding: 0 24px; flex-shrink: 0; }
.breadcrumb { display: flex; align-items: center; gap: 6px; font-size: .875rem; }
.bc-sep { color: var(--text-faint); }
.bc-parent { color: var(--text-muted); }
.bc-current { font-weight: 600; color: var(--text); }
.topbar-right { display: flex; align-items: center; gap: 10px; }
.date-range { display: flex; align-items: center; gap: 6px; background: var(--canvas); border: 1px solid var(--border-mid); border-radius: var(--r-md); padding: 6px 12px; font-size: .8rem; color: var(--text-muted); }
.date-range input[type=date] { background: transparent; border: none; outline: none; font-family: 'Fredoka', sans-serif; font-size: .8rem; color: var(--text-muted); width: 108px; }
.t-avatar { width: 36px; height: 36px; border-radius: 50%; background: var(--brand); display: flex; align-items: center; justify-content: center; font-size: .7rem; font-weight: 600; color: #fff; cursor: pointer; border: 2px solid #fff; box-shadow: 0 0 0 2px var(--brand-glass); }

/* ── PAGE CONTENT ── */
.page-content { flex: 1; overflow-y: auto; padding: 28px; scrollbar-width: thin; scrollbar-color: rgba(0,0,0,.08) transparent; }

/* ── DASHBOARD ── */
.db-header { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 22px; }
.db-title { font-size: 1.5rem; font-weight: 600; }
.db-sub { font-size: .875rem; color: var(--text-muted); margin-top: 2px; }
.period-wrap { display: flex; gap: 6px; }
.period-btn { padding: 5px 13px; border-radius: var(--r-pill); font-size: .8rem; font-weight: 500; cursor: pointer; border: 1px solid var(--border-mid); background: transparent; color: var(--text-muted); transition: all .18s; font-family: 'Fredoka', sans-serif; }
.period-btn.active, .period-btn:hover { background: var(--brand); color: #fff; border-color: var(--brand); }

/* ── KPI CARDS ── */
.kpi-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 14px; margin-bottom: 16px; }
.kpi-card { background: var(--card); border-radius: var(--r-xl); padding: 18px 18px 14px; box-shadow: var(--shadow-sm); border: 1px solid var(--border); position: relative; overflow: hidden; transition: box-shadow .2s, transform .2s; cursor: default; }
.kpi-card:hover { box-shadow: var(--shadow-md); transform: translateY(-2px); }
.kpi-accent { position: absolute; top: 0; left: 0; right: 0; height: 3px; border-radius: var(--r-xl) var(--r-xl) 0 0; }
.kpi-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
.kpi-icon { width: 34px; height: 34px; border-radius: var(--r-md); display: flex; align-items: center; justify-content: center; font-size: .8rem; }
.kpi-trend { display: flex; align-items: center; gap: 3px; font-size: .6rem; font-weight: 500; padding: 3px 7px; border-radius: var(--r-pill); }
.kpi-trend.up { background: rgba(16,185,129,.1); color: var(--emerald); }
.kpi-trend.down { background: rgba(244,63,94,.1); color: var(--rose); }
.kpi-value { font-size: 1.9rem; font-weight: 600; line-height: 1; margin-bottom: 3px; }
.kpi-label { font-size: .8rem; color: var(--text-muted); }
.kpi-bar { margin-top: 12px; height: 3px; background: rgba(0,0,0,.06); border-radius: 99px; overflow: hidden; }
.kpi-fill { height: 100%; border-radius: 99px; }

/* ── REVENUE CARDS ── */
.rev-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 16px; }
.rev-card { border-radius: var(--r-xl); padding: 22px 26px; box-shadow: var(--shadow-sm); display: flex; align-items: center; justify-content: space-between; position: relative; overflow: hidden; }
.rev-card.dark { background: linear-gradient(135deg,var(--brand-deep),var(--brand)); color: #fff; }
.rev-card.light { background: var(--card); border: 1px solid var(--border); }
.rev-card::after { content: ''; position: absolute; right: -20px; top: -20px; width: 110px; height: 110px; border-radius: 50%; background: rgba(255,255,255,.06); }
.rev-label { font-size: .8rem; opacity: .65; margin-bottom: 5px; font-weight: 500; }
.rev-value { font-size: 1.65rem; font-weight: 600; line-height: 1.15; }
.rev-unit { font-size: .8rem; opacity: .55; margin-left: 3px; }
.rev-icon { font-size: 2.25rem; opacity: .15; }

/* ── TABLE ── */
.tbl-card { background: var(--card); border-radius: var(--r-xl); box-shadow: var(--shadow-sm); border: 1px solid var(--border); overflow: hidden; }
.tbl-head { padding: 14px 20px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
.tbl-title { font-size: .9375rem; font-weight: 600; }
.tbl-cta { font-size: .8rem; color: var(--brand); cursor: pointer; font-weight: 500; }
table.dt { width: 100%; border-collapse: collapse; }
table.dt thead th { padding: 9px 18px; font-size: .6rem; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; color: var(--text-faint); background: var(--canvas); border-bottom: 1px solid var(--border); text-align: left; }
table.dt tbody td { padding: 13px 18px; font-size: .875rem; border-bottom: 1px solid var(--border); }
table.dt tbody tr:last-child td { border-bottom: none; }
table.dt tbody tr:hover td { background: var(--canvas); }
.badge { display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: var(--r-pill); font-size: .7rem; font-weight: 500; }
.badge::before { content: ''; width: 5px; height: 5px; border-radius: 50%; background: currentColor; display: block; }
.badge.actif { background: rgba(16,185,129,.1); color: var(--emerald); }
.badge.attente { background: rgba(245,158,11,.1); color: var(--amber); }
.badge.refuse { background: rgba(244,63,94,.1); color: var(--rose); }
.act-btn { width: 27px; height: 27px; border-radius: var(--r-sm); border: 1px solid var(--border-mid); background: transparent; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; font-size: .7rem; color: var(--text-muted); transition: all .15s; }
.act-btn:hover { background: var(--brand-glass); color: var(--brand); border-color: var(--brand); }
.act-btn.del:hover { background: rgba(244,63,94,.08); color: var(--rose); border-color: var(--rose); }

/* ── FORMS ── */
.fp { max-width: 840px; margin: 0 auto; }
.fp-hdr { margin-bottom: 22px; }
.fp-title { font-size: 1.375rem; font-weight: 600; margin-bottom: 3px; }
.fp-sub { font-size: .875rem; color: var(--text-muted); }
.fs { background: var(--card); border-radius: var(--r-xl); padding: 22px 26px; margin-bottom: 14px; box-shadow: var(--shadow-sm); border: 1px solid var(--border); }
.fs.dark-s { background: #13122a; border-color: transparent; }
.fs.sim-s { background: linear-gradient(135deg,rgba(67,67,143,.04),rgba(67,67,143,.08)); border: 1.5px solid rgba(67,67,143,.15); }
.fs.upload-s { background: var(--card); border: 1.5px dashed var(--border-mid); }
.s-head { display: flex; align-items: center; gap: 13px; margin-bottom: 18px; padding-bottom: 15px; border-bottom: 1px solid var(--border); }
.dark-s .s-head { border-bottom-color: rgba(255,255,255,.07); }
.s-num { width: 33px; height: 33px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: .9rem; font-weight: 600; flex-shrink: 0; color: #fff; }
.s-ttl { font-size: .9375rem; font-weight: 600; }
.dark-s .s-ttl { color: rgba(255,255,255,.9); }
.s-desc { font-size: .8rem; color: var(--text-muted); margin-top: 1px; }
.dark-s .s-desc { color: rgba(255,255,255,.35); }
.s-ico { margin-left: auto; font-size: 1.15rem; color: rgba(0,0,0,.1); }
.fg { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.fg .s2 { grid-column: span 2; }
.fg-3 { grid-template-columns: 1fr 1fr 1fr; }
.fl { display: flex; flex-direction: column; gap: 14px; }
.fl-lbl { display: block; font-size: .625rem; font-weight: 500; letter-spacing: .09em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 5px; }
.dark-s .fl-lbl { color: rgba(255,255,255,.3); }
.fi { width: 100%; background: var(--canvas); border: 1.5px solid var(--border-mid); border-radius: var(--r-md); padding: 10px 14px; font-family: 'Fredoka', sans-serif; font-size: .9375rem; color: var(--text); outline: none; transition: border-color .18s, box-shadow .18s, background .18s; }
.fi:focus { border-color: var(--brand); box-shadow: 0 0 0 3px rgba(67,67,143,.1); background: var(--card); }
.fi::placeholder { color: var(--text-faint); }
.fi:disabled, .fi[readonly] { background: rgba(0,0,0,.04); color: var(--text-faint); cursor: not-allowed; }
.dark-s .fi { background: rgba(255,255,255,.05); border-color: rgba(255,255,255,.08); color: rgba(255,255,255,.9); }
select.fi { cursor: pointer; }
textarea.fi { resize: vertical; min-height: 80px; }
.rib-row { display: grid; grid-template-columns: 1fr 1fr 2fr .5fr; gap: 8px; }
.rib-row .fi { text-align: center; font-family: monospace; font-size: .875rem; }
.sub-btn { width: 100%; background: linear-gradient(135deg, var(--brand), var(--brand-light)); color: #fff; border: none; border-radius: var(--r-xl); padding: 15px; font-family: 'Fredoka', sans-serif; font-size: 1rem; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; cursor: pointer; box-shadow: var(--shadow-brand); transition: transform .18s, box-shadow .18s; margin-bottom: 32px; margin-top: 4px; }
.sub-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(67,67,143,.4); }
.pdf-btn { display: inline-flex; align-items: center; gap: 8px; margin-top: 14px; background: var(--rose); color: #fff; border: none; border-radius: var(--r-md); padding: 8px 16px; font-family: 'Fredoka', sans-serif; font-size: .8rem; font-weight: 500; cursor: pointer; transition: all .18s; }
.upload-row { display: flex; align-items: center; justify-content: space-between; padding: 10px 13px; background: var(--canvas); border-radius: var(--r-md); border: 1px solid var(--border); margin-bottom: 8px; font-size: .875rem; }
.sim-result { background: var(--brand); color: #fff; border-radius: var(--r-xl); padding: 18px 22px; display: flex; align-items: center; justify-content: space-between; margin-top: 18px; }
.sim-res-lbl { font-size: .75rem; opacity: .65; margin-bottom: 3px; }
.sim-res-val { font-size: 2.1rem; font-weight: 600; }
.amort-wrap { background: #fff; border-radius: var(--r-lg); padding: 18px; margin-top: 14px; overflow: hidden; }
.amort-cap { font-size: .6rem; text-transform: uppercase; letter-spacing: .1em; color: var(--text-faint); font-weight: 500; margin-bottom: 10px; }
table.amort { width: 100%; border-collapse: collapse; }
table.amort thead th { padding: 7px 10px; font-size: .6rem; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; color: var(--text-faint); background: var(--canvas); border-bottom: 1px solid var(--border); text-align: left; }
table.amort tbody td { padding: 7px 10px; font-size: .8rem; border-bottom: 1px solid var(--border); }
```

- [ ] **Créer `src/styles/animations.css`**

```css
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
}
.fu  { animation: fadeUp .38s ease both; }
.fu2 { animation: fadeUp .38s ease .07s both; }
.fu3 { animation: fadeUp .38s ease .14s both; }
.fu4 { animation: fadeUp .38s ease .21s both; }
```

- [ ] **Commit**

```bash
git add index.html src/styles/
git commit -m "feat: css foundation — tailwind v4 + css vars + fredoka"
```

---

## Task 3 — AuthContext

**Files:**
- Create: `src/context/AuthContext.jsx`
- Modify: `src/main.jsx`

- [ ] **Créer `src/context/AuthContext.jsx`**

```jsx
import { createContext, useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null)

  useEffect(() => {
    const storedUser = sessionStorage.getItem('moke_user')
    const storedRole = sessionStorage.getItem('moke_role')
    if (storedUser && storedRole) {
      setUser(JSON.parse(storedUser))
      setRole(storedRole)
    }
  }, [])

  function login(selectedRole, username) {
    const userData = { username }
    setUser(userData)
    setRole(selectedRole)
    sessionStorage.setItem('moke_user', JSON.stringify(userData))
    sessionStorage.setItem('moke_role', selectedRole)
  }

  function logout() {
    setUser(null)
    setRole(null)
    sessionStorage.removeItem('moke_user')
    sessionStorage.removeItem('moke_role')
  }

  return (
    <AuthContext.Provider value={{ user, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
```

- [ ] **Mettre à jour `src/main.jsx`**

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import AppRouter from './router/AppRouter.jsx'
import './styles/index.css'
import './styles/animations.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
```

- [ ] **Commit**

```bash
git add src/context/AuthContext.jsx src/main.jsx
git commit -m "feat: auth context with sessionStorage persistence"
```

---

## Task 4 — Router + ProtectedRoute

**Files:**
- Create: `src/router/AppRouter.jsx`

- [ ] **Créer `src/router/AppRouter.jsx`**

```jsx
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import LandingPage from '../pages/Landing/LandingPage.jsx'
import LoginPage from '../pages/Login/LoginPage.jsx'
import AppShell from '../components/layout/AppShell.jsx'
import DashboardPage from '../pages/backoffice/Dashboard/DashboardPage.jsx'
import NouveauDossierPage from '../pages/backoffice/NouveauDossier/NouveauDossierPage.jsx'
import ListeDossiersPage from '../pages/backoffice/Dossiers/ListeDossiersPage.jsx'
import EditMandatPage from '../pages/backoffice/Mandat/EditMandatPage.jsx'
import ListePartenairesFinPage from '../pages/backoffice/Partenaires/ListePartenairesFinPage.jsx'
import CreerPartenaireFinPage from '../pages/backoffice/Partenaires/CreerPartenaireFinPage.jsx'
import ListePartenairesEntPage from '../pages/backoffice/Partenaires/ListePartenairesEntPage.jsx'
import CreerPartenairesEntPage from '../pages/backoffice/Partenaires/CreerPartenairesEntPage.jsx'
import ListeAgentsPage from '../pages/backoffice/Agents/ListeAgentsPage.jsx'
import CreerAgentPage from '../pages/backoffice/Agents/CreerAgentPage.jsx'
import ParametresPage from '../pages/backoffice/Parametres/ParametresPage.jsx'

function ProtectedRoute({ children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return children
}

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/backoffice"
        element={<ProtectedRoute><AppShell /></ProtectedRoute>}
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="nouveau-dossier" element={<NouveauDossierPage />} />
        <Route path="dossiers" element={<ListeDossiersPage />} />
        <Route path="mandat" element={<EditMandatPage />} />
        <Route path="partenaires/fin" element={<ListePartenairesFinPage />} />
        <Route path="partenaires/fin/creer" element={<CreerPartenaireFinPage />} />
        <Route path="partenaires/ent" element={<ListePartenairesEntPage />} />
        <Route path="partenaires/ent/creer" element={<CreerPartenairesEntPage />} />
        <Route path="agents" element={<ListeAgentsPage />} />
        <Route path="agents/creer" element={<CreerAgentPage />} />
        <Route path="parametres" element={<ParametresPage />} />
      </Route>
    </Routes>
  )
}
```

- [ ] **Commit**

```bash
git add src/router/AppRouter.jsx
git commit -m "feat: app router with protected routes"
```

---

## Task 5 — Layout : AppShell + Sidebar + Topbar

**Files:**
- Create: `src/components/layout/AppShell.jsx`
- Create: `src/components/layout/Sidebar.jsx`
- Create: `src/components/layout/Topbar.jsx`

- [ ] **Créer `src/components/layout/Sidebar.jsx`**

```jsx
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

const MENU = {
  moke: [
    { group: 'Analytique', items: [
      { to: '/backoffice/dashboard', icon: 'fa-chart-pie', label: 'Dashboard Admin' },
    ]},
    { group: 'Gestion Crédit', items: [
      { to: '/backoffice/nouveau-dossier', icon: 'fa-file-medical', label: 'Nouveau Dossier' },
      { to: '/backoffice/dossiers', icon: 'fa-folder-tree', label: 'Liste Dossiers' },
      { to: '/backoffice/mandat', icon: 'fa-file-signature', label: 'Editer Mandat' },
    ]},
    { group: 'Partenaires', items: [
      { to: '/backoffice/partenaires/fin/creer', icon: 'fa-university', label: 'Créer Partenaire Fin' },
      { to: '/backoffice/partenaires/ent/creer', icon: 'fa-building', label: 'Créer Partenaire Ent' },
      { to: '/backoffice/partenaires/fin', icon: 'fa-list-check', label: 'Liste Partenaires Fin' },
      { to: '/backoffice/partenaires/ent', icon: 'fa-list-ul', label: 'Liste Partenaires Ent' },
    ]},
    { group: 'Équipe', items: [
      { to: '/backoffice/agents/creer', icon: 'fa-user-plus', label: 'Créer Agent' },
      { to: '/backoffice/agents', icon: 'fa-users-gear', label: 'Liste Agents' },
    ]},
    { group: 'Système', items: [
      { to: '/backoffice/parametres', icon: 'fa-cog', label: 'Paramètres' },
    ]},
  ],
  partenaire: [
    { group: 'Activité', items: [
      { to: '/backoffice/dashboard', icon: 'fa-chart-line', label: 'Dashboard Business' },
      { to: '/backoffice/nouveau-dossier', icon: 'fa-file-circle-plus', label: 'Nouveau Dossier' },
      { to: '/backoffice/dossiers', icon: 'fa-folder-tree', label: 'Liste Dossiers' },
      { to: '/backoffice/mandat', icon: 'fa-file-signature', label: 'Editer Mandat' },
    ]},
    { group: 'Équipe', items: [
      { to: '/backoffice/agents/creer', icon: 'fa-user-plus', label: 'Créer Agent' },
      { to: '/backoffice/agents', icon: 'fa-users', label: 'Liste Agents' },
    ]},
    { group: 'Système', items: [
      { to: '/backoffice/parametres', icon: 'fa-cog', label: 'Paramètres' },
    ]},
  ],
  banque: [
    { group: 'Activité', items: [
      { to: '/backoffice/dashboard', icon: 'fa-university', label: 'Dashboard Banque' },
      { to: '/backoffice/dossiers', icon: 'fa-folder-open', label: 'Liste Dossiers' },
    ]},
    { group: 'Équipe', items: [
      { to: '/backoffice/agents/creer', icon: 'fa-user-shield', label: 'Créer Agent' },
      { to: '/backoffice/agents', icon: 'fa-users-gear', label: 'Liste Agents' },
    ]},
    { group: 'Système', items: [
      { to: '/backoffice/parametres', icon: 'fa-cog', label: 'Paramètres' },
    ]},
  ],
}

const ROLE_LABEL = {
  moke: 'Administration Centrale',
  partenaire: 'Portail Partenaire',
  banque: 'Interface Bancaire',
}

export default function Sidebar() {
  const { user, role, logout } = useAuth()
  const navigate = useNavigate()
  const groups = MENU[role] || MENU.moke

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-logo">mokémoké</span>
        <span className="sidebar-badge">{ROLE_LABEL[role]}</span>
      </div>

      <nav className="sidebar-nav">
        {groups.map(({ group, items }) => (
          <div key={group}>
            <span className="nav-group-label">{group}</span>
            {items.map(({ to, icon, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
              >
                <i className={`fas ${icon}`} style={{ width: 18, textAlign: 'center', fontSize: '.75rem', flexShrink: 0 }} />
                <span style={{ fontSize: '.8rem', textTransform: 'uppercase', letterSpacing: '.04em' }}>{label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="s-avatar">{user?.username?.slice(0,2).toUpperCase() || 'MK'}</div>
          <div>
            <div className="s-name">{user?.username || 'Admin'}</div>
            <div className="s-role">{ROLE_LABEL[role]}</div>
          </div>
        </div>
        <button className="sidebar-logout" onClick={handleLogout}>
          <i className="fas fa-sign-out-alt" />
          Déconnexion
        </button>
      </div>
    </aside>
  )
}
```

- [ ] **Créer `src/components/layout/Topbar.jsx`**

```jsx
import { useLocation } from 'react-router-dom'

const TITLES = {
  '/backoffice/dashboard': ['Back Office', 'Dashboard'],
  '/backoffice/nouveau-dossier': ['Gestion Crédit', 'Nouveau Dossier'],
  '/backoffice/dossiers': ['Gestion Crédit', 'Liste Dossiers'],
  '/backoffice/mandat': ['Gestion Crédit', 'Editer Mandat'],
  '/backoffice/partenaires/fin': ['Partenaires', 'Partenaires Financiers'],
  '/backoffice/partenaires/fin/creer': ['Partenaires', 'Créer Partenaire Fin'],
  '/backoffice/partenaires/ent': ['Partenaires', 'Partenaires Entreprises'],
  '/backoffice/partenaires/ent/creer': ['Partenaires', 'Créer Partenaire Ent'],
  '/backoffice/agents': ['Équipe', 'Liste Agents'],
  '/backoffice/agents/creer': ['Équipe', 'Créer Agent'],
  '/backoffice/parametres': ['Système', 'Paramètres'],
}

export default function Topbar() {
  const { pathname } = useLocation()
  const [parent, current] = TITLES[pathname] || ['Back Office', 'Dashboard']

  return (
    <header className="topbar">
      <div className="breadcrumb">
        <span className="bc-parent">{parent}</span>
        <span className="bc-sep">/</span>
        <span className="bc-current">{current}</span>
      </div>
      <div className="topbar-right">
        <div className="date-range">
          <input type="date" />
          <span style={{ color: 'var(--text-faint)', fontSize: '.8rem' }}>au</span>
          <input type="date" />
        </div>
        <div className="t-avatar">MK</div>
      </div>
    </header>
  )
}
```

- [ ] **Créer `src/components/layout/AppShell.jsx`**

```jsx
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'

export default function AppShell() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-wrapper">
        <Topbar />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
```

- [ ] **Vérifier le dev server** — `npm run dev`, naviguer vers `/login` puis `/backoffice/dashboard` (page vide mais shell visible)

- [ ] **Commit**

```bash
git add src/components/layout/
git commit -m "feat: app shell layout with sidebar + topbar"
```

---

## Task 6 — UI Atoms : KpiCard + StatusBadge + DataTable

**Files:**
- Create: `src/components/ui/KpiCard.jsx`
- Create: `src/components/ui/StatusBadge.jsx`
- Create: `src/components/ui/DataTable.jsx`

- [ ] **Créer `src/components/ui/KpiCard.jsx`**

```jsx
// Props: label, value, trend ('+12%'), trendDir ('up'|'down'|'flat'), accent (couleur CSS), icon (fa class), fill (0-100)
export default function KpiCard({ label, value, trend, trendDir = 'up', accent, icon, fill = 60 }) {
  return (
    <div className="kpi-card fu">
      <div className="kpi-accent" style={{ background: accent }} />
      <div className="kpi-top">
        <div className="kpi-icon" style={{ background: accent + '1a' }}>
          <i className={`fas ${icon}`} style={{ color: accent }} />
        </div>
        {trend && (
          <span className={`kpi-trend ${trendDir}`}>
            <i className={`fas fa-arrow-${trendDir === 'up' ? 'up' : trendDir === 'down' ? 'down' : 'right'}`} />
            {trend}
          </span>
        )}
      </div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-label">{label}</div>
      <div className="kpi-bar">
        <div className="kpi-fill" style={{ width: `${fill}%`, background: accent }} />
      </div>
    </div>
  )
}
```

- [ ] **Créer `src/components/ui/StatusBadge.jsx`**

```jsx
// status: 'actif' | 'attente' | 'refuse'
export default function StatusBadge({ status }) {
  const labels = { actif: 'Actif', attente: 'En attente', refuse: 'Refusé' }
  return <span className={`badge ${status}`}>{labels[status] || status}</span>
}
```

- [ ] **Créer `src/components/ui/DataTable.jsx`**

```jsx
// headers: string[], rows: ReactNode[][], onAdd: fn, addLabel: string
export default function DataTable({ title, headers, rows, onAdd, addLabel = 'Ajouter' }) {
  return (
    <div className="tbl-card fu2">
      <div className="tbl-head">
        <div className="tbl-title">{title}</div>
        {onAdd && (
          <span
            onClick={onAdd}
            style={{ fontSize: '.8rem', background: 'var(--brand)', color: '#fff', padding: '6px 14px', borderRadius: 'var(--r-pill)', cursor: 'pointer', fontWeight: 500 }}
          >
            <i className="fas fa-plus" style={{ marginRight: 5 }} />{addLabel}
          </span>
        )}
      </div>
      <table className="dt">
        <thead>
          <tr>{headers.map(h => <th key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
```

- [ ] **Commit**

```bash
git add src/components/ui/
git commit -m "feat: kpi card, status badge, data table atoms"
```

---

## Task 7 — LandingPage

**Files:**
- Create: `src/pages/Landing/LandingPage.jsx`

- [ ] **Créer `src/pages/Landing/LandingPage.jsx`**

Lire le contenu de `index.html` (actuellement la landing page statique dans la racine du projet Vite) et le convertir en JSX. Les points clés :
- `class` → `className`
- `onclick` → `onClick`
- Remplacer `<a href="login.html">` par `<Link to="/login">` de react-router-dom
- Supprimer les balises `<html>`, `<head>`, `<body>` — garder uniquement le contenu du `<body>`
- Supprimer `<link rel="stylesheet" href="/style.css">` et `<script src="/main.js">` — les styles viennent de `src/styles/index.css`
- Conserver les CDN Tailwind et Font Awesome dans `index.html` (racine) ou migrer Font Awesome via `<link>` dans `index.html`

```jsx
import { Link } from 'react-router-dom'

export default function LandingPage() {
  // Coller ici le JSX converti depuis le body de index.html (landing)
  // Exemple de la section nav :
  return (
    <div>
      {/* Contenu converti depuis mokemoke_newsite-04.html */}
      {/* Remplacer href="login.html" par <Link to="/login"> */}
    </div>
  )
}
```

> **Note :** La landing page est longue (~300 lignes HTML). Lire `index.html` dans la racine du projet et convertir mécaniquement. Les classes Tailwind restent identiques.

- [ ] **Ajouter Font Awesome dans `index.html` (racine Vite)**

```html
<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
```

- [ ] **Commit**

```bash
git add src/pages/Landing/ index.html
git commit -m "feat: landing page component"
```

---

## Task 8 — LoginPage

**Files:**
- Create: `src/pages/Login/LoginPage.jsx`

- [ ] **Créer `src/pages/Login/LoginPage.jsx`**

```jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

const ROLES = [
  { id: 'moke',      icon: 'fa-user-shield', label: 'MokéMoké' },
  { id: 'partenaire', icon: 'fa-store',       label: 'Partenaire' },
  { id: 'banque',    icon: 'fa-university',  label: 'Banque' },
]

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState('moke')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [code2fa, setCode2fa] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    login(selectedRole, username || 'Admin')
    navigate('/backoffice/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'var(--canvas)' }}>
      <div style={{ background: '#fff', padding: '2rem', borderRadius: '1.5rem', boxShadow: '0 20px 60px rgba(0,0,0,.1)', width: '100%', maxWidth: 420, borderTop: '8px solid var(--brand)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--brand)', letterSpacing: '-.5px' }}>mokémoké</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.15em', marginTop: '.5rem' }}>Plateforme de Facilitation de Crédit</p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
          {ROLES.map(r => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelectedRole(r.id)}
              style={{
                width: 80, height: 80, border: `2px solid ${selectedRole === r.id ? 'var(--brand)' : '#e2e8f0'}`,
                borderRadius: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', gap: '.5rem', cursor: 'pointer',
                background: selectedRole === r.id ? 'rgba(67,67,143,.06)' : '#fff',
                transition: 'all .18s',
              }}
            >
              <i className={`fas ${r.icon}`} style={{ fontSize: '1.2rem', color: selectedRole === r.id ? 'var(--brand)' : 'var(--text-muted)' }} />
              <span style={{ fontSize: '.625rem', fontWeight: 700, color: selectedRole === r.id ? 'var(--brand)' : 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.05em' }}>{r.label}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '.625rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: '.25rem' }}>Username</label>
            <input className="fi" type="text" placeholder="Entrez votre identifiant" value={username} onChange={e => setUsername(e.target.value)} required />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '.625rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: '.25rem' }}>Mot de passe</label>
            <input className="fi" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <div style={{ background: 'rgba(67,67,143,.06)', padding: '1rem', borderRadius: '.75rem', border: '1px solid rgba(67,67,143,.12)' }}>
            <label style={{ display: 'block', textAlign: 'center', fontSize: '.625rem', fontWeight: 700, color: 'var(--brand)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: '.5rem' }}>Code de Sécurité (2FA)</label>
            <input className="fi" type="text" maxLength={6} placeholder="000000" value={code2fa} onChange={e => setCode2fa(e.target.value)} style={{ textAlign: 'center', letterSpacing: '.5em', fontSize: '1.2rem' }} />
          </div>
          <button type="submit" className="sub-btn" style={{ marginBottom: 0, marginTop: '.5rem' }}>Connexion</button>
        </form>
      </div>
    </div>
  )
}
```

- [ ] **Commit**

```bash
git add src/pages/Login/
git commit -m "feat: login page with role selection"
```

---

## Task 9 — DashboardPage

**Files:**
- Create: `src/pages/backoffice/Dashboard/DashboardPage.jsx`

- [ ] **Créer `src/pages/backoffice/Dashboard/DashboardPage.jsx`**

```jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import KpiCard from '../../../components/ui/KpiCard.jsx'
import StatusBadge from '../../../components/ui/StatusBadge.jsx'

const KPI_DATA = [
  { label: 'Nombre de dossiers', value: '1,284', trend: '+8%',  trendDir: 'up',   accent: 'var(--brand)',   icon: 'fa-folder',        fill: 68 },
  { label: 'Dossiers acceptés',  value: '856',   trend: '+12%', trendDir: 'up',   accent: 'var(--emerald)', icon: 'fa-check-circle',  fill: 66 },
  { label: 'En attente',         value: '312',   trend: '-3%',  trendDir: 'down', accent: 'var(--amber)',   icon: 'fa-clock',         fill: 24 },
  { label: 'Refusés',            value: '116',   trend: '-5%',  trendDir: 'down', accent: 'var(--rose)',    icon: 'fa-times-circle',  fill: 9 },
]

const ACTIVITES = [
  { partenaire: 'AssurSwap',  dossiers: 124, volume: '45,000,000 CFA', status: 'actif' },
  { partenaire: 'BGFI Bank',  dossiers: 89,  volume: '32,400,000 CFA', status: 'actif' },
  { partenaire: 'FINCA RDC',  dossiers: 61,  volume: '18,200,000 CFA', status: 'attente' },
  { partenaire: 'Samsung RDC', dossiers: 47, volume: '12,600,000 CFA', status: 'actif' },
]

const PERIODS = ['7J', '30J', '3M', '1AN']

export default function DashboardPage() {
  const [activePeriod, setActivePeriod] = useState('30J')
  const navigate = useNavigate()

  return (
    <div>
      <div className="db-header fu">
        <div>
          <div className="db-title">Vue d'ensemble</div>
          <div className="db-sub">Toutes les métriques de la plateforme</div>
        </div>
        <div className="period-wrap">
          {PERIODS.map(p => (
            <button
              key={p}
              className={`period-btn${activePeriod === p ? ' active' : ''}`}
              onClick={() => setActivePeriod(p)}
            >{p}</button>
          ))}
        </div>
      </div>

      <div className="kpi-grid">
        {KPI_DATA.map(k => <KpiCard key={k.label} {...k} />)}
      </div>

      <div className="rev-grid fu2">
        <div className="rev-card dark">
          <div>
            <div className="rev-label">Chiffre d'Affaire Total Crédit</div>
            <div className="rev-value">452,000,000 <span className="rev-unit">CFA</span></div>
            <div className="rev-delta"><i className="fas fa-arrow-up" /> +18% vs période préc.</div>
          </div>
          <i className="fas fa-sack-dollar rev-icon" />
        </div>
        <div className="rev-card light">
          <div>
            <div className="rev-label" style={{ color: 'var(--text-muted)' }}>Derniers Dossiers Acceptés</div>
            <div style={{ marginTop: 8 }}>
              {[['Jean Dupont', '1,200,000 CFA'], ['Marie Kone', '450,000 CFA']].map(([n, v]) => (
                <div key={n} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: '.875rem' }}>
                  <span style={{ fontWeight: 500 }}>{n}</span>
                  <span style={{ color: 'var(--brand)', fontWeight: 600 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="tbl-card fu3">
        <div className="tbl-head">
          <div className="tbl-title">Activités Récentes & Classements</div>
          <span className="tbl-cta" onClick={() => navigate('/backoffice/partenaires/fin')}>
            Voir tout <i className="fas fa-arrow-right" style={{ fontSize: '.65rem' }} />
          </span>
        </div>
        <table className="dt">
          <thead>
            <tr>
              <th>Partenaire / Banque</th><th>Dossiers</th><th>Volume</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            {ACTIVITES.map(a => (
              <tr key={a.partenaire}>
                <td><strong>{a.partenaire}</strong></td>
                <td>{a.dossiers}</td>
                <td>{a.volume}</td>
                <td><StatusBadge status={a.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
```

- [ ] **Vérifier dans le navigateur** — `npm run dev`, se connecter, vérifier que le dashboard s'affiche avec les KPI cards et la table.

- [ ] **Commit**

```bash
git add src/pages/backoffice/Dashboard/
git commit -m "feat: dashboard page with kpi cards and activity table"
```

---

## Task 10 — Pages Partenaires (Créer + Listes)

**Files:**
- Create: `src/pages/backoffice/Partenaires/CreerPartenaireFinPage.jsx`
- Create: `src/pages/backoffice/Partenaires/CreerPartenairesEntPage.jsx`
- Create: `src/pages/backoffice/Partenaires/ListePartenairesFinPage.jsx`
- Create: `src/pages/backoffice/Partenaires/ListePartenairesEntPage.jsx`

- [ ] **Créer `src/pages/backoffice/Partenaires/CreerPartenaireFinPage.jsx`**

Convertir le formulaire de `backoffice.html` → fonction `formFin()` en JSX React. Les points de conversion :
- Template literals HTML → JSX
- `class` → `className`
- Les `<input>` sans closing tag → `<input />`
- Chaque section `.fs` devient un `<div className="fs fu2">`

```jsx
export default function CreerPartenaireFinPage() {
  return (
    <div className="fp">
      <div className="fp-hdr fu">
        <div className="fp-title">Créer un Partenaire Financier</div>
        <div className="fp-sub">Enregistrement d'une nouvelle institution bancaire ou EMF</div>
      </div>

      <div className="fs fu2">
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--sky)' }}><i className="fas fa-id-card" /></div>
          <div><div className="s-ttl">Identifiants du dossier</div></div>
        </div>
        <div className="fg">
          <div>
            <label className="fl-lbl">ID Partenaire</label>
            <input className="fi" defaultValue="FIN-2026-XXXX" readOnly style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--brand)', cursor: 'not-allowed', opacity: .8 }} />
          </div>
          <div>
            <label className="fl-lbl">Type de Partenaire</label>
            <select className="fi">
              <option value="" disabled>Choisir...</option>
              <option value="banque">Banque</option>
              <option value="microfinance">Microfinance</option>
            </select>
          </div>
          <div>
            <label className="fl-lbl">Profil Utilisateur</label>
            <input className="fi" defaultValue="Admin" readOnly style={{ cursor: 'not-allowed', opacity: .7, fontWeight: 600 }} />
          </div>
        </div>
      </div>

      <div className="fs fu2" style={{ marginTop: 16 }}>
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--brand)' }}><i className="fas fa-university" /></div>
          <div><div className="s-ttl">Informations de l'institution</div></div>
        </div>
        <div className="fg">
          <div><label className="fl-lbl">Nom / Enseigne</label><input className="fi" placeholder="Ex: BGFI Bank RDC" required /></div>
          <div><label className="fl-lbl">Secteur d'activité</label><input className="fi" defaultValue="Banque et Finance" /></div>
          <div><label className="fl-lbl">Pays</label><input className="fi" placeholder="Ex: RDC" /></div>
          <div><label className="fl-lbl">Ville</label><input className="fi" placeholder="Ex: Kinshasa" /></div>
          <div><label className="fl-lbl">Commune</label><input className="fi" placeholder="Ex: Gombe" /></div>
          <div><label className="fl-lbl">Contact (Tél. / Email)</label><input className="fi" placeholder="+243... / contact@banque.com" required /></div>
          <div className="s2"><label className="fl-lbl">Adresse Physique (Siège)</label><input className="fi" placeholder="N°, Boulevard, Référence..." /></div>
        </div>
      </div>

      <div className="fs fu2" style={{ marginTop: 16 }}>
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--emerald)' }}><i className="fas fa-landmark" /></div>
          <div><div className="s-ttl">Information de Règlement</div></div>
        </div>
        <div className="fg">
          <div><label className="fl-lbl">Banque de Règlement</label><input className="fi" placeholder="Nom de la banque pour les flux" /></div>
          <div className="s2">
            <label className="fl-lbl">RIB du Partenaire (24 caractères)</label>
            <div className="rib-row">
              <input className="fi" placeholder="Code Banque" maxLength={5} />
              <input className="fi" placeholder="Guichet" maxLength={5} />
              <input className="fi" placeholder="N° Compte" maxLength={11} style={{ color: 'var(--brand)', fontWeight: 700 }} />
              <input className="fi" placeholder="Clé" maxLength={2} />
            </div>
          </div>
        </div>
      </div>

      <button className="sub-btn fu3" style={{ marginTop: 24 }}>
        <i className="fas fa-plus-circle" style={{ marginRight: 8 }} />
        Enregistrer le Partenaire Financier
      </button>
    </div>
  )
}
```

- [ ] **Créer `src/pages/backoffice/Partenaires/CreerPartenairesEntPage.jsx`**

Même logique — convertir `formEnt()` de `backoffice.html` en JSX :

```jsx
export default function CreerPartenairesEntPage() {
  return (
    <div className="fp">
      <div className="fp-hdr fu">
        <div className="fp-title">Créer un Partenaire Entreprise</div>
        <div className="fp-sub">Remplissez les informations pour configurer le compte partenaire</div>
      </div>

      <div className="fs fu2">
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--amber)' }}><i className="fas fa-id-badge" /></div>
          <div><div className="s-ttl">Identifiants du compte</div></div>
        </div>
        <div className="fg">
          <div><label className="fl-lbl">ID Partenaire</label><input className="fi" defaultValue="ENT-2026-0045" readOnly style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--brand)', cursor: 'not-allowed', opacity: .8 }} /></div>
          <div><label className="fl-lbl">Username</label><input className="fi" placeholder="Ex: samsung_rdc" required /></div>
          <div><label className="fl-lbl">Type Profil</label><input className="fi" defaultValue="Super Admin" readOnly style={{ cursor: 'not-allowed', opacity: .7, fontWeight: 600 }} /></div>
        </div>
      </div>

      <div className="fs fu2" style={{ marginTop: 16 }}>
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--brand)' }}><i className="fas fa-briefcase" /></div>
          <div><div className="s-ttl">Informations de l'entreprise</div></div>
        </div>
        <div className="fg">
          <div><label className="fl-lbl">Nom / Enseigne</label><input className="fi" placeholder="Nom officiel de l'entreprise" required /></div>
          <div>
            <label className="fl-lbl">Secteur d'activité</label>
            <select className="fi">
              <option value="" disabled>Choisir un secteur...</option>
              <option>Commerce de détail</option>
              <option>Électronique / Informatique</option>
              <option>Automobile</option>
              <option>Assurance</option>
              <option>Énergie / Solaire</option>
            </select>
          </div>
          <div><label className="fl-lbl">Pays</label><input className="fi" placeholder="Ex: RDC" /></div>
          <div><label className="fl-lbl">Ville</label><input className="fi" placeholder="Ex: Kinshasa" /></div>
          <div><label className="fl-lbl">Commune</label><input className="fi" placeholder="Ex: Lemba" /></div>
          <div><label className="fl-lbl">Contact (Téléphone)</label><input className="fi" type="tel" placeholder="+243..." required /></div>
          <div><label className="fl-lbl">Mail</label><input className="fi" type="email" placeholder="contact@entreprise.com" required /></div>
          <div className="s2"><label className="fl-lbl">Adresse Physique</label><input className="fi" placeholder="N°, Avenue, Quartier..." /></div>
        </div>
      </div>

      <div className="fs fu2" style={{ marginTop: 16 }}>
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--sky)' }}><i className="fas fa-landmark" /></div>
          <div><div className="s-ttl">Information de Règlement</div></div>
        </div>
        <div className="fg">
          <div><label className="fl-lbl">Banque de l'Entreprise</label><input className="fi" placeholder="Ex: Rawbank" /></div>
          <div><label className="fl-lbl">RIB (Coordonnées bancaires)</label><input className="fi" placeholder="Code / Guichet / Compte / Clé" style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--brand)' }} /></div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
        <button className="sub-btn fu3" style={{ flex: 1 }}>
          <i className="fas fa-check-circle" style={{ marginRight: 8 }} />
          Enregistrer le Partenaire Entreprise
        </button>
      </div>
    </div>
  )
}
```

- [ ] **Créer `src/pages/backoffice/Partenaires/ListePartenairesFinPage.jsx`**

```jsx
import { useNavigate } from 'react-router-dom'
import StatusBadge from '../../../components/ui/StatusBadge.jsx'
import DataTable from '../../../components/ui/DataTable.jsx'

const ROWS_FIN = [
  ['PAR-001', 'Banque', 'BGFI Bank', 'RDC', 'Kinshasa', '+243 89...', 'actif'],
  ['PAR-002', 'Microfinance', 'FINCA RDC', 'RDC', 'Lubumbashi', '+243 97...', 'attente'],
]

export default function ListePartenairesFinPage() {
  const navigate = useNavigate()
  const rows = ROWS_FIN.map(([id, type, nom, pays, ville, contact, status]) => [
    id, type, <strong>{nom}</strong>, pays, ville, contact,
    <StatusBadge status={status} />,
    <span style={{ display: 'flex', gap: 4 }}>
      <button className="act-btn"><i className="fas fa-eye" /></button>
      <button className="act-btn"><i className="fas fa-edit" /></button>
      <button className="act-btn del"><i className="fas fa-trash" /></button>
    </span>
  ])

  return (
    <div>
      <div className="fp-hdr fu"><div className="fp-title">Partenaires Financiers</div><div className="fp-sub">Gestion et suivi</div></div>
      <DataTable
        title="Partenaires Financiers"
        headers={['ID', 'Type', 'Nom', 'Pays', 'Ville', 'Contact', 'Statut', 'Actions']}
        rows={rows}
        onAdd={() => navigate('/backoffice/partenaires/fin/creer')}
        addLabel="Ajouter"
      />
    </div>
  )
}
```

- [ ] **Créer `src/pages/backoffice/Partenaires/ListePartenairesEntPage.jsx`**

```jsx
import { useNavigate } from 'react-router-dom'
import StatusBadge from '../../../components/ui/StatusBadge.jsx'
import DataTable from '../../../components/ui/DataTable.jsx'

const ROWS_ENT = [
  ['ENT-001', 'AssurSwap', 'Assurance', 'RDC', 'Kinshasa', 'actif'],
  ['ENT-002', 'Samsung RDC', 'Électronique', 'RDC', 'Kinshasa', 'actif'],
]

export default function ListePartenairesEntPage() {
  const navigate = useNavigate()
  const rows = ROWS_ENT.map(([id, nom, secteur, pays, ville, status]) => [
    id, <strong>{nom}</strong>, secteur, pays, ville,
    <StatusBadge status={status} />,
    <span style={{ display: 'flex', gap: 4 }}>
      <button className="act-btn"><i className="fas fa-eye" /></button>
      <button className="act-btn"><i className="fas fa-edit" /></button>
      <button className="act-btn del"><i className="fas fa-trash" /></button>
    </span>
  ])

  return (
    <div>
      <div className="fp-hdr fu"><div className="fp-title">Partenaires Entreprises</div><div className="fp-sub">Gestion et suivi</div></div>
      <DataTable
        title="Partenaires Entreprises"
        headers={['ID', 'Enseigne', 'Secteur', 'Pays', 'Ville', 'Statut', 'Actions']}
        rows={rows}
        onAdd={() => navigate('/backoffice/partenaires/ent/creer')}
      />
    </div>
  )
}
```

- [ ] **Commit**

```bash
git add src/pages/backoffice/Partenaires/
git commit -m "feat: partenaires pages — creer fin/ent + listes"
```

---

## Task 11 — Agents + Dossiers + Mandat + Parametres

**Files:**
- Create: `src/pages/backoffice/Agents/CreerAgentPage.jsx`
- Create: `src/pages/backoffice/Agents/ListeAgentsPage.jsx`
- Create: `src/pages/backoffice/Dossiers/ListeDossiersPage.jsx`
- Create: `src/pages/backoffice/Mandat/EditMandatPage.jsx`
- Create: `src/pages/backoffice/Parametres/ParametresPage.jsx`
- Create: `src/pages/backoffice/NouveauDossier/NouveauDossierPage.jsx`

- [ ] **Créer `src/pages/backoffice/Agents/CreerAgentPage.jsx`**

```jsx
export default function CreerAgentPage() {
  return (
    <div className="fp" style={{ maxWidth: 600 }}>
      <div className="fp-hdr fu"><div className="fp-title">Créer un Agent</div><div className="fp-sub">Ajouter un nouveau membre à l'équipe</div></div>
      <div className="fs fu2">
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--emerald)' }}><i className="fas fa-user-plus" /></div>
          <div><div className="s-ttl">Profil de l'agent</div></div>
        </div>
        <div className="fg">
          <div><label className="fl-lbl">ID Agent</label><input className="fi" defaultValue="AGT-2026-XXXX" readOnly style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--brand)', cursor: 'not-allowed', opacity: .8 }} /></div>
          <div>
            <label className="fl-lbl">Rôle</label>
            <select className="fi">
              <option>Agent Terrain</option>
              <option>Agent Validation</option>
              <option>Superviseur</option>
            </select>
          </div>
          <div><label className="fl-lbl">Nom</label><input className="fi" placeholder="Nom de famille" /></div>
          <div><label className="fl-lbl">Prénom</label><input className="fi" placeholder="Prénom" /></div>
          <div><label className="fl-lbl">Username</label><input className="fi" placeholder="identifiant unique" /></div>
          <div><label className="fl-lbl">Mot de passe</label><input className="fi" type="password" placeholder="••••••••" /></div>
        </div>
      </div>
      <button className="sub-btn fu3" style={{ background: 'linear-gradient(135deg,var(--emerald),#34d399)' }}>
        <i className="fas fa-user-check" style={{ marginRight: 8 }} />Créer l'agent
      </button>
    </div>
  )
}
```

- [ ] **Créer `src/pages/backoffice/Agents/ListeAgentsPage.jsx`**

```jsx
import { useNavigate } from 'react-router-dom'
import StatusBadge from '../../../components/ui/StatusBadge.jsx'
import DataTable from '../../../components/ui/DataTable.jsx'

const ROWS = [
  ['AGT-001', 'f.okongo', 'Superviseur', 'Okongo', 'Franck', 'actif'],
  ['AGT-002', 'm.kone', 'Agent Terrain', 'Koné', 'Marie', 'actif'],
]

export default function ListeAgentsPage() {
  const navigate = useNavigate()
  const rows = ROWS.map(([id, username, role, nom, prenom, status]) => [
    id, username, role, nom, prenom,
    <StatusBadge status={status} />,
    <span style={{ display: 'flex', gap: 4 }}>
      <button className="act-btn"><i className="fas fa-eye" /></button>
      <button className="act-btn"><i className="fas fa-edit" /></button>
      <button className="act-btn del"><i className="fas fa-trash" /></button>
    </span>
  ])

  return (
    <div>
      <div className="fp-hdr fu"><div className="fp-title">Agents MokéMoké</div><div className="fp-sub">Gestion et suivi</div></div>
      <DataTable title="Agents" headers={['ID','Username','Rôle','Nom','Prénom','Statut','Actions']} rows={rows} onAdd={() => navigate('/backoffice/agents/creer')} />
    </div>
  )
}
```

- [ ] **Créer `src/pages/backoffice/Dossiers/ListeDossiersPage.jsx`**

```jsx
import StatusBadge from '../../../components/ui/StatusBadge.jsx'
import DataTable from '../../../components/ui/DataTable.jsx'

const ROWS = [
  ['DOS-001', 'Jean Dupont', 'Smartphone Samsung', '1,200,000 CFA', 'BGFI Bank', 'actif'],
  ['DOS-002', 'Marie Koné', 'Réfrigérateur LG',   '450,000 CFA',   'FINCA RDC', 'attente'],
  ['DOS-003', 'Paul Mwamba', 'Panneau Solaire',   '800,000 CFA',   'Rawbank',   'refuse'],
]

export default function ListeDossiersPage() {
  const rows = ROWS.map(([ref, client, objet, montant, banque, status]) => [
    ref, client, objet, montant, banque,
    <StatusBadge status={status} />,
    <button className="act-btn"><i className="fas fa-eye" /></button>
  ])

  return (
    <div>
      <div className="fp-hdr fu"><div className="fp-title">Dossiers de Crédit</div><div className="fp-sub">Gestion et suivi</div></div>
      <DataTable title="Dossiers" headers={['Réf.','Client','Objet','Montant','Banque','Statut','Action']} rows={rows} />
    </div>
  )
}
```

- [ ] **Créer `src/pages/backoffice/Mandat/EditMandatPage.jsx`**

```jsx
export default function EditMandatPage() {
  return (
    <div className="fp" style={{ maxWidth: 700 }}>
      <div className="fp-hdr fu"><div className="fp-title">Editer le Mandat</div><div className="fp-sub">Document de recherche de financement</div></div>
      <div className="fs fu2" style={{ fontSize: '.875rem', lineHeight: 1.8 }}>
        <h2 style={{ textAlign: 'center', fontSize: '1.05rem', fontWeight: 600, marginBottom: 18, textTransform: 'uppercase' }}>Mandat de Recherche de Financement</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 14 }}>ENTRE LES SOUSSIGNÉS :</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
          <p><strong>Le Mandant :</strong> <input style={{ border: 'none', borderBottom: '1.5px solid var(--border-mid)', outline: 'none', width: '55%', padding: '2px 6px', fontFamily: "'Fredoka',sans-serif" }} placeholder="Nom complet..." /></p>
          <p><strong>Adresse :</strong> <input style={{ border: 'none', borderBottom: '1.5px solid var(--border-mid)', outline: 'none', width: '70%', padding: '2px 6px', fontFamily: "'Fredoka',sans-serif" }} /></p>
          <p><strong>Banque :</strong> <input style={{ border: 'none', borderBottom: '1.5px solid var(--border-mid)', outline: 'none', width: '25%', padding: '2px 6px', fontFamily: "'Fredoka',sans-serif" }} /> &nbsp;<strong>Compte :</strong> <input style={{ border: 'none', borderBottom: '1.5px solid var(--border-mid)', outline: 'none', width: '25%', padding: '2px 6px', fontFamily: "'Fredoka',sans-serif" }} /></p>
        </div>
        <div style={{ background: 'var(--brand-glass)', border: '1px solid rgba(67,67,143,.12)', borderRadius: 'var(--r-lg)', padding: 18, margin: '14px 0' }}>
          <h4 style={{ color: 'var(--brand)', fontWeight: 600, marginBottom: 10, fontSize: '.875rem', textTransform: 'uppercase' }}>Objet du Mandat</h4>
          <p>Désignation : <input style={{ border: 'none', borderBottom: '1.5px solid var(--border-mid)', outline: 'none', width: '60%', fontFamily: "'Fredoka',sans-serif" }} /></p>
          <p style={{ marginTop: 8 }}>Montant TTC : <input style={{ border: 'none', borderBottom: '1.5px solid var(--border-mid)', outline: 'none', width: '20%', fontFamily: "'Fredoka',sans-serif" }} /> &nbsp;Financement : <input style={{ border: 'none', borderBottom: '1.5px solid var(--border-mid)', outline: 'none', width: '20%', fontFamily: "'Fredoka',sans-serif" }} /></p>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '.8rem' }}>Le Mandant reconnaît que le déblocage des fonds s'effectuera par virement direct sur le compte du commerçant.</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 36 }}>
          <div style={{ width: 170, height: 75, border: '1.5px dashed var(--border-mid)', borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontSize: '.7rem', color: 'var(--text-faint)' }}>Signature Mandant<br/>(Bon pour mandat)</div>
          <div style={{ width: 170, height: 75, border: '1.5px dashed var(--border-mid)', borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', color: 'var(--brand)', fontWeight: 600 }}>mokémoké</div>
        </div>
      </div>
      <button className="pdf-btn fu3"><i className="fas fa-file-pdf" /> Télécharger en PDF</button>
    </div>
  )
}
```

- [ ] **Créer `src/pages/backoffice/Parametres/ParametresPage.jsx`**

```jsx
export default function ParametresPage() {
  return (
    <div className="fp" style={{ maxWidth: 480 }}>
      <div className="fp-hdr fu"><div className="fp-title">Paramètres de sécurité</div><div className="fp-sub">Modifier vos identifiants</div></div>
      <div className="fs fu2">
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--text-muted)' }}><i className="fas fa-lock" /></div>
          <div><div className="s-ttl">Changer les credentials</div></div>
        </div>
        <div className="fl">
          <div><label className="fl-lbl">Username</label><input className="fi" placeholder="Modifier l'identifiant" /></div>
          <div><label className="fl-lbl">Ancien mot de passe</label><input className="fi" type="password" /></div>
          <div><label className="fl-lbl">Nouveau mot de passe</label><input className="fi" type="password" /></div>
        </div>
      </div>
      <button className="sub-btn fu3" style={{ background: '#13122a' }}>
        <i className="fas fa-save" style={{ marginRight: 8 }} />Sauvegarder
      </button>
    </div>
  )
}
```

- [ ] **Créer `src/pages/backoffice/NouveauDossier/NouveauDossierPage.jsx`**

Convertir la fonction `dossier()` de `backoffice.html` en JSX. Structure clé — 6 sections `.fs` :
1. Section 1 (bg brand) — Commerçant
2. Section 2 — Informations KYC  
3. Section 3 — Banque
4. Section 4 `.sim-s` — Simulateur (avec `useState` pour le calcul amortissement)
5. Section 5 `.upload-s` — Pièces jointes
6. Section 6 `.dark-s` — Réservé Admin

```jsx
import { useState } from 'react'

const TAEG = 0.13
const FEE_RATE = 0.05

export default function NouveauDossierPage() {
  const [montant, setMontant] = useState(500000)
  const [duree, setDuree] = useState(12)

  const frais = montant * FEE_RATE
  const interets = montant * TAEG * (duree / 12)
  const total = montant + interets + frais
  const mensualite = total / duree

  const amortRows = Array.from({ length: duree }, (_, i) => {
    const mois = i + 1
    const intMois = (montant - (montant / duree) * i) * (TAEG / 12)
    const principal = montant / duree
    const restant = montant - principal * mois
    return { mois, mensualite: (principal + intMois).toFixed(0), principal: principal.toFixed(0), interets: intMois.toFixed(0), restant: Math.max(0, restant).toFixed(0) }
  })

  return (
    <div className="fp">
      <div className="fp-hdr fu"><div className="fp-title">Nouveau Dossier de Crédit</div><div className="fp-sub">Remplissez toutes les sections pour soumettre le dossier</div></div>

      {/* Section 1 — Commerçant */}
      <div className="fs fu" style={{ background: 'linear-gradient(135deg,var(--brand-deep),var(--brand))', border: 'none' }}>
        <div className="s-head" style={{ borderBottomColor: 'rgba(255,255,255,.1)' }}>
          <div className="s-num" style={{ background: 'rgba(255,255,255,.15)' }}>1</div>
          <div><div className="s-ttl" style={{ color: '#fff' }}>Informations du Commerçant</div><div className="s-desc">Partenaire demandeur du financement</div></div>
          <i className="fas fa-store s-ico" style={{ color: 'rgba(255,255,255,.2)' }} />
        </div>
        <div className="fg">
          <div><label className="fl-lbl" style={{ color: 'rgba(255,255,255,.5)' }}>ID Dossier</label><input className="fi" defaultValue="DOS-2026-XXXX" readOnly style={{ background: 'rgba(255,255,255,.08)', borderColor: 'rgba(255,255,255,.1)', color: 'rgba(255,255,255,.9)', cursor: 'not-allowed' }} /></div>
          <div><label className="fl-lbl" style={{ color: 'rgba(255,255,255,.5)' }}>Partenaire</label><select className="fi" style={{ background: 'rgba(255,255,255,.08)', borderColor: 'rgba(255,255,255,.1)', color: 'rgba(255,255,255,.9)' }}><option>AssurSwap</option><option>Samsung RDC</option></select></div>
          <div><label className="fl-lbl" style={{ color: 'rgba(255,255,255,.5)' }}>Nom Client</label><input className="fi" placeholder="Nom de famille" style={{ background: 'rgba(255,255,255,.08)', borderColor: 'rgba(255,255,255,.1)', color: 'rgba(255,255,255,.9)' }} /></div>
          <div><label className="fl-lbl" style={{ color: 'rgba(255,255,255,.5)' }}>Prénom</label><input className="fi" placeholder="Prénom" style={{ background: 'rgba(255,255,255,.08)', borderColor: 'rgba(255,255,255,.1)', color: 'rgba(255,255,255,.9)' }} /></div>
        </div>
      </div>

      {/* Section 2 — KYC */}
      <div className="fs fu2">
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--amber)' }}>2</div>
          <div><div className="s-ttl">KYC — Informations Personnelles</div></div>
          <i className="fas fa-id-card s-ico" />
        </div>
        <div className="fg">
          <div><label className="fl-lbl">Téléphone</label><input className="fi" type="tel" placeholder="+243..." /></div>
          <div><label className="fl-lbl">Email</label><input className="fi" type="email" placeholder="client@email.com" /></div>
          <div><label className="fl-lbl">N° CIN / Passeport</label><input className="fi" placeholder="Numéro de pièce d'identité" /></div>
          <div><label className="fl-lbl">Profession</label><input className="fi" placeholder="Ex: Commerçant" /></div>
          <div className="s2"><label className="fl-lbl">Adresse</label><input className="fi" placeholder="Adresse complète du client" /></div>
        </div>
      </div>

      {/* Section 3 — Banque */}
      <div className="fs fu2">
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--sky)' }}>3</div>
          <div><div className="s-ttl">Informations Bancaires</div></div>
          <i className="fas fa-university s-ico" />
        </div>
        <div className="fg">
          <div><label className="fl-lbl">Banque Partenaire</label><select className="fi"><option>BGFI Bank</option><option>FINCA RDC</option><option>Rawbank</option></select></div>
          <div><label className="fl-lbl">Objet du Financement</label><input className="fi" placeholder="Ex: Smartphone Samsung A54" /></div>
          <div><label className="fl-lbl">Montant Facture TTC</label><input className="fi" type="number" placeholder="0" /></div>
          <div><label className="fl-lbl">Apport Client (%)</label><input className="fi" type="number" placeholder="0" /></div>
        </div>
      </div>

      {/* Section 4 — Simulateur */}
      <div className="fs sim-s fu2">
        <div className="s-head" style={{ borderBottomColor: 'rgba(67,67,143,.12)' }}>
          <div className="s-num" style={{ background: 'var(--brand)' }}>4</div>
          <div><div className="s-ttl">Simulateur de Crédit</div><div className="s-desc">Calculez les mensualités en temps réel</div></div>
          <i className="fas fa-calculator s-ico" />
        </div>
        <div className="fg">
          <div>
            <label className="fl-lbl">Montant à financer (CFA)</label>
            <input className="fi" type="number" value={montant} onChange={e => setMontant(Number(e.target.value))} />
          </div>
          <div>
            <label className="fl-lbl">Durée (mois)</label>
            <select className="fi" value={duree} onChange={e => setDuree(Number(e.target.value))}>
              {[3,6,9,12,18,24].map(m => <option key={m} value={m}>{m} mois</option>)}
            </select>
          </div>
        </div>
        <div className="sim-result" style={{ marginTop: 18 }}>
          <div><div className="sim-res-lbl">Crédit Net à Financer</div><div className="sim-res-val">{total.toLocaleString()} CFA</div></div>
          <div style={{ textAlign: 'right' }}><div className="sim-res-lbl">Mensualité estimée</div><div className="sim-res-val">{mensualite.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} CFA</div></div>
        </div>
        <div className="amort-wrap">
          <div className="amort-cap">Tableau d'amortissement estimatif</div>
          <div style={{ overflowX: 'auto' }}>
            <table className="amort">
              <thead><tr><th>Mois</th><th>Mensualité</th><th>Principal</th><th>Intérêts</th><th>Restant dû</th></tr></thead>
              <tbody>
                {amortRows.map(r => (
                  <tr key={r.mois}><td>{r.mois}</td><td>{Number(r.mensualite).toLocaleString()}</td><td>{Number(r.principal).toLocaleString()}</td><td>{Number(r.interets).toLocaleString()}</td><td>{Number(r.restant).toLocaleString()}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Section 5 — Pièces */}
      <div className="fs upload-s fu">
        <div className="s-head" style={{ marginBottom: 14, paddingBottom: 0, borderBottom: 'none' }}>
          <div className="s-num" style={{ background: 'var(--text-muted)' }}>5</div>
          <div><div className="s-ttl">Pièces Jointes</div><div className="s-desc">Documents PDF requis</div></div>
          <i className="fas fa-paperclip s-ico" />
        </div>
        {[['📄','Pièce d\'identité'],['🧾','Facture proforma'],['✍️','Mandat signé par le client'],['🏦','RIB client']].map(([emoji, label]) => (
          <div key={label} className="upload-row"><span>{emoji} {label}</span><input type="file" style={{ fontSize: '.75rem' }} /></div>
        ))}
      </div>

      {/* Section 6 — Admin */}
      <div className="fs dark-s fu2">
        <div className="s-head">
          <div className="s-num" style={{ background: 'rgba(255,255,255,.1)' }}>6</div>
          <div><div className="s-ttl">Réservé à l'administration MokéMoké</div><div className="s-desc">Validation finale avant transmission</div></div>
          <i className="fas fa-lock s-ico" />
        </div>
        <div className="fg">
          <div><label className="fl-lbl">Vérifié par</label><input className="fi" type="text" placeholder="Nom de l'agent" /></div>
          <div><label className="fl-lbl">Date</label><input className="fi" type="text" defaultValue="29 / 03 / 2026" /></div>
          <div className="s2">
            <label className="fl-lbl">Statut du dossier</label>
            <div style={{ display: 'flex', gap: 18, marginTop: 6 }}>
              {[['Complet','var(--emerald)'],['Incomplet','var(--amber)'],['Refusé','var(--rose)']].map(([label, color]) => (
                <label key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '.875rem', color: 'rgba(255,255,255,.7)', cursor: 'pointer' }}>
                  <input type="radio" name="statut" style={{ accentColor: color }} />{label}
                </label>
              ))}
            </div>
          </div>
          <div className="s2"><label className="fl-lbl">Motif</label><textarea className="fi" rows={3} placeholder="Préciser si incomplet ou refusé..." /></div>
        </div>
      </div>

      <button className="sub-btn fu3">
        <i className="fas fa-paper-plane" style={{ marginRight: 9 }} />Transmettre le dossier à la banque
      </button>
    </div>
  )
}
```

- [ ] **Commit**

```bash
git add src/pages/backoffice/
git commit -m "feat: all backoffice pages — agents, dossiers, mandat, parametres, nouveau-dossier"
```

---

## Task 12 — Cleanup + vérification finale

**Files:**
- Delete: fichiers HTML MPA obsolètes
- Delete: `public/style.css`, `public/main.js`
- Modify: `src/App.jsx`, `src/App.css` (nettoyer le boilerplate)

- [ ] **Supprimer les fichiers MPA obsolètes**

```bash
cd c:/Users/Bryan/Desktop/napessa/mokemoke/mokemoke
rm login.html backoffice.html creer-partenaire-fin.html creer-partenaire-ent.html
rm public/style.css public/main.js
```

- [ ] **Vider `src/App.jsx`** — il est maintenant inutilisé (AppRouter gère tout)

```jsx
// src/App.jsx — unused, kept for potential future use
export default function App() { return null }
```

- [ ] **Vider `src/App.css` et `src/index.css`** — styles maintenant dans `src/styles/`

```css
/* src/index.css — styles migrated to src/styles/index.css */
```

- [ ] **Build final de vérification**

```bash
npm run build
```
Attendu : build réussi, 0 erreur, bundle SPA (un seul `index.html` en output).

- [ ] **Test de navigation complet** — `npm run dev` puis vérifier :
  - `/` — landing page s'affiche
  - `/login` — formulaire login s'affiche, sélection de rôle fonctionne
  - Connexion → redirige vers `/backoffice/dashboard`
  - Navigation sidebar vers chaque route
  - Déconnexion → redirige vers `/login`
  - Accès direct à `/backoffice/dashboard` sans être connecté → redirige vers `/login`

- [ ] **Commit final**

```bash
git add -A
git commit -m "feat: complete react spa migration — all pages, routing, auth context"
```

---

## Self-Review

**Spec coverage :**
- ✅ Tailwind v4 npm → Task 1
- ✅ CSS vars + Fredoka → Task 2
- ✅ AuthContext + sessionStorage → Task 3
- ✅ React Router + ProtectedRoute → Task 4
- ✅ AppShell + Sidebar (filtrée par rôle) + Topbar → Task 5
- ✅ KpiCard, StatusBadge, DataTable → Task 6
- ✅ LandingPage → Task 7
- ✅ LoginPage avec sélection de rôle → Task 8
- ✅ DashboardPage avec KPIs + table → Task 9
- ✅ Toutes les pages Partenaires → Task 10
- ✅ Agents + Dossiers + Mandat + Parametres + NouveauDossier → Task 11
- ✅ Cleanup MPA + build final → Task 12

**Type consistency :** `useAuth()` retourne `{ user, role, login, logout }` — utilisé de façon cohérente dans Sidebar (logout), LoginPage (login), ProtectedRoute (user), AppRouter (import). `DataTable` props `{ title, headers, rows, onAdd, addLabel }` cohérentes dans toutes les pages liste.
