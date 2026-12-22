import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="wordmark" to="/">
          <span className="wordmark-icon" aria-hidden="true">N</span>
          <span>neural notes<span className="wordmark-period">.</span></span>
        </Link>
        <p>Thoughtful perspectives on artificial intelligence.</p>
        <span>© {new Date().getFullYear()} Neural Notes</span>
      </div>
    </footer>
  )
}
