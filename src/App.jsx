import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Logo from './components/Logo.jsx'
import Home from './pages/Home.jsx'
import Postuler from './pages/Postuler.jsx'
import Admin from './pages/Admin.jsx'

const TIKTOK_URL = 'https://www.tiktok.com/@nova.la.voix.des'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <header className="nav">
        <div className="container nav-inner">
          <Link to="/" className="nav-logo" aria-label="NOVA — Accueil">
            <Logo size="sm" />
          </Link>
          <nav className="nav-links">
            <NavLink to="/" end>
              Accueil
            </NavLink>
            <a href="/#comment">Comment ça marche</a>
            <a href="/#apropos">À propos</a>
          </nav>
          <div className="nav-actions">
            <a
              className="btn btn-ghost btn-tiktok"
              href={TIKTOK_URL}
              target="_blank"
              rel="noreferrer"
            >
              <TikTokIcon /> <span className="hide-sm">Nous suivre</span>
            </a>
            <Link to="/postuler" className="btn btn-primary">
              Faire une demande
            </Link>
          </div>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/postuler" element={<Postuler />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <Logo size="md" white />
            <p>
              Nourrir le potentiel · Oser l'excellence · Vivre sa créativité ·
              Apporter des solutions
            </p>
          </div>
          <div className="footer-col">
            <h4>Plateforme</h4>
            <Link to="/">Accueil</Link>
            <Link to="/postuler">Faire une demande</Link>
            <a href="/#comment">Comment ça marche</a>
          </div>
          <div className="footer-col">
            <h4>Nous suivre</h4>
            <a href={TIKTOK_URL} target="_blank" rel="noreferrer">
              TikTok — @nova.la.voix.des
            </a>
            <a href="mailto:josuekomadan@gmail.com">Contact</a>
            <Link to="/admin">Espace équipe</Link>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} NOVA — La Voix des Jeunes · CDEJ TG0905</span>
        </div>
      </footer>
    </>
  )
}

export function TikTokIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .595.047.88.14V9.4a6.33 6.33 0 0 0-.88-.05A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
    </svg>
  )
}
