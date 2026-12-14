import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CarFront,
  MapPin,
  MessageCircle,
  Route,
} from 'lucide-react'
import { business, destinations, homeDestinations, vehicles } from '../data/site.js'
import WhatsAppLink from '../components/WhatsAppLink.jsx'

function DestinationCard({ destination, index }) {
  const message = 'Hello Skandha Holidays, I would like to enquire about a trip to ' + destination.name + ', ' + destination.state + '. Please share itinerary and transportation options.'
  return (
    <article className="destination-card">
      <Link to="/destinations" className="destination-image" aria-label={'Explore ' + destination.name + ' and other destinations'}>
        <img src={destination.image} alt={destination.alt} loading="lazy" />
        <span className="destination-number">0{index + 1}</span>
      </Link>
      <div className="destination-card-copy">
        <span className="destination-state">{destination.state}</span>
        <h3>{destination.name}</h3>
        <p>{destination.description}</p>
        <WhatsAppLink className="text-link" message={message}>
          Enquire about {destination.name}
        </WhatsAppLink>
      </div>
    </article>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img
        className="hero-photo"
        src="/images/skandha-hero.webp"
        alt="Misty green tea hills in Kerala’s Western Ghats"
        fetchPriority="high"
      />
      <div className="hero-shade" />
      <div className="hero-content container">
        <span className="eyebrow hero-eyebrow"><i />PAYYANUR, KERALA · INDIA</span>
        <h1 id="hero-title">Redefining journeys.<br /><em>Elevating experiences.</em></h1>
        <p>Premium corporate travel management, executive transportation and bespoke journeys, thoughtfully planned around you.</p>
        <div className="button-row">
          <WhatsAppLink
            className="button button-gold"
            message="Hello Skandha Holidays, I would like to discuss a travel enquiry."
          >
            Enquire on WhatsApp
          </WhatsAppLink>
          <Link className="button button-outline" to="/destinations">Explore destinations <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="hero-note"><span className="hero-note-line" /><span>Comfort in Every Mile.<br /><strong>Excellence in Every Journey.</strong></span></div>
      </div>
      <a className="hero-place" href="/#about"><MapPin size={17} aria-hidden="true" /><span>Rooted in Payyanur<br /><strong>Kerala, India</strong></span></a>
    </section>
  )
}

function AboutSection() {
  return (
    <section id="about" className="about-section section-space">
      <div className="container about-layout">
        <div className="about-visual">
          <img className="about-image-main" src="/images/kerala.webp" alt="A traditional houseboat on Kerala’s palm-lined backwaters" loading="lazy" />
          <div className="about-image-inset">
            <img src="/images/mountains.webp" alt="Green hills in the Western Ghats" loading="lazy" />
            <span>Kerala · Karnataka · Beyond</span>
          </div>
          <div className="about-visual-mark"><Route size={25} strokeWidth={1.4} aria-hidden="true" /><span>Journeys<br />with care</span></div>
        </div>
        <div className="about-copy">
          <span className="eyebrow"><i />ABOUT SKANDHA HOLIDAYS</span>
          <h2>Redefining journeys.<br /><em>Elevating experiences.</em></h2>
          {business.about.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          <div className="about-signoff"><span>SKANDHA HOLIDAYS</span><strong>{business.tagline}</strong></div>
        </div>
      </div>
      <div className="container service-pillars" aria-label="Our travel services">
        <div><BriefcaseBusiness aria-hidden="true" /><span>Corporate travel<br /><strong>management</strong></span></div>
        <div><CarFront aria-hidden="true" /><span>Executive<br /><strong>transportation</strong></span></div>
        <div><Route aria-hidden="true" /><span>Bespoke luxury<br /><strong>travel experiences</strong></span></div>
      </div>
    </section>
  )
}

function DestinationsSection() {
  const featured = homeDestinations.map(id => destinations.find(destination => destination.id === id)).filter(Boolean)
  return (
    <section id="destinations" className="destinations-section section-space">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><i />KERALA &amp; KARNATAKA</span>
            <h2>Find a place<br /><em>to feel away.</em></h2>
          </div>
          <div className="section-heading-side">
            <p>From misty hill country to quiet backwaters and historic cities, explore thoughtfully planned journeys across South India.</p>
            <Link to="/destinations" className="text-link">View all destinations <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="destinations-grid">
          {featured.map((destination, index) => <DestinationCard key={destination.id} destination={destination} index={index} />)}
        </div>
        <div className="destination-footnote"><span>5 destinations in Kerala</span><span className="footnote-dot" /><span>5 destinations in Karnataka</span><Link to="/destinations">See all ten <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
      </div>
    </section>
  )
}

function FleetSection() {
  return (
    <section id="fleet" className="fleet-section section-space">
      <div className="container">
        <div className="section-heading fleet-heading">
          <div>
            <span className="eyebrow"><i />EXECUTIVE TRANSPORTATION</span>
            <h2>The right ride<br /><em>for the road ahead.</em></h2>
          </div>
          <div className="section-heading-side">
            <p>Choose from the vehicles in our fleet for private journeys, family travel, group tours and business trips.</p>
          </div>
        </div>
        <div className="fleet-grid">
          {vehicles.map((vehicle, index) => {
            const message = 'Hello Skandha Holidays, I would like to enquire about booking the ' + vehicle.name + '. My trip details are: '
            return (
              <article className="vehicle-card" key={vehicle.id}>
                <div className="vehicle-image">
                  <img src={vehicle.image} alt={vehicle.alt} loading="lazy" />
                  <span className="vehicle-index">0{index + 1}</span>
                </div>
                <div className="vehicle-card-copy">
                  <span className="vehicle-type">SKANDHA HOLIDAYS FLEET</span>
                  <h3>{vehicle.name}</h3>
                  <p>{vehicle.description}</p>
                  <ul className="vehicle-features">
                    {vehicle.features.map(feature => <li key={feature}>{feature}</li>)}
                  </ul>
                  <WhatsAppLink className="text-link" message={message}>Enquire about this vehicle</WhatsAppLink>
                </div>
              </article>
            )
          })}
        </div>
        <p className="fleet-note">Vehicle availability is confirmed after we understand your route and travel dates.</p>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" className="contact-section section-space">
      <div className="container contact-panel">
        <div className="contact-copy">
          <span className="eyebrow"><i />LET’S PLAN YOUR JOURNEY</span>
          <h2>Where would you<br /><em>like to go?</em></h2>
          <p>Tell us what you have in mind. We’ll start with your destination, dates and the way you want the journey to feel.</p>
          <WhatsAppLink
            className="button button-gold"
            message="Hello Skandha Holidays, I would like to make a travel enquiry."
          >
            Start a WhatsApp enquiry
          </WhatsAppLink>
        </div>
        <div className="contact-address">
          <span className="contact-icon"><MapPin size={24} aria-hidden="true" /></span>
          <span className="eyebrow">VISIT OR CONTACT US</span>
          <h3>Skandha Holidays</h3>
          <p>{business.address}</p>
          <span className="contact-divider" />
          <span className="address-caption"><MessageCircle size={17} aria-hidden="true" />For travel enquiries, message us on WhatsApp.</span>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <DestinationsSection />
      <FleetSection />
      <ContactSection />
    </>
  )
}
