import { useEffect, useId, useRef, useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { business } from '../data/site.js';
import { buildEnquiryMessage, buildWhatsAppUrl, enquiryOptions, getFields, validateEnquiry } from '../lib/enquiry.js';

function todayString() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

const legacyServiceLabels = {
  'Tour packages': 'Holiday Packages and Customized Tours',
  Flights: 'International and Domestic Flight Bookings',
  'Hotels & resorts': 'Hotel Reservations Worldwide',
  'Custom trips': 'Holiday Packages and Customized Tours',
  'Visa assistance': 'Visa Assistance and Documentation',
  Transportation: 'Airport Transfers',
};

function resolveServiceLabel(service) {
  if (enquiryOptions.includes(service)) return service;
  return legacyServiceLabels[service] ?? enquiryOptions[2];
}

export default function EnquiryForm({ initialService = 'Holiday Packages and Customized Tours', initialDestination = '', initialPackage = '' }) {
  const [service, setService] = useState(resolveServiceLabel(initialService));
  const [values, setValues] = useState({ destination: initialDestination, packageName: initialPackage });
  const [errors, setErrors] = useState({});
  const [readyUrl, setReadyUrl] = useState('');
  const formRef = useRef(null);
  const id = useId();
  const placeholderContact = !business.whatsapp || /^0+$/.test(business.whatsapp.replace(/\D/g, ''));

  useEffect(() => {
    setService(resolveServiceLabel(initialService));
    setValues((previous) => ({ name: previous.name ?? '', email: previous.email ?? '', destination: initialDestination, packageName: initialPackage }));
    setErrors({});
    setReadyUrl('');
  }, [initialService, initialDestination, initialPackage]);

  function updateValue(event) {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
    setReadyUrl('');
  }

  function changeService(event) {
    setService(event.target.value);
    setErrors({});
    setReadyUrl('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateEnquiry(service, values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setReadyUrl('');
      const firstField = formRef.current?.elements.namedItem(Object.keys(nextErrors)[0]);
      firstField?.focus();
      return;
    }
    const url = buildWhatsAppUrl(business.whatsapp || '000000000000', buildEnquiryMessage(service, values));
    setReadyUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function renderField(field) {
    const inputId = `${id}-${field.name}`;
    const shared = {
      id: inputId,
      name: field.name,
      value: values[field.name] ?? '',
      onChange: updateValue,
      required: !field.optional,
      'aria-invalid': Boolean(errors[field.name]),
      'aria-describedby': errors[field.name] ? `${inputId}-error` : undefined,
      autoComplete: field.autoComplete ?? 'off',
    };
    return (
      <div className={`form-field${field.wide ? ' full-width' : ''}`} key={field.name}>
        <label htmlFor={inputId}>{field.label}{field.optional && <span className="field-optional"> (optional)</span>}</label>
        {field.type === 'select' ? (
          <select {...shared}>
            <option value="">Select an option</option>
            {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        ) : field.type === 'textarea' ? (
          <textarea {...shared} placeholder={field.placeholder} rows={3} maxLength={1500} />
        ) : (
          <input {...shared} type={field.type ?? 'text'} placeholder={field.placeholder}
            min={field.type === 'number' ? 1 : field.type === 'date' ? todayString() : undefined}
            step={field.type === 'number' ? 1 : undefined}
            maxLength={field.type === 'number' || field.type === 'date' || field.type === 'time' ? undefined : 250}
          />
        )}
        {errors[field.name] && <span className="form-error" id={`${inputId}-error`}>{errors[field.name]}</span>}
      </div>
    );
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} ref={formRef} noValidate>
      <div className="form-grid">
        <div className="form-field full-width">
          <label htmlFor={`${id}-service`}>What can we help you with?</label>
          <select id={`${id}-service`} name="service" value={service} onChange={changeService}>
            {enquiryOptions.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </div>
        {renderField({ name: 'name', label: 'Your name', placeholder: 'Full name', autoComplete: 'name' })}
        {renderField({ name: 'email', label: 'Email address', type: 'email', placeholder: 'you@example.com', autoComplete: 'email', optional: true })}
        {getFields(service).map(renderField)}
        {renderField({ name: 'notes', label: 'Anything else on your mind?', type: 'textarea', placeholder: 'Special requests, a flexible date range, or a little more about your trip…', optional: true, wide: true })}
      </div>
      <div className="form-actions">
        <p className="form-note">Your details will open in WhatsApp. Send the message there to start your enquiry. This is not a confirmed booking.</p>
        {placeholderContact && <p className="form-demo-note" role="note">Demo contact: the business WhatsApp number is awaiting setup. This preview opens the configured placeholder number.</p>}
        <button type="submit" className="button button-primary"><MessageCircle size={18} aria-hidden="true" /> Continue on WhatsApp <ArrowUpRight size={18} aria-hidden="true" /></button>
        {Object.values(errors).some(Boolean) && <p className="form-error" role="alert">Please check the highlighted fields before continuing.</p>}
        {readyUrl && <p className="form-status" role="status">Your enquiry is ready. <a href={readyUrl} target="_blank" rel="noopener noreferrer">Open it in WhatsApp</a> if a new tab did not appear.</p>}
      </div>
    </form>
  );
}
