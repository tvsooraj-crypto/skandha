import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildEnquiryMessage,
  buildWhatsAppUrl,
  getFields,
  serviceOptions,
  validateEnquiry,
} from '../src/lib/enquiry.js';

const validTour = {
  name: '  Amina  ',
  packageName: 'Coast & Culture',
  destination: 'Kerala',
  travelDate: '2099-06-12',
  duration: '5',
  travellers: '2',
};

test('WhatsApp links preserve punctuation, Unicode, and line breaks in the message', () => {
  const message = 'Hello! Kerala & Bali?\nName: Zoë + family';
  const url = buildWhatsAppUrl('+91 (98765) 43210', message);
  assert.equal(new URL(url).pathname, '/919876543210');
  assert.equal(new URL(url).searchParams.get('text'), message);
  assert.ok(url.includes('%26'));
  assert.ok(url.includes('%0A'));
});

test('tour messages include every travel preference and trim surrounding whitespace', () => {
  const message = buildEnquiryMessage('Tour packages', {
    ...validTour,
    email: '  amina@example.com ',
    notes: ' Vegetarian meals please. ',
    pickup: 'Stale transportation field',
  });
  assert.match(message, /Name: Amina\n/);
  assert.match(message, /Package name: Coast & Culture/);
  assert.match(message, /Destination: Kerala/);
  assert.match(message, /Preferred date: 2099-06-12/);
  assert.match(message, /Duration \(days\): 5/);
  assert.match(message, /Travellers: 2/);
  assert.match(message, /Email: amina@example.com/);
  assert.match(message, /Additional details: Vegetarian meals please\./);
  assert.match(message, /not a confirmed booking/);
  assert.doesNotMatch(message, /Stale transportation field/);
});

test('a complete tour enquiry validates and whitespace-only names fail', () => {
  assert.deepEqual(validateEnquiry('Tour packages', validTour), {});
  assert.match(validateEnquiry('Tour packages', { ...validTour, name: '   ' }).name, /name/i);
});

test('all six services reject missing required travel details', () => {
  assert.equal(serviceOptions.length, 6);
  for (const service of serviceOptions) {
    const errors = validateEnquiry(service, { name: 'Amina' });
    for (const field of getFields(service)) {
      assert.ok(errors[field.name], `${service} requires ${field.name}`);
    }
  }
});

test('dates must exist on the calendar and cannot be in the past', () => {
  for (const travelDate of ['2020-01-01', '2099-02-30', 'not-a-date']) {
    assert.ok(validateEnquiry('Tour packages', { ...validTour, travelDate }).travelDate);
  }
});

test('traveller counts and trip duration must be positive whole numbers', () => {
  for (const value of ['0', '-1', '2.5', 'many', 'Infinity']) {
    const errors = validateEnquiry('Tour packages', { ...validTour, travellers: value, duration: value });
    assert.ok(errors.travellers);
    assert.ok(errors.duration);
  }
});

test('hotel check-out must be later than check-in', () => {
  const hotel = { name: 'Amina', destination: 'Munnar', checkIn: '2099-06-12', checkOut: '2099-06-12', rooms: '1', guests: '2' };
  assert.ok(validateEnquiry('Hotels & resorts', hotel).checkOut);
  assert.deepEqual(validateEnquiry('Hotels & resorts', { ...hotel, checkOut: '2099-06-14' }), {});
});

test('optional email is validated only when supplied', () => {
  assert.deepEqual(validateEnquiry('Tour packages', { ...validTour, email: '  ' }), {});
  assert.ok(validateEnquiry('Tour packages', { ...validTour, email: 'not-an-email' }).email);
});

test('invalid service and unsupported select values are rejected', () => {
  assert.ok(validateEnquiry('Unsupported service', validTour).service);
  const errors = validateEnquiry('Flights', {
    name: 'Amina', origin: 'Kochi', destination: 'Bali', travelDate: '2099-06-12',
    passengers: '2', tripType: 'Invalid value', flightType: 'International',
  });
  assert.ok(errors.tripType);
  assert.equal(errors.flightType, undefined);
});

test('flight messages contain flight-specific details without irrelevant package fields', () => {
  const message = buildEnquiryMessage('Flights', {
    name: 'Amina', origin: 'Kochi', destination: 'Bali', travelDate: '2099-06-12',
    tripType: 'Return', passengers: '2', flightType: 'International', packageName: 'Hidden package',
  });
  for (const detail of ['Origin: Kochi', 'Destination: Bali', 'Trip type: Return', 'Passengers: 2', 'Flight type: International']) {
    assert.ok(message.includes(detail));
  }
  assert.doesNotMatch(message, /Hidden package/);
});
