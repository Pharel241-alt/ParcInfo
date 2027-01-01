import { useState } from 'react'
import Banner from '../components/ui/Banner'
import Button from '../components/ui/Button'
import Field from '../components/ui/Field'
import { affectationsEnCours } from '../data/mock'
import './affectations.css'

function Affectations() {
  const [selection, setSelection] = useState(affectationsEnCours[0])

  return (
    <>
      <Banner title="Affectations" subtitle="Remettre un équipement ou enregistrer son retour" />

      <div className="affectations">
        <form className="affectations__card" onSubmit={(event) => event.preventDefault()}>
          <h2 className="affectations__heading">Nouvelle affectation</h2>

          <div className="affectations__fields">
            <Field label="Équipement" id="aff-equipement" defaultValue={'ECR-021 · Écran Dell 24"'} />
            <Field label="Employé" id="aff-employe" defaultValue="Employé F" />
            <Field label="Service" id="aff-service" defaultValue="Ressources humaines" />
            <Field label="Date de remise" id="aff-date" defaultValue="29/12/2026" />
          </div>

          <Button fullWidth className="affectations__submit">
            Confirmer l'affectation
          </Button>
        </form>

        <div className="affectations__side">
          <h2 className="affectations__heading">Affectations en cours</h2>

          <div className="affect-list">
            {affectationsEnCours.map((item) => (
              <div key={item.code} className="affect-row">
                <div>
                  <p className="affect-row__title">
                    {item.code} · {item.nom}
                  </p>
                  <p className="affect-row__meta">
                    {item.employe} · {item.date}
                  </p>
                </div>
                <Button variant="dark" className="btn--dashed" onClick={() => setSelection(item)}>
                  Restituer
                </Button>
              </div>
            ))}
          </div>

          <div className="affectations__card restitution">
            <h2 className="restitution__title">Restitution · {selection.code}</h2>

            <div className="restitution__grid">
              <Field label="Date de retour" id="ret-date" defaultValue="30/12/2026" />
              <Field label="État constaté" id="ret-etat" defaultValue="Bon état" />
            </div>

            <Field
              label="Observation"
              id="ret-observation"
              multiline
              className="restitution__obs"
              placeholder="Remarques au retour..."
            />

            <div className="restitution__actions">
              <Button>Valider le retour</Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Affectations
