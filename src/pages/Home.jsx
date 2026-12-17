import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CarFront,
  MapPin,
  Route,
} from 'lucide-react'
import { business, destinations, vehicles } from '../data/site.js'
import WhatsAppLink from '../components/WhatsAppLink.jsx'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'

const heroSlides = [
  {
    id: 'munnar',
    image: destinations.find(destination => destination.id === 'munnar').image,
    alt: destinations.find(destination => destination.id === 'munnar').alt,
    eyebrow: 'KERALA HIGHLANDS · INDIA',
    title: 'Redefining journeys.',
    emphasis: 'Elevating experiences.',
    description: 'A scenic way to explore Kerala tea country, forested highlands and quiet hill roads.',
    place: 'Munnar',
    region: 'Kerala, India',
  },
  {
    id: 'alleppey',
    image: destinations.find(destination => destination.id === 'alleppey').image,
    alt: destinations.find(destination => destination.id === 'alleppey').alt,
    eyebrow: 'BACKWATERS · KERALA',
    title: 'Let the backwaters',
    emphasis: 'set your pace.',
    description: 'Take in Kerala’s famous canals, houseboats and waterfront villages at an unhurried pace.',
    place: 'Alleppey',
    region: 'Kerala, India',
  },
  {
    id: 'hampi',
    image: destinations.find(destination => destination.id === 'hampi').image,
    alt: destinations.find(destination => destination.id === 'hampi').alt,
    eyebrow: 'HERITAGE · KARNATAKA',
    title: 'Travel through history.',
    emphasis: 'Stay for the feeling.',
    description: 'Discover Karnataka’s monumental temples, ancient streets and dramatic granite landscapes.',
    place: 'Hampi',
    region: 'Karnataka, India',
  },
]

function DestinationCard({ destination, index }) {
  const message = 'Hello Skandha Holidays, I would like to enquire about a trip to ' + destination.name + ', ' + destination.state + '. Please share itinerary and transportation options.'
  return (
    <article className="destination-card">
      <Link to={'/destinations/' + destination.id + '/'} className="destination-card-details" aria-label={'View ' + destination.name + ' destination details'}>
        <div className="destination-image">
          <img src={destination.image} alt={destination.alt} loading="lazy" />
          <span className="destination-number">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="destination-card-copy">
          <span className="destination-state">{destination.state}</span>
          <h3>{destination.name}</h3>
          <p>{destination.description}</p>
          <span className="destination-detail-link">Explore details <ArrowRight size={15} aria-hidden="true" /></span>
        </div>
      </Link>
      <WhatsAppLink className="text-link" message={message}>
        Enquire about {destination.name}
      </WhatsAppLink>
    </article>
  )
}

function Hero() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const activeSlide = heroSlides[activeSlideIndex]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const intervalId = window.setInterval(() => {
      setActiveSlideIndex(index => (index + 1) % heroSlides.length)
    }, 3000)
    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <section
      className="hero"
      aria-labelledby="hero-title"
      aria-label="Featured journeys"
      aria-roledescription="carousel"
    >
      <img
        key={activeSlide.id}
        className="hero-photo"
        src={activeSlide.image}
        alt={activeSlide.alt}
        fetchPriority={activeSlideIndex === 0 ? 'high' : 'auto'}
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-content container" key={activeSlide.id}>
        <span className="eyebrow hero-eyebrow"><i />{activeSlide.eyebrow}</span>
        <h1 id="hero-title">{activeSlide.title}<br /><em>{activeSlide.emphasis}</em></h1>
        <p>{activeSlide.description}</p>
        <div className="button-row">
          <WhatsAppLink
            className="button button-gold"
            message="Hello Skandha Holidays, I would like to discuss a travel enquiry."
          >
            Enquire on WhatsApp
          </WhatsAppLink>
          <Link className="button button-outline" to="/destinations/">Explore destinations <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="hero-note"><span className="hero-note-line" /><span>Comfort in Every Mile.<br /><strong>Excellence in Every Journey.</strong></span></div>
      </div>
      <div className="hero-place"><MapPin size={17} aria-hidden="true" /><span>{activeSlide.place}<br /><strong>{activeSlide.region}</strong></span></div>
      <div className="hero-controls" role="group" aria-label="Banner controls">
        <div className="hero-dots" role="group" aria-label="Choose a banner">
          {heroSlides.map((slide, index) => (
            <button
              className={'hero-dot' + (activeSlideIndex === index ? ' is-active' : '')}
              key={slide.id}
              type="button"
              aria-label={'Show banner ' + (index + 1) + ': ' + slide.place}
              aria-current={activeSlideIndex === index ? 'true' : undefined}
              onClick={() => setActiveSlideIndex(index)}
            />
          ))}
        </div>
      </div>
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
  return (
    <section id="destinations" className="destinations-section section-space">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><i />KERALA &amp; KARNATAKA</span>
            <h2>Find a place<br /><em>to feel away.</em></h2>
          </div>
          <div className="section-heading-side">
            <p>Twelve beautiful destinations, with six each in Kerala and Karnataka. Open any card to explore that place in more detail.</p>
            <Link to="/destinations/" className="text-link">View destinations page <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="destinations-grid">
          {destinations.map((destination, index) => <DestinationCard key={destination.id} destination={destination} index={index} />)}
        </div>
        <div className="destination-footnote"><span>6 destinations in Kerala</span><span className="footnote-dot" /><span>6 destinations in Karnataka</span><Link to="/destinations/">See all twelve <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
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

const travelQuestions = [
  {
    question: 'Where is Skandha Holidays based?',
    answer: 'We are based in Surabhi Nagar, Payyanur, Kerala, India.',
  },
  {
    question: 'Which places can I explore?',
    answer: 'Our destination guide features six places in Kerala and six in Karnataka, including Munnar, Alleppey, Coorg and Hampi. We plan journeys around your interests and dates.',
  },
  {
    question: 'What vehicles can I enquire about?',
    answer: 'Ask us about a Toyota Innova Crysta, Force Traveller, Volkswagen sedan or Force Urbania. Availability depends on your route and travel dates.',
  },
  {
    question: 'How do I start planning a trip?',
    answer: 'Send us your destination, travel dates, number of travellers and vehicle preference on WhatsApp. We will discuss an itinerary and transport options with you.',
  },
]

function TravelQuestions() {
  return (
    <section className="travel-questions section-space" aria-labelledby="travel-questions-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><i />TRAVEL QUESTIONS</span>
            <h2 id="travel-questions-title">Good to know<br /><em>before you go.</em></h2>
          </div>
          <div className="section-heading-side">
            <p>Quick answers about our location, destinations, vehicles and how to enquire.</p>
            <Link className="text-link" to="/destinations/">Explore destinations <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="travel-questions-grid">
          {travelQuestions.map(({ question, answer }) => (
            <article className="travel-question" key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </article>
          ))}
        </div>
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
          <span className="address-caption"><WhatsAppIcon size={17} />For travel enquiries, message us on WhatsApp.</span>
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
      <TravelQuestions />
      <ContactSection />
    </>
  )
}
