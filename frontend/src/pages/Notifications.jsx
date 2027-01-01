import Banner from '../components/ui/Banner'
import Button from '../components/ui/Button'
import { notifications } from '../data/mock'
import './notifications.css'

function Notifications() {
  return (
    <>
      <Banner title="Notifications" subtitle="Les alertes et les nouvelles demandes" />

      <div className="notif-list">
        {notifications.map((notif) => (
          <article key={notif.titre} className={`notif-row notif-row--${notif.tone}`}>
            <span className="notif-row__dot" aria-hidden="true" />
            <div className="notif-row__main">
              <p className="notif-row__title">{notif.titre}</p>
              <p className="notif-row__details">{notif.details}</p>
            </div>
            <Button variant="soft" className="notif-row__btn">
              Ouvrir
            </Button>
          </article>
        ))}
      </div>
    </>
  )
}

export default Notifications
