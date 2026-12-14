import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { ArrowUp, MapPin, Menu, X } from 'lucide-react'
import { business } from '../data/site.js'
import WhatsAppLink from './WhatsAppLink.jsx'

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/destinations', label: 'Destinations' },
  { href: '/#fleet', label: 'Vehicles' },
  { href: '/#contact', label: 'Contact' },
]

function Brand({ footer = false }) {
  return (
    <Link className={footer ? 'brand brand-footer' : 'brand'} to="/" aria-label="Skandha Holidays home">
      <img src="/images/skandha-holidays-logo-transparent.png" alt="Skandha animex logo" />
    </Link>
  )
}

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const isDestinations = location.pathname.startsWith('/destinations')
    document.title = (isDestinations ? 'Kerala & Karnataka Destinations' : business.tagline) + ' | ' + business.name
    if (location.hash) {
      window.setTimeout(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth' }), 50)
    }
  }, [location.pathname, location.hash])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="nav-wrap">
          <Brand />
          <nav
            className={menuOpen ? 'main-nav is-open' : 'main-nav'}
            id="main-navigation"
            aria-label="Main navigation"
            onKeyDown={event => {
              if (event.key === 'Escape') closeMenu()
            }}
          >
            {navigation.map(item => (
              <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
            ))}
            <WhatsAppLink
              className="button button-primary mobile-nav-whatsapp"
              message="Hello Skandha Holidays, I would like to make a travel enquiry."
            />
          </nav>
          <div className="nav-actions">
            <WhatsAppLink
              className="button button-primary nav-whatsapp"
              message="Hello Skandha Holidays, I would like to make a travel enquiry."
            >
              Enquire on WhatsApp
            </WhatsAppLink>
            <button
              className="icon-button menu-toggle"
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              onClick={() => setMenuOpen(open => !open)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-intro">
            <Brand footer />
            <p>{business.tagline}</p>
            <WhatsAppLink
              className="footer-enquire"
              message="Hello Skandha Holidays, I would like to make a travel enquiry."
            >
              Start a conversation
            </WhatsAppLink>
          </div>
          <div className="footer-links-group">
            <h2>Explore</h2>
            {navigation.filter(item => item.href !== '/').map(item => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </div>
          <div className="footer-contact">
            <h2>Find us in Payyanur</h2>
            <p><MapPin size={18} aria-hidden="true" />{business.address}</p>
            <WhatsAppLink message="Hello Skandha Holidays, I would like to ask about your travel services.">
              WhatsApp enquiry
            </WhatsAppLink>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} {business.name}</span>
          <span>{business.tagline}</span>
          <a href="#main" className="back-top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </footer>

      <WhatsAppLink
        className="floating-whatsapp"
        message="Hello Skandha Holidays, I would like to make a travel enquiry."
      >
        <span>Enquire</span>
      </WhatsAppLink>
    </>
  )
}
