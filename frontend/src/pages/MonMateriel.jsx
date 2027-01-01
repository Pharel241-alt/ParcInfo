import { useNavigate } from 'react-router-dom'
import Banner from '../components/ui/Banner'
import Button from '../components/ui/Button'
import { mesDemandes, monMateriel } from '../data/mock'
import './monmateriel.css'

function MonMateriel() {
  const navigate = useNavigate()

  return (
    <>
      <Banner title="Mon matériel" subtitle="Les équipements qui me sont affectés" />

      <div className="materiel-cards">
        {monMateriel.map((item) => (
          <article key={item.code} className="materiel-card">
            <h2 className="materiel-card__name">{item.nom}</h2>
            <p className="materiel-card__meta">{item.meta}</p>
            <p className={`materiel-card__status materiel-card__status--${item.tone}`}>{item.statut}</p>
            <Button fullWidth className="materiel-card__btn" onClick={() => navigate('/pannes')}>
              Déclarer une panne
            </Button>
          </article>
        ))}
      </div>

      <section className="demandes">
        <h2 className="demandes__title">Mes demandes</h2>
        <div className="demandes__list">
          {mesDemandes.map((demande) => (
            <div key={demande.texte} className="demande-row">
              <span className="demande-row__text">{demande.texte}</span>
              <span className="demande-row__status">{demande.statut}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default MonMateriel
