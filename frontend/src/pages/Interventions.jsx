import { useNavigate } from 'react-router-dom'
import Banner from '../components/ui/Banner'
import Button from '../components/ui/Button'
import { interventions } from '../data/mock'
import './interventions.css'

const colonnes = [
  { key: 'ouvertes', label: 'Ouvertes', dot: 'red' },
  { key: 'enCours', label: 'En cours', dot: 'caramel' },
  { key: 'resolues', label: 'Résolues', dot: 'green' },
]

function Interventions() {
  const navigate = useNavigate()

  return (
    <>
      <Banner title="Interventions" subtitle="Suivre la réparation des équipements" />

      <div className="kanban">
        {colonnes.map((colonne) => (
          <section key={colonne.key} className="kanban__col">
            <div className="kanban__head">
              <span className={`kanban__dot kanban__dot--${colonne.dot}`} aria-hidden="true" />
              <h2 className="kanban__title">{colonne.label}</h2>
            </div>

            <div className="kanban__list">
              {interventions[colonne.key].map((item) => (
                <article key={item.code} className="k-item">
                  <p className="k-item__code">{item.code}</p>
                  <p className="k-item__desc">{item.description}</p>
                  <div className="k-item__foot">
                    <span className="k-item__status">{item.technicien || 'Non affectée'}</span>
                    {!item.technicien ? (
                      <Button
                        variant="dark"
                        className="k-item__btn"
                        onClick={() => navigate(`/interventions/${item.code}`)}
                      >
                        Désigner
                      </Button>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}

export default Interventions
