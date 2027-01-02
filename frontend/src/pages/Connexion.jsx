import { Link, useNavigate } from 'react-router-dom'
import AuthShell from '../components/layout/AuthShell'
import Button from '../components/ui/Button'

function Connexion() {
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    navigate('/')
  }

  return (
    <AuthShell
      titleLines={['Gérez votre parc', 'informatique', 'simplement.']}
      subtitle="Inventaire, affectations, pannes et maintenance."
      className="auth--login"
    >
      <h1 className="auth-form__title">Connexion</h1>
      <p className="auth-form__subtitle">Accédez à votre espace</p>

      <form onSubmit={handleSubmit}>
        <div className="auth-form__field">
          <label className="auth-form__label" htmlFor="email">
            Adresse e-mail
          </label>
          <input
            id="email"
            type="email"
            className="auth-form__input"
            defaultValue="nom@entreprise.com"
            autoComplete="email"
          />
        </div>

        <div className="auth-form__field">
          <label className="auth-form__label" htmlFor="password">
            Mot de passe
          </label>
          <input
            id="password"
            type="password"
            className="auth-form__input"
            defaultValue="password"
            autoComplete="current-password"
          />
        </div>

        <Button type="submit" size="lg" fullWidth className="auth-form__submit">
          Se connecter
        </Button>
      </form>

      <Link to="/mot-de-passe-oublie" className="auth-form__link">
        Mot de passe oublié ?
      </Link>
    </AuthShell>
  )
}

export default Connexion
