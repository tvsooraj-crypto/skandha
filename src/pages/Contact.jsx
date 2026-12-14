import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { createElement } from 'react';
import { useSearchParams } from 'react-router-dom';
import EnquiryForm from '../components/EnquiryForm.jsx';
import { PageHeading } from '../components/UI.jsx';
import { business } from '../data/site.js';
import { buildWhatsAppUrl } from '../lib/enquiry.js';

const faqs = [
  { question: 'Does sending an enquiry confirm my booking?', answer: 'Sending a message starts the conversation. Your trip is only confirmed after you have reviewed and agreed to the arrangements, terms and next steps with the team.' },
  { question: 'Can I make the trip my own?', answer: 'Yes. Share your preferred dates, destinations, pace and interests. The sample trips are starting points, and you can discuss changes to create a journey that suits you.' },
  { question: 'When will I know the price and final details?', answer: 'Prices, availability, inclusions and travel conditions are shared during your enquiry. Review the final quote and itinerary with the team before confirming any arrangements.' },
];

function safeSocialLinks(links = []) {
  return links.filter((link) => {
    try {
      const url = new URL(link.url);
      return ['https:', 'http:'].includes(url.protocol) && Boolean(link.label);
    } catch {
      return false;
    }
  });
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const socials = safeSocialLinks(business.social);
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(business.address)}&output=embed`;
  const contacts = business.phones.map((phone) => ({
    label: `Call ${phone.label}`,
    value: phone.value,
    href: `tel:${phone.value.replace(/[^+\d]/g, '')}`,
    Icon: Phone,
  }));
  if (business.email) contacts.push({ label: 'Drop us a line', value: business.email, href: `mailto:${business.email}`, Icon: Mail });
  if (business.hours) contacts.push({ label: 'A good time to reach us', value: business.hours, Icon: Clock3 });

  return (
    <>
      <PageHeading eyebrow="TRAVRAYS TOURS & TRAVELS" title={<>Let's plan<br /><em>your next journey.</em></>} description="Flights, hotel reservations, holiday packages, visa assistance, travel insurance, transfers, sightseeing, and more." />
      <section className="container section-space contact-layout" aria-label="Contact and travel enquiry">
        <aside className="contact-aside">
          <span className="eyebrow">INDIA &amp; UAE</span>
          <h2>Your journey.<br />Our commitment.</h2>
          <p>Call our India or UAE team for reliable, affordable, and hassle-free travel support.</p>
          <div className="contact-details">
            {contacts.map(({ label, value, href, Icon: ContactIcon }) => (
              <div className="contact-detail" key={label}>
                <span className="contact-icon">{createElement(ContactIcon, { size: 20, 'aria-hidden': true })}</span>
                <div><span className="contact-label">{label}</span>{href ? <a href={href}>{value}</a> : <p>{value}</p>}</div>
              </div>
            ))}
          </div>
          <a className="button button-outline" href={buildWhatsAppUrl(business.whatsapp, 'Hello, I would like some help planning my next trip.')} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp <ArrowUpRight size={18} aria-hidden="true" /></a>
          {socials.length > 0 && <div className="contact-socials" aria-label="Follow our travels">{socials.map(({ label, url }) => <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={14} aria-hidden="true" /></a>)}</div>}
        </aside>
        <div className="contact-form-panel">
          <span className="eyebrow">YOUR JOURNEY, YOUR WAY</span>
          <h2>What are you dreaming of?</h2>
          <p>Share a few details. We'll take the conversation to WhatsApp.</p>
          <EnquiryForm initialService={searchParams.get('service') || 'Holiday Packages and Customized Tours'} initialDestination={searchParams.get('destination') || ''} initialPackage={searchParams.get('package') || ''} />
        </div>
      </section>
      <section className="container section-space contact-map-section" aria-labelledby="registered-address-heading">
        <div className="contact-map-copy">
          <span className="eyebrow"><i />REGISTERED BUSINESS ADDRESS</span>
          <h2 id="registered-address-heading">Find TravRays.</h2>
          <p>{business.address}</p>
          <a className="button button-outline" href={business.mapUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
        <iframe className="contact-map" title="Map showing the TravRays registered business address" src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
      <section className="container section-space contact-faq" aria-labelledby="faq-heading">
        <div><span className="eyebrow">A FEW GOOD QUESTIONS</span><h2 id="faq-heading">Before we set off.</h2></div>
        <div className="faq-list">
          {faqs.map(({ question, answer }) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}
        </div>
      </section>
    </>
  );
}
