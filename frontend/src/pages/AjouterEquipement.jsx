import { useNavigate } from 'react-router-dom'
import Banner from '../components/ui/Banner'
import Button from '../components/ui/Button'
import Field from '../components/ui/Field'
import './forms.css'

function AjouterEquipement() {
  const navigate = useNavigate()

  return (
    <>
      <Banner title="Ajouter un équipement" subtitle="Enregistrer un matériel dans l'inventaire" />

      <div className="form-page">
        <form className="form-card" onSubmit={(event) => event.preventDefault()}>
          <div className="form-grid">
            <Field label="Code inventaire" id="code" defaultValue="PC-017" />
            <Field label="Nom / modèle" id="nom" defaultValue="HP ProBook 450" />
            <Field label="Catégorie" id="categorie" defaultValue="Ordinateur" />
            <Field label="Numéro de série" id="serie" defaultValue="SN-EXEMPLE-002" />
            <Field label="Date d'achat" id="achat" defaultValue="29/12/2026" />
            <Field label="Fin de garantie" id="garantie" defaultValue="29/12/2028" />
            <Field label="État" id="etat" defaultValue="En stock" />
          </div>

          <div className="form-actions">
            <Button variant="soft" onClick={() => navigate('/equipements')}>
              Annuler
            </Button>
            <Button type="submit" onClick={() => navigate('/equipements')}>
              Enregistrer
            </Button>
          </div>
        </form>
      </div>
    </>
  )
}

export default AjouterEquipement
