import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { useAuth } from '../services/auth'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  useEffect(() => {
    if (!open) return undefined
    function closeOnEscape(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])
  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="logo-link" onClick={() => setOpen(false)}><Logo /></Link>
        <button className="menu-button" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Primary navigation">
          <NavLink to="/" end onClick={() => setOpen(false)}>Discover</NavLink>
          <NavLink to="/try-on" onClick={() => setOpen(false)}>Try-on studio</NavLink>
          <Link to="/#how-it-works" onClick={() => setOpen(false)}>How it works</Link>
          {user ? (
            <>
              <span className="nav-user">Hi, {user.name || user.email}</span>
              <button className="nav-logout" type="button" onClick={() => { logout(); setOpen(false) }}>Log out</button>
            </>
          ) : (
            <Link className="nav-login" to="/login" onClick={() => setOpen(false)}>Log in</Link>
          )}
          <Link className="nav-cta" to="/try-on" onClick={() => setOpen(false)}>Start trying</Link>
        </nav>
      </div>
    </header>
  )
}
