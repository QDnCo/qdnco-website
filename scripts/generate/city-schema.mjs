/* Search-engine schema for a city page. FAQ text is the same text the reader sees. */
import organization from '../../content/cities/organization.json' with { type: 'json' }

const SITE = 'https://qdnco.com'
const PUBLISHED = '2027-01-01'

/** @param {string} html @returns {string} */
const plain = (html) => html.replace(/<[^>]+>/g, '')

/** @param {object} page @param {string} url @returns {object} */
function service(page, url) {
  return { '@type': 'Service', '@id': `${url}#service`, name: `Real estate marketing agency in ${page.city}`, description: page.desc, serviceType: 'Real estate marketing (Meta and Google ads) for developers', url, provider: { '@id': `${SITE}/#organization` }, areaServed: page.places.map((place) => ({ '@type': 'City', name: place })), audience: { '@type': 'BusinessAudience', audienceType: 'Real estate developers' }, offers: [{ '@type': 'Offer', name: 'Facebook, Instagram and Google ads for developers and mandate firms', priceCurrency: 'INR', priceSpecification: { '@type': 'UnitPriceSpecification', minPrice: '75000', maxPrice: '125000', priceCurrency: 'INR', unitText: 'per month by number of campaigns, excluding tax', valueAddedTaxIncluded: false }, url: `${SITE}/pricing/` }] }
}

/** @param {object} page @param {string} updated YYYY-MM-DD @returns {object} */
export function citySchema(page, updated) {
  const url = `${SITE}/services/real-estate-marketing-agency-${page.slug}/`
  const graph = [
    organization,
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: page.title, description: page.desc, inLanguage: 'en-IN', datePublished: PUBLISHED, dateModified: updated, isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${url}#service` }, publisher: { '@id': `${SITE}/#organization` } },
    service(page, url),
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}/services/` },
      { '@type': 'ListItem', position: 3, name: `Real estate marketing in ${page.city}` },
    ] },
    { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: page.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) },
  ]
  return { '@context': 'https://schema.org', '@graph': graph }
}
