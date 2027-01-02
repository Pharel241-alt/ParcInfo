import { Link } from 'react-router-dom'
import './auth.css'

function AuthShell({ titleLines, subtitle, className = '', children }) {
  return (
    <div className={`auth ${className}`}>
      <aside className="auth__panel">
        <Link to="/connexion" className="auth__brand">
          ParcInfo
        </Link>

        <div className="auth__hero">
          <h2 className="auth__hero-title">
            {titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          {subtitle ? <p className="auth__hero-subtitle">{subtitle}</p> : null}
          <span className="auth__bar" aria-hidden="true" />
        </div>
      </aside>

      <main className="auth__content">
        <div className="auth-form">{children}</div>
      </main>
    </div>
  )
}

export default AuthShell
