import { Link, Outlet, useLocation } from 'react-router-dom'
import './Layout.css'

function Layout({ menu = [], activeKey }) {
  const location = useLocation()

  const isActive = (item) => {
    if (activeKey) return item.key === activeKey
    const matches = item.match || [item.to]
    return matches.some((prefix) => {
      if (prefix === '/') return location.pathname === '/'
      return location.pathname === prefix || location.pathname.startsWith(`${prefix}/`)
    })
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <Link to="/" className="sidebar__brand">
          ParcInfo
        </Link>

        <nav className="sidebar__nav" aria-label="Menu principal">
          {menu.map((item) => (
            <Link
              key={item.key || item.to}
              to={item.to}
              className={`sidebar__link ${isActive(item) ? 'sidebar__link--active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link to="/connexion" className="sidebar__logout">
          Se déconnecter
        </Link>
      </aside>

      <div className="layout__main">
        <Outlet />
      </div>
    </div>
  )
}

export default Layout
