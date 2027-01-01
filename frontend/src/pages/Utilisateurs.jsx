import { useNavigate } from 'react-router-dom'
import Banner from '../components/ui/Banner'
import Button from '../components/ui/Button'
import { utilisateurs } from '../data/mock'
import './users.css'

function Utilisateurs() {
  const navigate = useNavigate()

  return (
    <>
      <Banner
        className="banner--users"
        title="Utilisateurs"
        subtitle="Gérer les comptes et les rôles"
        right={
          <Button variant="dark" className="banner__action" onClick={() => navigate('/utilisateurs/nouveau')}>
            + Ajouter
          </Button>
        }
      />

      <div className="users-list">
        {utilisateurs.map((user) => (
          <article key={`${user.initiale}-${user.nom}`} className="user-row">
            <span className="user-row__avatar">{user.initiale}</span>
            <span className="user-row__name">{user.nom}</span>
            <span className="user-row__role">{user.role}</span>
            <span className="user-row__service">{user.service}</span>
            <Button variant="danger-text" className="user-row__btn">
              Désactiver
            </Button>
            <Button variant="soft" className="user-row__btn">
              Modifier
            </Button>
          </article>
        ))}
      </div>
    </>
  )
}

export default Utilisateurs
