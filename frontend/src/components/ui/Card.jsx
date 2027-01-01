import './Card.css'

function Card({ children, title, action, className = '', padding = true, ...props }) {
  const classes = ['card', padding ? 'card--padded' : '', className].filter(Boolean).join(' ')

  return (
    <div className={classes} {...props}>
      {(title || action) && (
        <div className="card__header">
          {title ? <h3 className="card__title">{title}</h3> : <span />}
          {action ? <div className="card__action">{action}</div> : null}
        </div>
      )}
      <div className="card__body">{children}</div>
    </div>
  )
}

export default Card
