import { Link, useNavigate } from 'react-router-dom'
import Banner from '../components/ui/Banner'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import MonitorIcon from '../components/ui/Icons'
import { pannesRecentes, stats } from '../data/mock'
import './dashboard.css'

function TableauDeBord() {
  const navigate = useNavigate()

  return (
    <>
      <Banner
        className="banner--dashboard"
        eyebrow="Bonjour 👋"
        title="Tableau de bord"
        right={
          <div className="alert-card">
            <p className="alert-card__label">Alerte garantie · 60 jours</p>
            <p className="alert-card__title">12 équipements expirent bientôt</p>
            <Button variant="white" size="sm" className="alert-card__btn" onClick={() => navigate('/equipements')}>
              Voir la liste
            </Button>
          </div>
        }
      >
        <Button variant="dark" className="dashboard__declare" onClick={() => navigate('/pannes')}>
          + Déclarer une panne
        </Button>
      </Banner>

      <section className="stats-grid" aria-label="Indicateurs">
        {stats.map((stat) => (
          <div key={stat.label} className={`stat-card stat-card--${stat.tone}`}>
            <div>
              <p className="stat-card__label">{stat.label}</p>
              <p className={`stat-card__value ${stat.valueTone === 'red' ? 'stat-card__value--red' : ''}`}>
                {stat.value}
              </p>
            </div>
            <span className="stat-card__icon">
              <MonitorIcon size={26} />
            </span>
          </div>
        ))}
      </section>

      <section className="recent">
        <h2 className="recent__title">Pannes récentes</h2>
        <div className="recent__list">
          {pannesRecentes.map((panne) => (
            <Link key={panne.code} to={`/equipements/${panne.code}`} className="recent-row">
              <span className="thumb">
                <MonitorIcon size={24} />
              </span>
              <span className="recent-row__main">
                <span className="recent-row__name">
                  {panne.code} · {panne.nom}
                </span>
                <span className="recent-row__desc">{panne.description}</span>
              </span>
              <span className="recent-row__employee">{panne.employe}</span>
              <Badge variant="solid" tone={panne.tone}>
                {panne.statut}
              </Badge>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}

export default TableauDeBord
