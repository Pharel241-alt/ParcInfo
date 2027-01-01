import './Badge.css'

function Badge({ children, tone = 'neutral', variant = 'soft', className = '' }) {
  const classes = ['badge', `badge--${variant}`, `badge--${tone}`, className].filter(Boolean).join(' ')

  return <span className={classes}>{children}</span>
}

export default Badge
