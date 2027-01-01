import './Badge.css'

function Badge({ children, tone = 'neutral', dot = false, className = '' }) {
  const classes = ['badge', `badge--${tone}`, dot ? 'badge--dot' : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={classes}>
      {dot && <span className="badge__dot" aria-hidden="true" />}
      {children}
    </span>
  )
}

export default Badge
