import { business, destinations } from './site.js'

export const siteOrigin = 'https://www.skandaholidays.net'

export const seoPages = [
  {
    path: '/',
    title: 'Skandha Holidays | Kerala & Karnataka Travel from Payyanur',
    description: 'Plan private Kerala and Karnataka journeys with Skandha Holidays in Payyanur. Explore destinations, corporate travel and vehicles, then enquire on WhatsApp.',
    image: '/images/skandha-hero.webp',
  },
  {
    path: '/destinations/',
    title: 'Kerala & Karnataka Destinations | Skandha Holidays',
    description: 'Explore 12 destinations in Kerala and Karnataka, from Munnar and Alleppey to Coorg and Hampi. Ask Skandha Holidays about a journey that suits you.',
    image: '/images/destinations/munnar.webp',
  },
  ...destinations.map(destination => ({
    path: `/destinations/${destination.id}/`,
    title: `${destination.name}, ${destination.state} Travel Guide | Skandha Holidays`,
    description: `${destination.description} Explore ${destination.name} highlights and enquire with Skandha Holidays about a private journey.`,
    image: destination.image,
    destination,
  })),
]

export function normalizePath(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return path === '/' ? path : `${path}/`
}

export function getSeoPage(pathname) {
  return seoPages.find(page => page.path === normalizePath(pathname)) || seoPages[0]
}

export function pageUrl(page) {
  return `${siteOrigin}${page.path}`
}

export function pageStructuredData(page) {
  const url = pageUrl(page)
  const graph = [
    {
      '@type': 'TravelAgency',
      '@id': `${siteOrigin}/#business`,
      name: business.name,
      url: `${siteOrigin}/`,
      logo: `${siteOrigin}/images/skandha-holidays-logo-transparent.png`,
      description: 'Travel planning, corporate travel and private transportation based in Payyanur, Kerala.',
      telephone: business.whatsappNumbers.india.replace(/\s/g, ''),
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Surabhi Nagar',
        addressLocality: 'Payyanur',
        addressRegion: 'Kerala',
        addressCountry: 'IN',
      },
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Kerala' },
        { '@type': 'AdministrativeArea', name: 'Karnataka' },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteOrigin}/#website`,
      name: business.name,
      url: `${siteOrigin}/`,
      publisher: { '@id': `${siteOrigin}/#business` },
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${siteOrigin}/#website` },
      primaryImageOfPage: { '@type': 'ImageObject', url: `${siteOrigin}${page.image}` },
      ...(page.destination ? { about: { '@id': `${url}#place` } } : {}),
    },
  ]

  if (page.path !== '/') {
    const items = [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations/' },
    ]
    if (page.destination) items.push({ name: page.destination.name, path: page.path })
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumbs`,
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: `${siteOrigin}${item.path}`,
      })),
    })
  }

  if (page.destination) {
    graph.push({
      '@type': 'TouristDestination',
      '@id': `${url}#place`,
      name: page.destination.name,
      description: page.destination.overview,
      image: `${siteOrigin}${page.destination.image}`,
      containedInPlace: { '@type': 'AdministrativeArea', name: page.destination.state },
    })
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}

export function safeJsonLd(page) {
  return JSON.stringify(pageStructuredData(page)).replace(/</g, '\\u003c')
}
