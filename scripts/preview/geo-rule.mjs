/* Decides whether a request for qdnco.com should open the US page. This is the reference
   for the Apache and Cloudflare rules in docs/us-release/GO-LIVE.md, which lists where they differ. Change all three together. */

const CRAWLER = /bot|crawl|spider|slurp|preview|lighthouse|Google-|-Google|GoogleOther|facebookexternalhit|meta-external|WhatsApp\/|ChatGPT-User|Claude-User|Perplexity-User/i

/**
 * @param {{method:string, path:string, country:string, headers:Record<string, string|undefined>, ownOrigin:string}} request
 *   `path` without the query string; `country` as a two-letter code, or '' when unknown; header names in lower case
 * @returns {boolean}
 */
export function opensUsPage({ method, path, country, headers, ownOrigin }) {
  if (path !== '/' || country !== 'US' || !['GET', 'HEAD'].includes(method)) return false
  if (!headers['accept-language'] || CRAWLER.test(headers['user-agent'] ?? '')) return false
  if (/(^|;\s*)qd_region=in(;|$)/.test(headers.cookie ?? '')) return false
  const referrer = headers.referer ?? ''
  return referrer !== ownOrigin && !referrer.startsWith(`${ownOrigin}/`)
}
