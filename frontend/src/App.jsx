import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { MENU_ADMIN, MENU_EMPLOYE, MENU_INTERVENTION } from './data/mock'
import Affectations from './pages/Affectations'
import AjouterEquipement from './pages/AjouterEquipement'
import Categories from './pages/Categories'
import Connexion from './pages/Connexion'
import CreerCompte from './pages/CreerCompte'
import DeclarerPanne from './pages/DeclarerPanne'
import Equipements from './pages/Equipements'
import FicheEquipement from './pages/FicheEquipement'
import Interventions from './pages/Interventions'
import MonMateriel from './pages/MonMateriel'
import Notifications from './pages/Notifications'
import QrCode from './pages/QrCode'
import MotDePasseOublie from './pages/MotDePasseOublie'
import TableauDeBord from './pages/TableauDeBord'
import TraiterIntervention from './pages/TraiterIntervention'
import Utilisateurs from './pages/Utilisateurs'

function App() {
  return (
    <Routes>
      <Route path="/connexion" element={<Connexion />} />
      <Route path="/mot-de-passe-oublie" element={<MotDePasseOublie />} />
      <Route element={<Layout menu={MENU_ADMIN} />}>
        <Route path="/" element={<TableauDeBord />} />
        <Route path="/equipements" element={<Equipements />} />
        <Route path="/equipements/nouveau" element={<AjouterEquipement />} />
        <Route path="/equipements/:code/qr" element={<QrCode />} />
        <Route path="/equipements/:code" element={<FicheEquipement />} />
        <Route path="/affectations" element={<Affectations />} />
        <Route path="/pannes" element={<DeclarerPanne />} />
        <Route path="/interventions" element={<Interventions />} />
        <Route path="/utilisateurs" element={<Utilisateurs />} />
        <Route path="/utilisateurs/nouveau" element={<CreerCompte />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/notifications" element={<Notifications />} />
      </Route>
      <Route element={<Layout menu={MENU_INTERVENTION} />}>
        <Route path="/interventions/:code" element={<TraiterIntervention />} />
      </Route>
      <Route element={<Layout menu={MENU_EMPLOYE} />}>
        <Route path="/mon-materiel" element={<MonMateriel />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
