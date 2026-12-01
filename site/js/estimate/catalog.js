// @ts-check
/**
 * Estimate catalog: the one place to change roles, services, rates and
 * add-ons. Every estimate card on the site (About, guides, blog embeds, the
 * calculator pages) reads from here, so a change lands everywhere at once.
 *
 * Pricing (ported from the QDnCo New contact-page calculator):
 * - Only `priced` services for `client` roles show a price; everything else
 *   shows "Let's connect".
 * - `rates[rateKey][n - 1]` is the monthly fee per campaign for n campaigns
 *   (the last entry applies to 5+).
 * - Dubai fees are per project in AED: INR rate × dubai.aedBase / dubai.inrBase,
 *   unless dubai.rates sets the AED figures for that rate key.
 */
(function (root) {
  'use strict';

  /** @type {import('./types').EstimateCatalog} */
  const catalog = {
    version: '2026-12-01-1',
    endpoint: 'https://script.google.com/macros/s/AKfycbzfTd1BieV-6g4OFB99RTufHTYxhFdS9J0w3qHik2IxxPDlJ2ss8Xkugcs10VINJBKb/exec',
    toolPath: '/tools/marketing-cost-calculator.html',
    /** Where the "Get my free estimate" starter sends visitors, per market. */
    pricingPath: { india: '/#pricing', dubai: '/dubai/#pricing' },
    contactEmail: 'qdnco01@gmail.com',
    whatsapp: '918861179992',
    budgetLabel: 'Discuss on call',
    maxCount: 5,
    /* Owner, 1 Dec 2026: we work with clients spending ₹5L+ a month on ads (about AED 19,000), any role or market. */
    minAdSpendInr: 500000,
    minAdSpendAed: 19000,
    /* Owner, 1 Dec 2026: channel partners stay on the earlier terms. */
    cpMinAdSpendInr: 100000,
    markets: {
      india: { label: 'India' },
      dubai: { label: 'Dubai' },
    },
    roles: [
      { id: 'developer', label: 'Developer', group: 'client', rateKey: 'developer' },
      { id: 'mandate', label: 'Mandate firm', group: 'client', rateKey: 'developer' },
      { id: 'channel-partner', label: 'Channel partner', dubaiLabel: 'Realtor / Channel partner', group: 'client', rateKey: 'channelPartner' },
      { id: 'collaborator', label: 'Collaborator / agency partner', group: 'other' },
      { id: 'provider', label: 'Service provider / specialist', group: 'other' },
      { id: 'press', label: 'Media / press', group: 'other' },
      { id: 'other', label: 'Other', group: 'other' },
    ],
    /* Fees are monthly, per project, excluding GST; the website build is one-time (owner, 1 Dec 2026).
       Dubai: the same prices converted at about ₹26 per AED and rounded (owner, 1 Dec 2026). */
    services: [
      { id: 'ads', label: 'Facebook, Instagram & Google ads', priced: true, rate: 250000, aedRate: 9500, roleRates: ['channelPartner'],
        includes: [
          'Market research before any money is spent on ads',
          'The ads themselves (videos and images), as many as the campaign needs',
          'Campaigns set up in your own ad account, switched on only when you say yes',
          'A weekly report on the leads your sales team found useful',
        ] },
      { id: 'seo', label: 'Organic marketing (Google search, Maps & AI search)', priced: true, rate: 100000, aedRate: 3800,
        includes: ['Showing up on Google search and Google Maps', 'Showing up in AI answers (ChatGPT, Gemini and others)', 'Business listings and a monthly report'] },
      { id: 'social', label: 'Social media', priced: true, rate: 100000, aedRate: 3800,
        includes: ['Posts and videos for Instagram, Facebook, LinkedIn and YouTube', 'A content calendar and a monthly report'] },
      { id: 'website', label: 'Brand website + basic SEO (one-time)', priced: true, rate: 100000, aedRate: 3800, oneTime: true,
        includes: ['A website for the developer or the project', 'Set up to be found on Google', 'Enquiry forms sent straight to your sales team'] },
      { id: 'crm', label: 'CRM Setup & Automation' },
      { id: 'whatsapp', label: 'AI Lead Follow-Up & WhatsApp Automation' },
      { id: 'others', label: 'Others' },
    ],
    /* Role rate tables are kept for services without their own rate. */
    rates: {
      developer: [250000, 250000, 250000, 250000, 250000],
      // Channel partners keep the earlier flat ₹45,000 per campaign (owner, 16 Oct 2026; kept 1 Dec 2026).
      channelPartner: [45000, 45000, 45000, 45000, 45000],
    },
    /* Dubai realtors / channel partners keep the earlier AED tiers. */
    dubai: { aedBase: 4650, inrBase: 54000, rates: { channelPartner: [4650, 4185, 3927, 3927, 3720] } },
    /** Shown beside the price when a service has no list of its own. */
    includes: [
      'Ad creatives as the campaign needs, with no separate creative invoice',
      'Campaign setup, A/B testing and live deployment on Meta and Google',
      'Lead funnel, CRM routing and lead automation',
      'Weekly report: spend, cost per qualified lead and lead quality',
    ],
    addons: [
      { id: 'shoot', label: 'Photo & video shoot', short: 'Shoot' },
      { id: 'drone', label: 'Drone', short: 'Drone' },
      { id: 'ugc', label: 'UGC creators', short: 'UGC' },
      { id: 'motion', label: 'Motion graphics', short: 'Motion' },
    ],
  };

  root.QDEstimateCatalog = Object.freeze(catalog);
})(globalThis);
