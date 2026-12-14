import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, ArrowLeft, MapPin, Clock3, Check, Plus, Minus, Compass, Heart, MessageCircle, Search } from 'lucide-react'
import { business, destinations, packages, packageDestinations, services, hotels, testimonials, sampleNotice } from '../data/site.js'
import { PageHeading, DestinationCard, PackageCard, ServiceCard, SectionHeading, FinalCTA, WhatsAppLink, EmptyState, serviceIcons } from '../components/UI.jsx'

export function About() {
  return <>
    <PageHeading eyebrow="TRAVRAYS TOURS & TRAVELS" title={<>Your Journey,<br /><em>Our Commitment.</em></>} description={business.introduction} />
    <section className="container about-story">
      <div className="about-photo"><img src="/images/hero-coast.webp" alt="A coastal landscape representing worldwide travel inspiration" /><span className="image-tag">TravRays Tours & Travels</span></div>
      <div className="about-story-copy"><span className="eyebrow"><i />TRAVEL MANAGEMENT, MADE PERSONAL</span><h2>Reliable travel.<br /><em>Personal support.</em></h2><p>{business.specialties}</p><p>{business.commitment}</p><WhatsAppLink /></div>
    </section>
    <section className="container section-space about-purpose" aria-label="Our mission and vision">
      <article className="value-card"><Compass size={29} strokeWidth={1.3} /><span className="eyebrow">OUR MISSION</span><p>{business.mission}</p></article>
      <article className="value-card"><Heart size={29} strokeWidth={1.3} /><span className="eyebrow">OUR VISION</span><p>{business.vision}</p></article>
    </section>
    <section className="container section-space about-reasons">
      <SectionHeading eyebrow="WHY CHOOSE TRAVRAYS?" title={<>Your journey.<br /><em>Our commitment.</em></>} />
      <div className="values-grid">{business.whyChoose.map(reason => <article className="value-card" key={reason}><Check size={24} strokeWidth={1.5} /><h3>{reason}</h3></article>)}</div>
      <p className="company-signoff">TravRays Tours & Travels - Making Every Journey Memorable!</p>
    </section>
    <FinalCTA />
  </>
}
export function Destinations() {
  const [category, setCategory] = useState('All places')
  return <><PageHeading eyebrow="A WORLD WAITING FOR YOU" title={<>Find your kind<br />of <em>somewhere.</em></>} description="Follow the coastline. Head for the hills. Get a little lost in a new city. Start with a place that speaks to you." /><section className="container section-bottom"><div className="filter-row">{['All places', 'Domestic', 'International'].map(item => <button className={`filter-pill ${category === item ? 'active' : ''}`} aria-pressed={category === item} key={item} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="destinations-grid destinations-page-grid">{destinations.filter(item => category === 'All places' || item.category === category).map((destination, index) => <DestinationCard key={destination.id} destination={destination} index={index} />)}</div><p className="sample-caption">Editable destination inspiration. Experiences and photography are illustrative; your plans are confirmed through your enquiry.</p></section><FinalCTA /></>
}

export function DestinationDetail() {
  const { slug } = useParams()
  const item = destinations.find(destination => destination.id === slug)
  if (!item) return <NotFound />
  return <><DetailHero image={item.image} alt={item.alt} back="/destinations" backLabel="All destinations" eyebrow={`${item.country} · ${item.vibe}`} title={item.name} description={item.mood} /><section className="container section-space detail-layout"><div><span className="eyebrow"><i />GET A LITTLE CLOSER</span><h2>A place for <em>possibility.</em></h2><p className="detail-lead">{item.description}</p><h3 className="detail-subtitle">A few things to look forward to</h3><div className="highlights-grid">{item.highlights.map((highlight, index) => <div key={highlight}><span>0{index + 1}</span><h3>{highlight}</h3><p>Add this to your wish list and ask about the possibilities for your dates.</p></div>)}</div><p className="sample-caption">These are sample sightseeing themes. Access, seasonality and arrangements need to be checked for your trip.</p></div><aside className="detail-aside"><Compass size={35} strokeWidth={1.2} /><h3>Your {item.name} story<br />starts here.</h3><p>Tell us your dates, your pace and what you would love to experience.</p><Link className="button button-primary" to={`/contact?service=Custom%20trips&destination=${encodeURIComponent(item.name)}`}>Plan a trip<ArrowUpRight size={18} /></Link><WhatsAppLink className="text-link" message={`Hello ${business.name}, I would like to plan a trip to ${item.name}. Please help me explore the options.`}>Enquire on WhatsApp</WhatsAppLink></aside></section><section className="container section-bottom"><SectionHeading eyebrow="A LITTLE INSPIRATION" title={<>Your next <em>great escape.</em></>} to="/packages" link="All packages" /><div className="packages-grid">{packages.filter(trip => trip.destination === item.name).map(trip => <PackageCard key={trip.id} item={trip} />)}</div></section><FinalCTA /></>
}

export function Packages() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'All trips'
  const destination = params.get('destination') || ''
  const search = params.get('search') || ''
  const update = (key, value) => { const next = new URLSearchParams(params); value ? next.set(key, value) : next.delete(key); setParams(next, { replace: true }) }
  const visible = packages.filter(item => (category === 'All trips' || item.tags.includes(category)) && (!destination || item.destination === destination) && `${item.name} ${item.destination} ${item.description}`.toLowerCase().includes(search.toLowerCase()))
  return <><PageHeading eyebrow="GOOD DAYS, JUST AHEAD" title={<>A starting point<br />for <em>something special.</em></>} description="Discover a little inspiration, then make it your own. These sample journeys are designed to start a conversation." /><section className="container section-bottom"><div className="package-controls"><div className="filter-row">{['All trips', 'Domestic', 'International', 'Family', 'Honeymoon'].map(item => <button key={item} aria-pressed={category === item} className={`filter-pill ${category === item ? 'active' : ''}`} onClick={() => update('category', item === 'All trips' ? '' : item)}>{item}</button>)}</div><label className="search-field"><Search size={18} /><input type="search" placeholder="Find your escape" aria-label="Search packages" value={search} onChange={event => update('search', event.target.value)} /></label></div><div className="results-row"><span aria-live="polite">{visible.length} {visible.length === 1 ? 'journey' : 'journeys'} to inspire you</span><label>Destination<select aria-label="Filter by destination" value={destination} onChange={event => update('destination', event.target.value)}><option value="">Anywhere</option>{packageDestinations.map(place => <option key={place}>{place}</option>)}</select></label></div>{visible.length ? <div className="packages-grid">{visible.map(item => <PackageCard key={item.id} item={item} />)}</div> : <EmptyState reset={() => setParams({})} />}<p className="sample-caption">{sampleNotice}</p></section><FinalCTA /></>
}

function DetailHero({ image, alt, back, backLabel, eyebrow, title, description }) {
  return <header className="detail-hero"><img src={image} alt={alt} /><div className="detail-hero-shade" /><div className="container"><Link to={back} className="detail-back"><ArrowLeft size={17} />{backLabel}</Link><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div></div></header>
}

export function PackageDetail() {
  const { slug } = useParams()
  const item = packages.find(trip => trip.id === slug)
  if (!item) return <NotFound />
  return <><DetailHero image={item.image} alt={item.alt} back="/packages" backLabel="All packages" eyebrow={`${item.category} · ${item.duration}`} title={item.name} description={item.description} /><section className="container section-space detail-layout"><div><span className="eyebrow"><i />A JOURNEY, AT YOUR PACE</span><h2>A little plan.<br />A lot of <em>possibility.</em></h2><div className="trip-highlights">{item.highlights.map(highlight => <span key={highlight}><Check size={16} />{highlight}</span>)}</div><p className="sample-caption">{sampleNotice}</p><h3 className="detail-subtitle">Your sample itinerary</h3><div className="itinerary">{item.itinerary.map((day, index) => <details key={day} open={index === 0}><summary><span>DAY {String(index + 1).padStart(2, '0')}</span><h4>{day}</h4><Plus size={18} /></summary><p>Build this day around your preferred pace and interests. Sightseeing, transfers and stay options will be discussed and confirmed as part of your personalized enquiry.</p></details>)}</div><div className="inclusions-grid"><div><h3>Possible inclusions</h3><p>Confirm the final scope in your quote.</p>{['Accommodation arrangements', 'Selected sightseeing experiences', 'Transfers as agreed in your plan'].map(text => <span key={text}><Check size={16} />{text}</span>)}</div><div><h3>Not assumed included</h3><p>Ask about any extras you need.</p>{['Flights, unless specifically agreed', 'Visa fees and travel insurance', 'Personal expenses and optional activities'].map(text => <span key={text}><Minus size={16} />{text}</span>)}</div></div></div><aside className="detail-aside"><span className="sample-label">SAMPLE JOURNEY</span><h3>Make this<br />one <em>yours.</em></h3><p><MapPin size={17} />{item.destination}</p><p><Clock3 size={17} />{item.duration}</p><p>Share your dates and travel wishes. Price and arrangements are confirmed during your enquiry.</p><Link to={`/contact?service=Tour%20packages&destination=${encodeURIComponent(item.destination)}&package=${encodeURIComponent(item.name)}`} className="button button-primary">Personalize this trip<ArrowUpRight size={18} /></Link><WhatsAppLink className="text-link" message={`Hello ${business.name}, I am interested in ${item.name} in ${item.destination} (${item.duration}). Please share options for my trip.`} /></aside></section><FinalCTA /></>
}

export function Services() {
  return <><PageHeading eyebrow="TRAVRAYS TOURS & TRAVELS" title={<>Our Services<em>.</em></>} description="International and domestic flights, hotels, holiday packages, visa assistance, insurance, transfers, sightseeing, corporate and group travel, and B2B solutions." /><section className="container section-bottom"><div className="services-grid service-overview">{services.map((service, index) => <ServiceCard key={service.id} service={service} index={index} />)}</div></section><FinalCTA /></>
}

export function ServiceDetail() {
  const { slug } = useParams()
  const item = services.find(service => service.id === slug)
  if (!item) return <NotFound />
  const Icon = serviceIcons[item.icon]
  return <><PageHeading eyebrow="THE DETAILS, TAKEN CARE OF" title={<>{item.name}<em>.</em></>} description={item.description} /><section className="container section-bottom detail-layout service-detail"><div><span className="service-icon large"><Icon size={36} strokeWidth={1.3} /></span><h2>A little help.<br /><em>A world of difference.</em></h2><p className="detail-lead">{item.intro}</p><div className="service-feature-grid">{item.items.map(feature => <div key={feature}><Check size={19} /><h3>{feature}</h3></div>)}</div><p className="sample-caption">All arrangements are subject to your confirmed requirements and the relevant provider’s terms.</p></div><aside className="detail-aside"><h3>Tell us what<br />you have in mind.</h3><p>A few details are all we need to start exploring the options with you.</p><Link to={`/contact?service=${encodeURIComponent(item.form)}`} className="button button-primary">Start your enquiry<ArrowUpRight size={18} /></Link><WhatsAppLink className="text-link" message={`Hello ${business.name}, I would like help with ${item.name.toLowerCase()}. Please guide me through the options.`} /></aside></section>{item.id === 'hotels' && <section className="container section-bottom"><SectionHeading eyebrow="STAY A LITTLE LONGER" title={<>Somewhere to <em>settle in.</em></>} description="Illustrative stay styles. These are editable sample listings, not verified properties or live availability." /><div className="hotels-grid">{hotels.map(hotel => <article className="hotel-card" key={hotel.name}><img src={hotel.image} alt={hotel.alt} loading="lazy" /><div><span className="eyebrow">{hotel.type}</span><h3>{hotel.name}</h3><span className="hotel-location"><MapPin size={14} />{hotel.location}</span><p>{hotel.description}</p><div className="amenities">{hotel.amenities.map(text => <span key={text}>{text}</span>)}</div><Link className="text-link" to={`/contact?service=Hotels%20%26%20resorts&destination=${encodeURIComponent(hotel.name)}`}>Enquire about a stay<ArrowUpRight size={18} /></Link></div></article>)}</div></section>}<FinalCTA /></>
}

export function Testimonials() {
  return <><PageHeading eyebrow="THE STORIES THAT STAY" title={<>Beautiful places.<br /><em>Personal stories.</em></>} description="A space for the journeys, little discoveries and happy memories of our travellers." /><section className="container section-bottom"><p className="notice-banner">These are sample testimonials for layout preview. Replace them with genuine customer reviews and permission before publishing.</p><div className="reviews-grid">{testimonials.map(item => <article className="review-card" key={item.name}><span className="sample-label">SAMPLE TESTIMONIAL</span><blockquote>{item.quote}</blockquote><div className="quote-person"><span>{item.initials}</span><div><strong>{item.name}</strong><small>{item.trip} · Placeholder</small></div></div></article>)}</div></section><FinalCTA /></>
}

export function NotFound() {
  return <section className="container not-found"><Compass size={60} strokeWidth={1} /><span className="eyebrow">A LITTLE OFF THE BEATEN PATH</span><h1>Let’s find your<br />way <em>back.</em></h1><p>This page isn’t on the itinerary. There are plenty of wonderful places to explore from here.</p><Link to="/" className="button button-primary">Back to home<ArrowUpRight size={18} /></Link></section>
}
