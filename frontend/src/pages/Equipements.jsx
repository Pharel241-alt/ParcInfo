import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Banner from '../components/ui/Banner'
import Button from '../components/ui/Button'
import { ChevronRightIcon, MonitorIcon } from '../components/ui/Icons'
import { equipements, filtresEquipements } from '../data/mock'
import './equipements.css'

function Equipements() {
  const navigate = useNavigate()
  const [filtre, setFiltre] = useState('Tous')
  const [recherche, setRecherche] = useState('')

  const liste = useMemo(() => {
    const q = recherche.trim().toLowerCase()
    if (!q) return equipements
    return equipements.filter(
      (item) => item.nom.toLowerCase().includes(q) || item.code.toLowerCase().includes(q),
    )
  }, [recherche])

  return (
    <>
      <Banner title="Équipements" className="banner--equipements">
        <div className="equipements__search">
          <input
            type="search"
            className="equipements__input"
            placeholder="Rechercher un code ou un nom..."
            value={recherche}
            onChange={(event) => setRecherche(event.target.value)}
            aria-label="Rechercher un équipement"
          />
          <Button variant="dark" className="equipements__btn" onClick={() => navigate('/equipements')}>
            Filtrer
          </Button>
          <Button variant="white" className="equipements__btn" onClick={() => navigate('/equipements/nouveau')}>
            + Ajouter
          </Button>
        </div>
      </Banner>

      <div className="equipements__content">
        <div className="chips" role="tablist" aria-label="Filtres">
          {filtresEquipements.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={filtre === item}
              className={`chip ${filtre === item ? 'chip--active' : ''}`}
              onClick={() => setFiltre(item)}
            >
              {item}
            </button>
          ))}
          <span className="chips__spacer" />
          <button type="button" className="chip">
            Exporter PDF / CSV
          </button>
          <button type="button" className="chip chip--dark" onClick={() => navigate('/categories')}>
            Catégories
          </button>
        </div>

        <div className="eq-grid">
          {liste.map((item) => (
            <Link key={item.code} to={`/equipements/${item.code}`} className="eq-card">
              <div className={`eq-card__media eq-card__media--${item.tint}`}>
                <MonitorIcon size={84} />
              </div>
              <p className="eq-card__name">{item.nom}</p>
              <p className="eq-card__meta">{item.meta}</p>
              <div className="eq-card__bottom">
                <span className={`eq-card__status eq-card__status--${item.tone}`}>{item.statut}</span>
                <span className="eq-card__go" aria-hidden="true">
                  <ChevronRightIcon size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}

export default Equipements
