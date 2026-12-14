export const serviceOptions = [
  'Tour packages',
  'Flights',
  'Hotels & resorts',
  'Custom trips',
  'Visa assistance',
  'Transportation',
];

export const enquiryOptions = [
  'International and Domestic Flight Bookings',
  'Hotel Reservations Worldwide',
  'Holiday Packages and Customized Tours',
  'Visa Assistance and Documentation',
  'Travel Insurance',
  'Airport Transfers',
  'Sightseeing and Activities Tickets',
  'Corporate and Group Travel Services',
  'B2B Travel Solutions',
];

const serviceFormAliases = {
  'International and Domestic Flight Bookings': 'Flights',
  'Hotel Reservations Worldwide': 'Hotels & resorts',
  'Holiday Packages and Customized Tours': 'Tour packages',
  'Visa Assistance and Documentation': 'Visa assistance',
  'Travel Insurance': 'Custom trips',
  'Airport Transfers': 'Transportation',
  'Sightseeing and Activities Tickets': 'Custom trips',
};

const dateField = { name: 'travelDate', label: 'Travel date', type: 'date' };
const destinationField = { name: 'destination', label: 'Destination', placeholder: 'Where would you love to go?' };
const travellerField = { name: 'travellers', label: 'Travellers', type: 'number', placeholder: 'Number of people' };

const fieldsByService = {
  'Tour packages': [
    { name: 'packageName', label: 'Package name', placeholder: 'Choose a package or ask us for ideas' },
    destinationField,
    { ...dateField, label: 'Preferred date' },
    { name: 'duration', label: 'Duration (days)', type: 'number', placeholder: 'How many days?' },
    travellerField,
  ],
  Flights: [
    { name: 'origin', label: 'Origin', placeholder: 'Departure city or airport' },
    { ...destinationField, placeholder: 'Arrival city or airport' },
    dateField,
    { name: 'tripType', label: 'Trip type', type: 'select', options: ['One way', 'Return', 'Multi-city'] },
    { name: 'passengers', label: 'Passengers', type: 'number', placeholder: 'Number of passengers' },
    { name: 'flightType', label: 'Flight type', type: 'select', options: ['Domestic', 'International'] },
  ],
  'Hotels & resorts': [
    { ...destinationField, label: 'Destination / property', placeholder: 'City, hotel or resort', wide: true },
    { name: 'checkIn', label: 'Check-in date', type: 'date' },
    { name: 'checkOut', label: 'Check-out date', type: 'date' },
    { name: 'rooms', label: 'Rooms', type: 'number', placeholder: 'Number of rooms' },
    { name: 'guests', label: 'Guests', type: 'number', placeholder: 'Number of guests' },
  ],
  'Custom trips': [
    destinationField,
    { ...dateField, label: 'Preferred date' },
    travellerField,
    { name: 'interests', label: 'Your interests', type: 'textarea', placeholder: 'Slow mornings, local food, nature, sightseeing…', wide: true },
  ],
  'Visa assistance': [
    { name: 'country', label: 'Destination country', placeholder: 'Country you plan to visit' },
    { name: 'visaType', label: 'Visa type', placeholder: 'Tourist, business, transit…' },
    dateField,
  ],
  Transportation: [
    { name: 'pickup', label: 'Pickup location', placeholder: 'Airport, hotel or address' },
    { name: 'dropoff', label: 'Drop-off location', placeholder: 'Where are you headed?' },
    dateField,
    { name: 'time', label: 'Pickup time', type: 'time' },
    { name: 'vehicle', label: 'Vehicle preference', type: 'select', options: ['Car', 'SUV', 'Van', 'Bus', 'Help me choose'], wide: true },
  ],
};

const additionalFieldsByService = {
  'Travel Insurance': [
    { name: 'destination', label: 'Destination', placeholder: 'Where are you travelling?' },
    { name: 'travelDate', label: 'Departure date', type: 'date' },
    { name: 'returnDate', label: 'Return date', type: 'date' },
    travellerField,
  ],
  'Corporate and Group Travel Services': [
    { name: 'organization', label: 'Company or group name', placeholder: 'Company, school or group' },
    destinationField,
    { ...dateField, label: 'Preferred travel date' },
    travellerField,
  ],
  'B2B Travel Solutions': [
    { name: 'organization', label: 'Business or agency name', placeholder: 'Your company name' },
    { name: 'contactRole', label: 'Your role', placeholder: 'Your role or team' },
    { name: 'serviceInterest', label: 'Services of interest', type: 'textarea', placeholder: 'Tell us which travel services you would like to discuss.', wide: true },
  ],
};

const clean = (value) => String(value ?? '').trim();

export function getFields(service) {
  return additionalFieldsByService[service] ?? fieldsByService[serviceFormAliases[service] ?? service] ?? [];
}

function localDateString(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function isCalendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function validateEnquiry(service, values = {}) {
  const errors = {};
  if (!serviceOptions.includes(service) && !enquiryOptions.includes(service)) errors.service = 'Choose one of our travel services.';
  if (!clean(values.name)) errors.name = 'Please enter your name.';
  const email = clean(values.email);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const today = localDateString(new Date());
  for (const field of getFields(service)) {
    const value = clean(values[field.name]);
    if (!value) {
      errors[field.name] = `Please enter ${field.label.toLowerCase()}.`;
    } else if (field.type === 'number' && (!/^\d+$/.test(value) || !Number.isSafeInteger(Number(value)) || Number(value) < 1)) {
      errors[field.name] = 'Please enter a whole number of 1 or more.';
    } else if (field.type === 'date' && (!isCalendarDate(value) || value < today)) {
      errors[field.name] = 'Please choose today or a future date.';
    } else if (field.type === 'time' && !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) {
      errors[field.name] = 'Please choose a valid pickup time.';
    } else if (field.options && !field.options.includes(value)) {
      errors[field.name] = 'Please choose an option from the list.';
    }
  }

  const serviceForm = serviceFormAliases[service] ?? service;
  if (serviceForm === 'Hotels & resorts' && !errors.checkIn && !errors.checkOut && clean(values.checkOut) <= clean(values.checkIn)) {
    errors.checkOut = 'Check-out must be after your check-in date.';
  }
  return errors;
}

export function buildEnquiryMessage(service, values = {}) {
  const lines = [
    `Hello, I would like to enquire about ${service.toLowerCase()}.`,
    '',
    `Name: ${clean(values.name)}`,
  ];
  if (clean(values.email)) lines.push(`Email: ${clean(values.email)}`);
  lines.push('');
  for (const field of getFields(service)) {
    if (clean(values[field.name])) lines.push(`${field.label}: ${clean(values[field.name])}`);
  }
  if (clean(values.notes)) lines.push('', `Additional details: ${clean(values.notes)}`);
  lines.push('', 'Please share options and availability. I understand this is an enquiry, not a confirmed booking.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(number, message) {
  const digits = String(number ?? '').replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
