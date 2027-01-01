import { useNavigate } from 'react-router-dom'
import Banner from '../components/ui/Banner'
import Button from '../components/ui/Button'
import Field from '../components/ui/Field'
import './forms.css'
import './users.css'

const roles = [
  { label: 'Employé', tone: 'mint' },
  { label: 'Technicien', tone: 'green' },
  { label: 'Gestionnaire', tone: 'lavender' },
  { label: 'Administrateur', tone: 'cream' },
]

function CreerCompte() {
  const navigate = useNavigate()

  return (
    <>
      <Banner title="Créer un compte" subtitle="Ajouter un utilisateur et lui attribuer un rôle" />

      <form className="create-card" onSubmit={(event) => event.preventDefault()}>
        <div className="form-grid">
          <Field label="Nom complet" id="cc-nom" defaultValue="Employé G" />
          <Field label="Adresse e-mail" id="cc-email" defaultValue="nom@entreprise.com" />
          <Field as="select" label="Service" id="cc-service" defaultValue="Comptabilité">
            <option>Comptabilité</option>
            <option>Informatique</option>
            <option>Direction</option>
            <option>Ressources humaines</option>
          </Field>
          <Field label="Mot de passe provisoire" id="cc-password" type="password" defaultValue="motdepasse" />

          <div className="field field--full">
            <span className="field__label">Rôle</span>
            <div className="roles-row">
              {roles.map((role) => (
                <button key={role.label} type="button" className={`role-chip role-chip--${role.tone}`}>
                  {role.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="form-actions">
          <Button variant="soft" onClick={() => navigate('/utilisateurs')}>
            Annuler
          </Button>
          <Button variant="prune" onClick={() => navigate('/utilisateurs')}>
            Créer le compte
          </Button>
        </div>
      </form>
    </>
  )
}

export default CreerCompte
