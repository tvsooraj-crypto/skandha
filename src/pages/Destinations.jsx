import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import { destinations } from '../data/site.js'
import WhatsAppLink from '../components/WhatsAppLink.jsx'

function PlaceCard({ destination, index }) {
  const message = 'Hello Skandha Holidays, I would like to enquire about a trip to ' + destination.name + ', ' + destination.state + '. Please share suggested itinerary and vehicle options.'
  return (
    <article className="place-card">
      <Link className="place-card-details" to={'/destinations/' + destination.id + '/'} aria-label={'View ' + destination.name + ' destination details'}>
        <div className="place-image">
          <img src={destination.image} alt={destination.alt} loading="lazy" />
          <span className="place-number">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="place-copy">
          <span className="destination-state"><MapPin size={14} aria-hidden="true" />{destination.state}</span>
          <h3>{destination.name}</h3>
          <p>{destination.description}</p>
          <span className="place-details-link">See destination details <ArrowRight size={15} aria-hidden="true" /></span>
        </div>
      </Link>
      <WhatsAppLink className="button button-outline-dark place-enquire" message={message}>
        Enquire about {destination.name}
      </WhatsAppLink>
    </article>
  )
}
export default function Destinations() {
  const states = ['Kerala', 'Karnataka']
  return (
    <>
      <section className="destinations-hero">
        <img className="destinations-hero-photo" src={destinations.find(destination => destination.id === "munnar").image} alt="" aria-hidden="true" />
        <div className="destinations-hero-shade" />
        <div className="container destinations-hero-content">
          <Link to="/" className="back-link"><ArrowLeft size={16} aria-hidden="true" />Back home</Link>
          <span className="eyebrow"><i />SOUTH INDIA, THOUGHTFULLY EXPLORED</span>
          <h1>Places to go.<br /><em>Journeys to remember.</em></h1>
          <p>Explore six destinations in Kerala and six in Karnataka. Choose a place and tell us what kind of journey you have in mind.</p>
          <a className="button button-gold" href="#kerala">Browse destinations <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </section>
      <div className="container destination-guide">
        {states.map((state, stateIndex) => {
          const places = destinations.filter(destination => destination.state === state)
          const sectionId = state.toLowerCase()
          return (
            <section className="destination-state-section" id={sectionId} key={state}>
              <div className="section-heading">
                <div>
                  <span className="eyebrow"><i />0{stateIndex + 1} · {places.length} PLACES</span>
                  <h2>{state}<em>.</em></h2>
                </div>
                <p>{state === 'Kerala'
                  ? 'Backwaters, hill country, coast and forest scenery, with Payyanur as our home base.'
                  : 'Heritage cities, Western Ghats landscapes, historic sites and a relaxed stretch of coast.'}</p>
              </div>
              <div className="places-grid">
                {places.map((destination, index) => <PlaceCard key={destination.id} destination={destination} index={index + 1} />)}
              </div>
            </section>
          )
        })}
      </div>
      <section className="destinations-cta">
        <div className="container destinations-cta-inner">
          <div><span className="eyebrow"><i />MADE A SHORTLIST?</span><h2>Let’s shape the<br /><em>journey together.</em></h2></div>
          <Link className="button button-gold" to="/#contact">Talk to Skandha Holidays <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  )
}
