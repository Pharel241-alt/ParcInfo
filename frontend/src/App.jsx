import { Navigate, Route, Routes } from 'react-router-dom'
import Connexion from './pages/Connexion'
import MotDePasseOublie from './pages/MotDePasseOublie'

function App() {
  return (
    <Routes>
      <Route path="/connexion" element={<Connexion />} />
      <Route path="/mot-de-passe-oublie" element={<MotDePasseOublie />} />
      <Route path="*" element={<Navigate to="/connexion" replace />} />
    </Routes>
  )
}

export default App
