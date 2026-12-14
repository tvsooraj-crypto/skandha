import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight, Compass, MapPin, CalendarDays, Heart, UsersRound, Sparkles, Check, MoveUpRight, Quote } from 'lucide-react'
import { business, destinations, packages, packageDestinations, services, testimonials } from '../data/site.js'
import { DestinationCard, PackageCard, ServiceCard, SectionHeading, WhatsAppLink, FinalCTA } from '../components/UI.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'

gsap.registerPlugin(ScrollTrigger)

const heroSlides = [
  { src: '/images/hero-coast.webp', alt: 'A lush island curving around a turquoise lagoon', label: 'BEACH HOLIDAYS' },
  { src: '/images/maldives.webp', alt: 'Overwater villas above a clear tropical sea', label: 'MALDIVES' },
  { src: '/images/kerala.webp', alt: 'A quiet palm-lined waterway in Kerala', label: 'KERALA' },
]

function TripFinder() {
  const [destination, setDestination] = useState('')
  const [style, setStyle] = useState('')
  const navigate = useNavigate()
  return <form className="trip-finder" onSubmit={event => { event.preventDefault(); navigate(`/packages?${new URLSearchParams({ destination, category: style })}`) }}><div className="finder-intro"><Compass size={31} strokeWidth={1.2} /><span>Planning a trip?<strong>Find a holiday package.</strong></span></div><label className="finder-field"><MapPin size={19} /><span>DESTINATION<select aria-label="Choose a destination" value={destination} onChange={event => setDestination(event.target.value)}><option value="">Choose a destination</option>{packageDestinations.map(item => <option key={item}>{item}</option>)}</select></span></label><label className="finder-field"><CalendarDays size={19} /><span>TRIP TYPE<select aria-label="Choose a trip type" value={style} onChange={event => setStyle(event.target.value)}><option value="">All trip types</option>{['Domestic', 'International', 'Family', 'Honeymoon'].map(item => <option key={item}>{item}</option>)}</select></span></label><button className="button button-primary" type="submit">Find packages<ArrowUpRight size={20} /></button></form>
}

function HeroScrollShowcase({ activeHeroImage, heroRef }) {
  return <section className="hero" ref={heroRef} aria-label="Travel inspiration">
    <div className="hero-stage">
      {heroSlides.map((slide, index) => <img key={slide.src} className={`hero-image${index === activeHeroImage ? ' is-active' : ''}`} src={slide.src} alt={slide.alt} aria-hidden={index !== activeHeroImage} fetchPriority={index === 0 ? 'high' : 'auto'} />)}
      <div className="hero-shade" />
      <div className="hero-content"><div className="hero-eyebrow"><span /> TRAVRAYS TOURS & TRAVELS</div><h1>Your Journey,<br /><em>Our Commitment</em></h1><p>Book flights, hotels, holiday packages, visas and more with TravRays. Based in India and UAE, we help you travel worldwide.</p><div className="button-row"><Link to="/packages" className="button button-cream">View holiday packages<ArrowUpRight size={18} /></Link><WhatsAppLink className="hero-whatsapp">Chat with us</WhatsAppLink></div></div>
      <div className="hero-side-note"><span>INDIA &amp; UAE</span><div /><span>{String(activeHeroImage + 1).padStart(2, '0')} / 03 | {heroSlides[activeHeroImage].label}</span></div>
      <div className="hero-postcard"><span className="postcard-icon"><MoveUpRight size={21} /></span><div><small>TRAVEL SUPPORT</small><span>Plan your trip with us.</span></div></div>
      <a className="hero-scroll" href="#discover" aria-label="Scroll to popular destinations"><ArrowDown size={18} /></a>
    </div>
    <div className="hero-scroll-track" aria-hidden="true">{heroSlides.map(slide => <div className="hero-scroll-marker" key={slide.src} />)}</div>
  </section>
}

export default function Home() {
  const [category, setCategory] = useState('All trips')
  const [activeHeroImage, setActiveHeroImage] = useState(0)
  const heroRef = useRef(null)
  const visiblePackages = packages.filter(item => category === 'All trips' || item.tags.includes(category)).slice(0, category === 'Family' ? 4 : 3)

  useLayoutEffect(() => {
    const hero = heroRef.current
    if (!hero) return undefined
    const media = gsap.matchMedia()

    media.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 761px)' }, ({ conditions }) => {
      if (!conditions.motion) return undefined
      const context = gsap.context(() => {
        const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })
        timeline
          .from('.hero-eyebrow', { autoAlpha: 0, y: 16, duration: 0.65 })
          .from('.hero-content h1', { autoAlpha: 0, y: 40, clipPath: 'inset(0 0 100% 0)', duration: 1.1, clearProps: 'clipPath,transform,opacity,visibility' }, '-=0.34')
          .from('.hero-content > p', { autoAlpha: 0, y: 24, duration: 0.8 }, '-=0.62')
          .from('.hero .button-row > *', { autoAlpha: 0, y: 20, duration: 0.7, stagger: 0.12, clearProps: 'transform,opacity,visibility' }, '-=0.48')
          .from('.hero-postcard, .hero-side-note, .hero-scroll', { autoAlpha: 0, y: 18, duration: 0.7, stagger: 0.1 }, '-=0.38')

        if (conditions.desktop) {
          gsap.fromTo('.hero-image',
            { scale: 1.04, yPercent: 0 },
            { scale: 1.15, yPercent: 2, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom bottom', scrub: 1 } })
        }
      }, hero)
      return () => context.revert()
    })

    return () => media.revert()
  }, [])

  useEffect(() => {
    const hero = heroRef.current
    const stage = hero?.querySelector('.hero-stage')
    const marker = hero?.querySelector('.hero-scroll-marker')
    if (!hero || !stage || !marker || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const updateHeroImage = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const stickyTop = Number.parseFloat(getComputedStyle(stage).top) || 0
        const heroStart = hero.getBoundingClientRect().top + window.scrollY - stickyTop
        const progress = Math.max(0, window.scrollY - heroStart)
        const nextImage = Math.min(heroSlides.length - 1, Math.floor(progress / marker.offsetHeight))
        setActiveHeroImage(current => current === nextImage ? current : nextImage)
      })
    }

    updateHeroImage()
    window.addEventListener('scroll', updateHeroImage, { passive: true })
    window.addEventListener('resize', updateHeroImage)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateHeroImage)
      window.removeEventListener('resize', updateHeroImage)
    }
  }, [])
  return <>
    <HeroScrollShowcase activeHeroImage={activeHeroImage} heroRef={heroRef} />
    <div className="container finder-container"><TripFinder /></div>
    <div className="travel-values container"><span><Compass size={17} />Competitive travel fares</span><span><Heart size={17} />Professional customer support</span><span><UsersRound size={17} />Worldwide travel solutions</span><span><Sparkles size={17} />Personalized travel assistance</span></div>

    <section id="discover" className="container section-space destinations-section"><SectionHeading eyebrow="POPULAR DESTINATIONS" title={<>Explore our <em>destinations.</em></>} description="Browse destinations in India and around the world for your next trip." to="/destinations" link="View all destinations" /><div className="destinations-grid">{destinations.slice(0, 4).map((destination, index) => <DestinationCard key={destination.id} destination={destination} index={index} />)}</div><p className="section-caption"><span>Need help choosing where to go?</span><Link to="/contact">Ask us about destinations<ArrowRight size={15} /></Link></p></section>

    <section className="packages-section section-space"><div className="container"><SectionHeading eyebrow="HOLIDAY PACKAGES" title={<>Find your next<br /><em>holiday package.</em></>} description="Explore sample trips and ask us to customize one for your dates and budget." to="/packages" link="View all packages" /><div className="filter-row" aria-label="Package categories">{['All trips', 'Domestic', 'International', 'Family', 'Honeymoon'].map(item => <button key={item} className={`filter-pill ${category === item ? 'active' : ''}`} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="packages-grid" aria-live="polite">{visiblePackages.map(item => <PackageCard key={item.id} item={item} />)}</div><p className="sample-caption">These are sample trips. Contact us to confirm availability, prices, and arrangements.</p></div></section>

    <section className="container section-space services-section"><SectionHeading eyebrow="OUR SERVICES" title={<>Travel services<br />made <em>simple.</em></>} description="Get help with flights, hotels, holiday packages, visas, insurance, transfers, and activities." to="/services" link="View all services" /><div className="services-grid">{services.map((service, index) => <ServiceCard key={service.id} service={service} index={index} />)}</div></section>

    <section className="philosophy-section"><div className="container philosophy-layout"><div className="philosophy-art"><img className="philosophy-main" src="/images/kerala.webp" alt="A tranquil palm-lined waterway, an invitation to slow down" loading="lazy" /><img className="philosophy-inset" src="/images/bali.webp" alt="Green terraced fields on a tropical hillside" loading="lazy" /><div className="travel-stamp"><Compass size={32} strokeWidth={1} /><span>PLAN.<br />TRAVEL.</span></div><span className="photo-caption">Travel planning for every kind of trip.</span></div><div className="philosophy-copy"><span className="eyebrow"><i />OUR MISSION</span><h2>Travel planning<br />made <em>easy.</em></h2><p>{business.mission}</p><div className="reason"><span>01</span><div><h3>Affordable travel options</h3><p>Compare fares and packages for your budget.</p></div></div><div className="reason"><span>02</span><div><h3>Helpful customer support</h3><p>Get help choosing and booking travel services.</p></div></div><div className="reason"><span>03</span><div><h3>Travel services worldwide</h3><p>Flights, hotels, holidays, visas, insurance, transfers, and more.</p></div></div><Link to="/about" className="text-link">About TravRays<ArrowUpRight size={18} /></Link></div></div></section>

    <section className="container section-space moments-section"><SectionHeading eyebrow="TRAVEL GALLERY" title={<>Explore our <em>travel gallery.</em></>} to="/gallery" link="View gallery" /><div className="moments-grid">{[['/images/thailand.webp', 'Limestone cliffs rising from a turquoise bay', 'Explore destinations'], ['/images/hotel.webp', 'A tropical resort pool beside palm trees', 'Find places to stay'], ['/images/friends.webp', 'Travellers sharing a moment outdoors', 'Plan a group trip']].map(([src, alt, text]) => <Link to="/gallery" key={src}><img src={src} alt={alt} loading="lazy" /><span>{text}<ArrowUpRight size={21} /></span></Link>)}</div></section>

    <section className="testimonials-section"><div className="container testimonial-layout"><div><span className="eyebrow"><i />TRAVEL STORIES</span><h2>Sample travel<br /><em>stories.</em></h2><p className="sample-label">Sample testimonial · for illustration</p><Link to="/testimonials" className="text-link">View sample stories<ArrowUpRight size={18} /></Link></div><div className="featured-quote"><Quote size={44} strokeWidth={1} /><blockquote>{testimonials[0].quote}</blockquote><div className="quote-person"><span>{testimonials[0].initials}</span><div><strong>{testimonials[0].name}</strong><small>{testimonials[0].trip} · Sample story</small></div></div></div></div></section>

    <section className="container section-space home-enquiry"><div className="home-enquiry-copy"><span className="eyebrow"><i />PLAN YOUR TRIP</span><h2>Plan your<br /><em>next trip.</em></h2><p>Tell us where you want to go, when you want to travel, and what you need. We’ll help you plan the details.</p><ul className="check-list"><li><Check size={17} />Share your destination and travel dates</li><li><Check size={17} />Tell us your budget and preferences</li><li><Check size={17} />Get help choosing the right options</li></ul><div className="enquiry-note"><Compass size={29} strokeWidth={1.1} /><p>Not sure where to go?<br /><strong>Ask us for travel ideas.</strong></p></div></div><div className="form-panel"><h3>Send a travel enquiry.</h3><EnquiryForm initialService="Holiday Packages and Customized Tours" /></div></section>
    <FinalCTA eyebrow="START PLANNING" title={<>Ready for your <em>next trip?</em></>} description="Contact TravRays for help with flights, hotels, holidays, and other travel services." buttonText="Contact us" />
  </>
}
