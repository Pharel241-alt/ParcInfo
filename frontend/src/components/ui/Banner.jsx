import './Banner.css'

function Banner({ title, subtitle, children, right, className = '' }) {
  return (
    <section className={`banner ${className}`}>
      <div className="banner__main">
        <h1 className="banner__title">{title}</h1>
        {subtitle ? <p className="banner__subtitle">{subtitle}</p> : null}
        {children}
      </div>
      {right ? <div className="banner__right">{right}</div> : null}
    </section>
  )
}

export default Banner
