import { NavLink, useLocation } from 'react-router-dom'
import './Layout.css'

function Layout({ menuItems = [], topbarTitle, user = {}, children }) {
  const location = useLocation()
  const initials = (user.name || 'U')
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar__brand">
          <span className="sidebar__brand-logo">P</span>
          <span className="sidebar__brand-name">ParcInfo</span>
        </div>

        <nav className="sidebar__nav" aria-label="Menu principal">
          {menuItems.map((item) => {
            const isActive = item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to)
            return (
              <NavLink
                key={item.label}
                to={item.to}
                className={`sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
              >
                {item.icon && <span className="sidebar__icon">{item.icon}</span>}
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>
      </aside>

      <div className="layout__main">
        <header className="topbar">
          <div className="topbar__left">
            {topbarTitle && <span className="topbar__title">{topbarTitle}</span>}
          </div>
          <div className="topbar__right">
            <div className="topbar__user">
              <span className="topbar__avatar">{initials}</span>
              <div className="topbar__user-info">
                <span className="topbar__user-name">{user.name || ''}</span>
                {user.role && <span className="topbar__user-role">{user.role}</span>}
              </div>
            </div>
          </div>
        </header>

        <main className="layout__content">{children}</main>
      </div>
    </div>
  )
}

export default Layout
