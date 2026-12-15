/** Pages that stay live and linked for readers but are kept out of Google's index.
 *
 * Added 15 Dec 2026 (docs/handoff/HANDOFF-SEO-RANKING-PLAN-2026-12-15.md, Step 4):
 * answers with no Google impressions in the previous three months, and two guides
 * that bring in no agency buyers. Google had left 78 of our pages "Discovered,
 * currently not indexed"; thin pages lower how it rates the whole site.
 *
 * The answer and guide page shells read this list, so a regenerated page keeps its
 * noindex. make-sitemap.mjs already leaves noindex pages out of the sitemap.
 * To index a page again: delete its line here, set its robots meta in site/ back to
 * "index, follow, max-snippet:-1, max-image-preview:large", add it back to
 * site/llms.txt, and regenerate the sitemap.
 */
export const NOINDEX_URLS = new Set([
  'https://qdnco.com/answers/agency-vs-channel-partner.html',
  'https://qdnco.com/answers/are-ad-creatives-charged-extra.html',
  'https://qdnco.com/answers/best-time-to-launch-a-real-estate-campaign.html',
  'https://qdnco.com/answers/can-you-work-with-my-existing-agency.html',
  'https://qdnco.com/answers/click-to-whatsapp-ads-real-estate.html',
  'https://qdnco.com/answers/cost-per-qualified-lead-luxury-apartments.html',
  'https://qdnco.com/answers/do-i-need-a-landing-page.html',
  'https://qdnco.com/answers/do-you-work-outside-real-estate.html',
  'https://qdnco.com/answers/do-youtube-ads-work-for-real-estate.html',
  'https://qdnco.com/answers/google-ads-real-estate-basics.html',
  'https://qdnco.com/answers/how-long-before-leads-start.html',
  'https://qdnco.com/answers/how-long-to-test-a-campaign.html',
  'https://qdnco.com/answers/how-many-creatives-should-a-launch-test.html',
  'https://qdnco.com/answers/how-to-brief-a-real-estate-marketing-agency.html',
  'https://qdnco.com/answers/how-to-generate-leads-for-luxury-apartments.html',
  'https://qdnco.com/answers/how-to-get-a-real-estate-project-recommended-by-chatgpt.html',
  'https://qdnco.com/answers/how-to-increase-site-visits-real-estate.html',
  'https://qdnco.com/answers/how-to-market-a-plotted-development.html',
  'https://qdnco.com/answers/how-to-market-commercial-property.html',
  'https://qdnco.com/answers/how-to-market-indian-real-estate-to-nris-in-dubai.html',
  'https://qdnco.com/answers/how-to-market-ready-to-move-inventory.html',
  'https://qdnco.com/answers/how-to-measure-real-estate-marketing-roi.html',
  'https://qdnco.com/answers/how-to-nurture-real-estate-leads-not-ready-to-buy.html',
  'https://qdnco.com/answers/how-to-plan-a-real-estate-launch-campaign.html',
  'https://qdnco.com/answers/how-to-reduce-junk-leads-real-estate.html',
  'https://qdnco.com/answers/how-to-track-real-estate-leads-with-utm-tags.html',
  'https://qdnco.com/answers/how-to-write-real-estate-ad-hooks.html',
  'https://qdnco.com/answers/instagram-reels-for-real-estate-developers.html',
  'https://qdnco.com/answers/meta-ads-real-estate-basics.html',
  'https://qdnco.com/answers/meta-instant-forms-vs-landing-page-real-estate.html',
  'https://qdnco.com/answers/mysore-tier-2-real-estate-marketing.html',
  'https://qdnco.com/answers/offline-conversions-for-real-estate.html',
  'https://qdnco.com/answers/performance-marketing-agency-vs-digital-marketing-agency.html',
  'https://qdnco.com/answers/performance-max-for-real-estate.html',
  'https://qdnco.com/answers/real-estate-marketing-bangalore-catchments.html',
  'https://qdnco.com/answers/rera-advertising-rules.html',
  'https://qdnco.com/answers/retargeting-for-real-estate-projects.html',
  'https://qdnco.com/answers/should-developers-use-ai-creatives.html',
  'https://qdnco.com/answers/should-real-estate-ads-show-the-price.html',
  'https://qdnco.com/answers/what-does-qd-and-co-charge.html',
  'https://qdnco.com/answers/what-happens-if-leads-dont-convert.html',
  'https://qdnco.com/answers/what-is-generative-engine-optimisation.html',
  'https://qdnco.com/answers/what-is-in-the-weekly-report.html',
  'https://qdnco.com/answers/what-is-the-retainer-package.html',
  'https://qdnco.com/answers/what-questions-should-a-real-estate-lead-form-ask.html',
  'https://qdnco.com/answers/what-should-a-real-estate-presales-call-cover.html',
  'https://qdnco.com/answers/which-google-ads-keywords-waste-money-real-estate.html',
  'https://qdnco.com/answers/who-is-v-sai-kavshik.html',
  'https://qdnco.com/answers/who-owns-a-lead-channel-partner-or-digital.html',
  'https://qdnco.com/answers/why-550-per-qualified-lead.html',
  'https://qdnco.com/answers/why-did-my-cost-per-lead-increase.html',
  'https://qdnco.com/guides/ayodhya-real-estate-market.html',
  'https://qdnco.com/guides/senior-living-in-india.html',
])

const INDEX = 'index, follow, max-snippet:-1, max-image-preview:large'

/** @param {string} url canonical URL @returns {string} robots meta content */
export const robotsFor = (url) => (NOINDEX_URLS.has(url) ? 'noindex, follow' : INDEX)
