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
