import { useNavigate } from 'react-router-dom'
import Banner from '../components/ui/Banner'
import Button from '../components/ui/Button'
import Field from '../components/ui/Field'
import './panne.css'
import './interventions.css'

function TraiterIntervention() {
  const navigate = useNavigate()

  return (
    <>
      <Banner title="Intervention · PC-014" subtitle="Écran noir · Priorité urgente · En cours" />

      <div className="panne">
        <form className="panne__card traitement" onSubmit={(event) => event.preventDefault()}>
          <div className="panne__fields">
            <Field label="Technicien" id="int-technicien" defaultValue="Technicien A" />

            <div className="field-row">
              <Field label="Date de début" id="int-debut" defaultValue="29/12/2026" />
              <Field label="Date de fin" id="int-fin" defaultValue="30/12/2026" />
            </div>

            <Field
              label="Actions menées"
              id="int-actions"
              multiline
              defaultValue="Diagnostic, remplacement de la nappe écran, test."
              className="panne__description"
            />

            <Field label="Statut de la panne" id="int-statut" defaultValue="En cours" />
          </div>

          <div className="panne__actions">
            <Button variant="soft" onClick={() => navigate('/interventions')}>
              Enregistrer
            </Button>
            <Button onClick={() => navigate('/interventions')}>Marquer résolue</Button>
          </div>
        </form>

        <aside className="panne__aside">
          <p className="panne__aside-label">Règle</p>
          <p className="traitement__rule">
            Une panne passe à Résolue seulement si une intervention est renseignée.
          </p>
        </aside>
      </div>
    </>
  )
}

export default TraiterIntervention
