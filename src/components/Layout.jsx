import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X, MapPin, Mail, Phone, ArrowUp } from 'lucide-react'
import { business, services } from '../data/site.js'
import { WhatsAppLink } from './UI.jsx'
import useMotionExperience from '../lib/useMotionExperience.js'

const links = [['/', 'Home'], ['/about', 'About Us'], ['/destinations', 'Destinations'], ['/packages', 'Tour Packages'], ['/services', 'Our Services'], ['/gallery', 'Gallery'], ['/testimonials', 'Testimonials'], ['/contact', 'Contact Us']]

export function Brand({ footer = false }) {
  return <Link to="/" className={`brand ${footer ? 'brand-footer' : ''}`} aria-label={`${business.name} home`}><img className="brand-logo" src="/images/travrays-logo-transparent.png" alt="" /></Link>
}

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const menuButton = useRef(null)
  const mainRef = useRef(null)
  const lenisRef = useMotionExperience(mainRef, location.pathname)
  useEffect(() => {
    document.title = `${location.pathname === '/' ? 'Your Journey, Our Commitment' : location.pathname.split('/').filter(Boolean).map(part => part.replaceAll('-', ' ')).join(' · ')} | ${business.name}`
  }, [location.pathname])
  const closeMenu = () => setMenuOpen(false)
  return <><a className="skip-link" href="#main">Skip to content</a><header className="site-header"><div className="nav-wrap"><Brand /><nav aria-label="Main navigation" id="main-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'} onKeyDown={event => { if (event.key === 'Escape') { closeMenu(); menuButton.current?.focus() } }}>{links.map(([to, text]) => <NavLink to={to} end={to === '/'} key={to} onClick={closeMenu}>{text}</NavLink>)}<WhatsAppLink className="button button-primary mobile-nav-whatsapp" /></nav><div className="nav-actions"><WhatsAppLink className="button button-primary nav-whatsapp" /><button ref={menuButton} className="icon-button menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div></div></header><main id="main" ref={mainRef} tabIndex={-1}><Outlet /></main><footer className="site-footer"><div className="container footer-grid"><div className="footer-intro"><Brand footer /><p>Your Journey, Our Commitment.<br />Making Every Journey Memorable!</p><WhatsAppLink className="text-link footer-enquire">Let’s talk travel<ArrowUpRight size={18} /></WhatsAppLink></div><div><h3>A little exploring</h3><div className="footer-links">{links.filter(([to]) => to !== '/').map(([to, text]) => <Link key={to} to={to}>{text}</Link>)}</div></div><div><h3>Our Services</h3><div className="footer-links">{services.map(service => <Link key={service.id} to={`/services/${service.id}`}>{service.name}</Link>)}</div></div><div><h3>Find us here</h3>{business.phones.map(phone => <p className="footer-contact" key={phone.value}><Phone size={17} /><a href={'tel:' + phone.value.replace(/[^+\d]/g, '')}>{phone.label}: {phone.value}</a></p>)}<p className="footer-contact"><MapPin size={17} />{business.address}</p><a className="footer-contact footer-map-link" href={business.mapUrl} target="_blank" rel="noopener noreferrer"><MapPin size={17} />Open in Google Maps<ArrowUpRight size={14} /></a>{business.email && <p className="footer-contact"><Mail size={17} />{business.email}</p>}{business.social.length > 0 && <div className="social-links">{business.social.map(item => <a key={item.label} href={item.url} target="_blank" rel="noreferrer">{item.label}<ArrowUpRight size={14} /></a>)}</div>}</div></div><div className="footer-bottom container"><span>© {new Date().getFullYear()} {business.name}. A world of possibilities.</span><span>{business.isPlaceholder ? 'Concept brand · Sample travel content' : business.tagline}</span><button onClick={() => lenisRef.current ? lenisRef.current.scrollTo(0) : window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })} className="back-top">Back to top<ArrowUp size={15} /></button></div></footer><WhatsAppLink className="floating-whatsapp"><span>Let’s plan a trip</span></WhatsAppLink></>
}
