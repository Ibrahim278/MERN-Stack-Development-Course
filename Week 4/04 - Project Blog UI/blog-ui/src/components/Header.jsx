import { Link, NavLink } from 'react-router-dom'

export default function Header({ savedCount }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" to="/" aria-label="Neural Notes home">
          <span className="wordmark-icon" aria-hidden="true">N</span>
          <span>neural notes<span className="wordmark-period">.</span></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>Discover</NavLink>
          <NavLink to="/saved" className="saved-link">
            Reading list <span className="saved-count">{savedCount}</span>
          </NavLink>
        </nav>
        <div className="header-actions">
          <a className="header-briefing" href="/#newsletter">AI briefing</a>
          <Link className="header-cta" to="/write"><span aria-hidden="true">+</span> Add Blog</Link>
        </div>
      </div>
    </header>
  )
}
