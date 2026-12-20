function Card({ title, children, footer }) {
  return (
    <article className="card">
      {title && <h2>{title}</h2>}
      <div className="card-content">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </article>
  )
}

export default Card