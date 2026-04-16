# Design Spec — Migration React/Vite MPA → SPA

**Date :** 2026-04-16
**Projet :** mokémoké — Plateforme de Facilitation de Crédit
**Scope :** Conversion des pages HTML statiques en composants React JSX avec routing, architecture clean, et Tailwind v4

---

## Contexte

Le projet dispose de 5 pages HTML statiques intégrées dans un projet Vite en mode MPA :
- `index.html` — Landing page publique
- `login.html` — Authentification + sélection de rôle
- `backoffice.html` — SPA vanilla JS (back office principal)
- `creer-partenaire-fin.html` — Formulaire partenaire financier
- `creer-partenaire-ent.html` — Formulaire partenaire entreprise

L'objectif est de migrer vers une vraie SPA React avec routing déclaratif, Context pour l'auth, et une architecture maintenable.

---

## Stack

| Outil | Version | Rôle |
|---|---|---|
| React | 19 | UI framework |
| Vite | 8 | Bundler |
| React Router | v7 | Routing SPA |
| Tailwind CSS | v4 (npm) | Utility classes |
| Context API | (built-in) | State auth global |

---

## Arborescence `src/`

```
src/
├── assets/                        # images, SVGs statiques
├── components/
│   ├── ui/                        # atomes réutilisables sans state
│   │   ├── Button.jsx
│   │   ├── KpiCard.jsx
│   │   ├── StatusBadge.jsx
│   │   └── DataTable.jsx
│   └── layout/                    # shell structurel de l'app
│       ├── AppShell.jsx           # sidebar + topbar + <Outlet>
│       ├── Sidebar.jsx            # nav items filtrés par rôle
│       └── Topbar.jsx             # header avec filtre date + avatar
├── context/
│   └── AuthContext.jsx            # { user, role, login(), logout() }
├── pages/
│   ├── Landing/
│   │   └── LandingPage.jsx
│   ├── Login/
│   │   └── LoginPage.jsx
│   └── backoffice/
│       ├── Dashboard/
│       │   └── DashboardPage.jsx
│       ├── NouveauDossier/
│       │   └── NouveauDossierPage.jsx
│       ├── Partenaires/
│       │   ├── CreerPartenaireFinPage.jsx
│       │   ├── CreerPartenairesEntPage.jsx
│       │   ├── ListePartenairesFinPage.jsx
│       │   └── ListePartenairesEntPage.jsx
│       ├── Agents/
│       │   ├── CreerAgentPage.jsx
│       │   └── ListeAgentsPage.jsx
│       ├── Dossiers/
│       │   └── ListeDossiersPage.jsx
│       ├── Mandat/
│       │   └── EditMandatPage.jsx
│       └── Parametres/
│           └── ParametresPage.jsx
├── router/
│   └── AppRouter.jsx              # <Routes> + ProtectedRoute
├── styles/
│   ├── index.css                  # @import tailwind + Fredoka + CSS vars
│   └── animations.css             # .fu/.fu2/.fu3/.fu4 staggered
└── main.jsx
```

---

## Routing

```
/                              → LandingPage (publique)
/login                         → LoginPage (publique)
/backoffice                    → AppShell (ProtectedRoute)
  /backoffice/dashboard        → DashboardPage (défaut)
  /backoffice/nouveau-dossier  → NouveauDossierPage
  /backoffice/dossiers         → ListeDossiersPage
  /backoffice/mandat           → EditMandatPage
  /backoffice/partenaires/fin         → ListePartenairesFinPage
  /backoffice/partenaires/fin/creer   → CreerPartenaireFinPage
  /backoffice/partenaires/ent         → ListePartenairesEntPage
  /backoffice/partenaires/ent/creer   → CreerPartenairesEntPage
  /backoffice/agents                  → ListeAgentsPage
  /backoffice/agents/creer            → CreerAgentPage
  /backoffice/parametres              → ParametresPage
```

`ProtectedRoute` : si `AuthContext.user` est null → `<Navigate to="/login" replace />`.

`/backoffice` seul → `<Navigate to="/backoffice/dashboard" replace />`.

---

## State & Data Flow

### AuthContext
```js
{
  user: { username: string } | null,
  role: 'moke' | 'partenaire' | 'banque' | null,
  login(role, username) → void,   // stocke en sessionStorage
  logout()              → void,   // vide sessionStorage + redirect /login
}
```

- Persisté en `sessionStorage` (survit aux refreshs, pas aux fermetures d'onglet)
- Initialisé depuis `sessionStorage` au montage du Provider
- Aucune lib externe (pas Redux, pas Zustand)

### Formulaires
- `useState` local dans chaque `Page.jsx` — pas de state global pour les forms
- Pas de lib de validation dans ce scope (formulaires statiques sans API)

### Navigation
- `useNavigate()` de React Router remplace tous les `window.location.href`
- `useContext(AuthContext)` dans `Sidebar.jsx` pour filtrer le menu selon le rôle

---

## CSS / Styles

### Migration
| Avant | Après |
|---|---|
| `<script src="cdn.tailwindcss.com">` | `@tailwindcss/vite` plugin + `@import "tailwindcss"` |
| `public/style.css` | Variables et composants migrés dans `src/styles/index.css` |
| `public/main.js` | Supprimé — logique dans les composants React |
| Inline styles dans `backoffice.html` | CSS vars dans `index.css`, classes Tailwind dans JSX |

### `src/styles/index.css`
- `@import "tailwindcss"` (Tailwind v4)
- `@import url(Google Fonts Fredoka)`
- Toutes les CSS vars (`--brand: #43438f`, `--canvas`, `--card`, etc.)
- Classes custom `.nav-item`, `.sidebar-*`, `.fp`, `.fs`, `.fi`, `.badge`, etc.
- `font-family: 'Fredoka', sans-serif` sur `html, body`

### `src/styles/animations.css`
- `.fu`, `.fu2`, `.fu3`, `.fu4` avec `animation-delay` staggered
- `@keyframes fadeUp`

---

## Design visuel de référence

Base : **`backoffice.html`** (design premium)
- Sidebar : `linear-gradient(165deg, #252570, #3a3a8f)` avec dot-grid texture
- Police : Fredoka partout (body, inputs, buttons, labels)
- Canvas : `#f7f6f3` (crème chaud)
- Accents : `--amber`, `--emerald`, `--rose`, `--sky`
- Animations staggered au montage des pages

---

## Nettoyage post-migration

Fichiers à supprimer une fois la migration complète :
- `index.html` (remplacé par React Router `/`)
- `login.html`
- `backoffice.html`
- `creer-partenaire-fin.html`
- `creer-partenaire-ent.html`
- `public/style.css`
- `public/main.js`
- `vite.config.js` rollupOptions (MPA → SPA, config simplifiée)

---

## Dépendances à installer

```bash
npm install react-router-dom
npm install -D @tailwindcss/vite
```
