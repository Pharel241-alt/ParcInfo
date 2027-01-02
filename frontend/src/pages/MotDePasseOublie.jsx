import { Link } from 'react-router-dom'
import AuthShell from '../components/layout/AuthShell'
import Button from '../components/ui/Button'

function MotDePasseOublie() {
  return (
    <AuthShell titleLines={['Retrouvez', 'votre accès.']} className="auth--reset">
      <div className="auth-form--reset">
        <h1 className="auth-form__title">Mot de passe oublié</h1>
        <p className="auth-form__subtitle">Un lien de réinitialisation vous sera envoyé.</p>

        <form onSubmit={(event) => event.preventDefault()}>
          <div className="auth-form__field">
            <label className="auth-form__label" htmlFor="email-reset">
              Adresse e-mail
            </label>
            <input
              id="email-reset"
              type="email"
              className="auth-form__input"
              defaultValue="nom@entreprise.com"
              autoComplete="email"
            />
          </div>

          <Button type="submit" variant="teal" size="lg" fullWidth className="auth-form__submit">
            Envoyer le lien
          </Button>
        </form>

        <Link to="/connexion" className="auth-form__link auth-form__link--violet">
          ‹ Retour à la connexion
        </Link>
      </div>
    </AuthShell>
  )
}

export default MotDePasseOublie
