import { ArrowUpRight, ArrowRight, MessageCircle, Compass, Plane, Hotel, Sun, FileCheck2, Car, MapPin, Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { business } from '../data/site.js'
import { buildWhatsAppUrl } from '../lib/enquiry.js'

export const serviceIcons = { compass: Compass, plane: Plane, hotel: Hotel, sun: Sun, file: FileCheck2, car: Car }

export function WhatsAppLink({ children = 'Enquire on WhatsApp', message = `Hello ${business.name}, I would love some help planning my next trip.`, className = 'button button-primary' }) {
  return <a className={className} href={buildWhatsAppUrl(business.whatsapp, message)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />{children}</a>
}

export function SectionHeading({ eyebrow, title, description, to, link = 'Explore more' }) {
  return <div className="section-heading"><div><span className="eyebrow"><i />{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>{to && <Link className="text-link" to={to}>{link}<ArrowUpRight size={19} /></Link>}</div>
}

export function PageHeading({ eyebrow, title, description }) {
  return <header className="page-heading container"><span className="eyebrow"><i />{eyebrow}</span><h1>{title}</h1>{description && <p>{description}</p>}</header>
}

export function DestinationCard({ destination, index = 0 }) {
  return <Link className="destination-card" to={`/destinations/${destination.id}`}><img src={destination.image} alt={destination.alt} loading="lazy" /><span className="destination-number">{String(index + 1).padStart(2, '0')}</span><div className="destination-caption"><span>{destination.country}</span><h3>{destination.name}</h3><p>{destination.mood}</p></div><span className="round-arrow"><ArrowUpRight size={20} /></span></Link>
}

export function PackageCard({ item }) {
  return <article className="package-card"><Link to={`/packages/${item.id}`} className="package-image"><img src={item.image} alt={item.alt} loading="lazy" /><span className="image-tag">{item.category}</span><span className="package-image-arrow"><ArrowUpRight size={22} /></span></Link><div className="package-body"><div className="package-meta"><span><MapPin size={13} />{item.destination}</span><span><Clock3 size={13} />{item.duration}</span></div><h3><Link to={`/packages/${item.id}`}>{item.name}</Link></h3><p>{item.description}</p><div className="package-bottom"><span>Tailored to you</span><Link to={`/contact?service=Tour%20packages&destination=${encodeURIComponent(item.destination)}&package=${encodeURIComponent(item.name)}`} className="text-link">Enquire on WhatsApp<ArrowUpRight size={16} /></Link></div></div></article>
}

export function ServiceCard({ service, index }) {
  const Icon = serviceIcons[service.icon]
  return <Link to={`/services/${service.id}`} className="service-card">
    <div className="service-card-image"><img src={service.image} alt={service.imageAlt} loading="lazy" width="1200" height="675" /></div>
    <div className="service-card-content">
      <div className="service-card-top"><span className="service-icon"><Icon size={25} strokeWidth={1.4} /></span><span>{String(index + 1).padStart(2, '0')}</span></div>
      <h3>{service.name}</h3><p>{service.description}</p><ArrowUpRight className="service-arrow" size={20} />
    </div>
  </Link>
}

export function FinalCTA({ eyebrow = 'THE WORLD IS STILL FULL OF FIRSTS', title = <>Where shall we <em>go next?</em></>, description = 'A place you’ve dreamed of. A feeling you’ve missed. Let’s start there.', buttonText = 'Let’s plan your trip' }) {
  return <section className="final-cta container"><div className="cta-orbit" aria-hidden="true"><Sun size={130} strokeWidth={0.6} /></div><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{description}</p></div><Link to="/contact" className="button button-cream">{buttonText}<ArrowUpRight size={19} /></Link></section>
}

export function EmptyState({ reset }) {
  return <div className="empty-state"><Compass size={42} strokeWidth={1} /><h3>A different adventure awaits.</h3><p>There are no sample trips matching this selection. Try another destination or tell us what you have in mind.</p><div className="button-row"><button className="button button-primary" onClick={reset}>Show all trips</button><Link to="/contact" className="text-link">Plan a custom trip<ArrowRight size={18} /></Link></div></div>
}
