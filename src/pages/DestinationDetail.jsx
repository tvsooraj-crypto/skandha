import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react'
import { destinations } from '../data/site.js'
import WhatsAppLink from '../components/WhatsAppLink.jsx'

export default function DestinationDetail() {
  const { destinationId } = useParams()
  const destination = destinations.find(place => place.id === destinationId)

  if (!destination) return <Navigate to="/destinations/" replace />

  const message = 'Hello Skandha Holidays, I would like to enquire about a trip to ' + destination.name + ', ' + destination.state + '. Please share a suggested itinerary and vehicle options.'

  return (
    <>
      <section className="destination-detail-hero">
        <img className="destination-detail-photo" src={destination.image} alt={destination.alt} />
        <div className="destination-detail-shade" />
        <div className="container destination-detail-heading">
          <Link to="/destinations/" className="back-link"><ArrowLeft size={16} aria-hidden="true" />All destinations</Link>
          <span className="eyebrow"><i /><MapPin size={14} aria-hidden="true" />{destination.state}, India</span>
          <h1>{destination.name}<em>.</em></h1>
          <p>{destination.description}</p>
        </div>
      </section>
      <section className="destination-detail-section section-space">
        <div className="container destination-detail-layout">
          <div className="destination-detail-copy">
            <span className="eyebrow"><i />A CLOSER LOOK</span>
            <h2>Make space for<br /><em>{destination.name}.</em></h2>
            <p>{destination.overview}</p>
            <WhatsAppLink className="button button-primary" message={message}>
              Enquire about {destination.name}
            </WhatsAppLink>
          </div>
          <div className="destination-highlights">
            <span className="eyebrow"><i />PLACES TO EXPERIENCE</span>
            <h2>Highlights</h2>
            <ul>
              {destination.highlights.map(highlight => <li key={highlight}><ArrowRight size={16} aria-hidden="true" />{highlight}</li>)}
            </ul>
            <Link className="text-link" to="/destinations/">Explore all twelve destinations <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
