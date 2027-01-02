import { useState } from 'react'
import Banner from '../components/ui/Banner'
import Button from '../components/ui/Button'
import Field from '../components/ui/Field'
import './panne.css'

const priorites = [
  { label: 'Faible', tone: 'soft' },
  { label: 'Moyenne', tone: 'soft' },
  { label: 'Urgente', tone: 'red' },
]

function DeclarerPanne() {
  const [priorite, setPriorite] = useState('Urgente')

  return (
    <>
      <Banner title="Déclarer une panne" subtitle="Signaler un problème sur un équipement" />

      <div className="panne">
        <form className="panne__card" onSubmit={(event) => event.preventDefault()}>
          <div className="panne__fields">
            <Field label="Équipement concerné" id="panne-equipement" defaultValue="PC-014 · HP ProBook 450" />
            <Field label="Type de panne" id="panne-type" defaultValue="Matérielle" />

            <div className="field">
              <span className="field__label">Priorité</span>
              <div className="priority-row">
                {priorites.map((item) => {
                  const active = priorite === item.label
                  return (
                    <button
                      key={item.label}
                      type="button"
                      className={`priority-btn ${active ? `priority-btn--${item.tone}` : ''}`}
                      onClick={() => setPriorite(item.label)}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <Field
              label="Description"
              id="panne-description"
              multiline
              defaultValue="L'écran reste noir au démarrage."
              className="panne__description"
            />

            <div className="field panne__file">
              <span className="field__label">Capture ou photo</span>
              <label className="file-field">
                <span>+ Joindre un fichier</span>
                <input type="file" hidden />
              </label>
            </div>
          </div>

          <div className="panne__actions">
            <Button>Envoyer</Button>
          </div>
        </form>

        <aside className="panne__aside">
          <p className="panne__aside-label">Et après ?</p>
          <ol className="panne__steps">
            <li>1. La panne est enregistrée</li>
            <li>2. Un technicien est désigné</li>
            <li>3. Vous suivez la réparation</li>
          </ol>
        </aside>
      </div>
    </>
  )
}

export default DeclarerPanne
