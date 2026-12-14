import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Logo inverse />
          <p>Photo-based virtual try-on</p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/try-on">Try-on studio</Link>
          <Link to="/#how-it-works">How it works</Link>
        </div>
        <div>
          <h3>Privacy</h3>
          <span className="footer-text">Uploaded photos stay under your control.</span>
        </div>
      </div>
      <div className="footer-bottom"><span>© 2026 La Façon</span><span>Private by design</span></div>
    </footer>
  )
}
