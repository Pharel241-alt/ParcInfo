import { Link, useNavigate } from 'react-router-dom'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import { MonitorHeroIcon, MonitorIcon } from '../components/ui/Icons'
import { equipementDetail } from '../data/mock'
import './fiche.css'

function FicheEquipement() {
  const navigate = useNavigate()
  const eq = equipementDetail

  return (
    <div className="fiche">
      <aside className="fiche__dark">
        <Link to="/equipements" className="fiche__back">
          ‹ Retour
        </Link>

        <div className="fiche__media">
          <MonitorHeroIcon size={216} />
        </div>

        <h1 className="fiche__name">{eq.nom}</h1>
        <p className="fiche__meta">
          {eq.code} · {eq.categorie}
        </p>
        <Badge variant="solid" tone="red" className="fiche__badge">
          {eq.statut}
        </Badge>

        <div className="fiche__actions">
          <div className="fiche__actions-row fiche__actions-row--top">
            <Button variant="primary" onClick={() => navigate('/pannes')}>
              Déclarer une panne
            </Button>
            <Button variant="white" onClick={() => navigate('/affectations')}>
              Affecter
            </Button>
            <Button variant="white">Modifier</Button>
          </div>
          <div className="fiche__actions-row">
            <Button variant="white" onClick={() => navigate('/affectations')}>
              Restituer
            </Button>
            <Button variant="dark">Mettre au rebut</Button>
          </div>
        </div>
      </aside>

      <section className="fiche__right">
        <div className="fiche-card">
          <h2 className="fiche-card__title">Informations</h2>
          <div className="fiche-card__rows">
            {eq.informations.map((info) => (
              <div key={info.label} className="info-row">
                <span className="info-row__label">{info.label}</span>
                <span className="info-row__value">{info.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="affect-card">
          <p className="affect-card__label">Affectation actuelle</p>
          <p className="affect-card__name">{eq.affectation.titulaire}</p>
          <p className="affect-card__details">{eq.affectation.details}</p>
        </div>

        <h2 className="fiche__history-title">Historique</h2>
        <div className="fiche__history">
          {eq.historique.map((item) => (
            <div key={item.titre} className="history-row">
              <span className="thumb">
                <MonitorIcon size={24} />
              </span>
              <div>
                <p className="history-row__title">{item.titre}</p>
                <p className="history-row__details">{item.details}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default FicheEquipement
