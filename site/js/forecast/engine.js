// @ts-check
/**
 * Ad-spend forecast engine for the pricing section. Owner's method, 2 Dec 2026. One method, two markets.
 *
 *   1. Tax comes off the ad spend entered first: India 18% GST; Dubai 5% UAE VAT. The rest reaches Meta and Google.
 *   2. Cost per lead falls month by month as campaigns learn (Meta and Google priced separately).
 *   3. Qualification rises month by month.
 *   4. A share of qualified leads reaches a site visit / meeting, and a share of those book.
 *   5. Bookings lag site visits by a month: a month's bookings come from the previous month's site visits,
 *      rounded to whole bookings. Month 1 has no booking target; site visits in Month 4 that book later are not counted.
 *      (Owner, 2 Dec 2026: this replaces the earlier 20% cut.)
 *   6. Revenue pipeline = that figure × the average price per unit. ROAS = revenue ÷ the ad spend entered.
 *      The retainer is never included.
 *   Month 1 is a part month: about two weeks go to setup (market research report, governance, creatives and approvals,
 *   access to assets, the marketing-to-sales pipeline), so about 16 of 31 days carry spend. Month 1 targets leads and site visits.
 *
 * India worked example (owner): ₹5,00,000 a month → ₹4,10,000 after GST → Month 4: ₹550 CPL ≈ 745 leads →
 * 60% ≈ 447 qualified → 10% ≈ 44 site visits (these book in Month 5, outside the 4 months). Site visits in Months 1–3
 * (≈ 9, 25, 33) give bookings in Months 2–4 of 1, 2, 3: 6 bookings in 4 months, none in Month 1.
 *
 * Dubai rates follow QDnCo's Dubai proposal (ref QDN/DXB-SELLER/P-03, 1 Dec 2026): Meta AED 400 → 375 and Google
 * AED 650 → 600 per enquiry; qualification 30% → 40%; about 40% of qualified leads reach a meeting or site visit;
 * about one in three of those signs. Month 4 holds Month 3's rates.
 * These are planning projections, not guarantees. Change rates here only.
 */
(function (root) {
  'use strict';
  const MARKETS = Object.freeze({
    india: {
      currency: 'INR', tax: 0.18, taxName: 'GST', visitRate: 0.10, bookRate: 0.10,
      months: [
        { label: 'Month 1', note: '2 weeks setup, then about 2 weeks of ads. Target: leads and site visits, no bookings', live: 16 / 31, cplMeta: 800, cplGoogle: 1200, qual: 0.40 },
        { label: 'Month 2', note: '', live: 1, cplMeta: 667, cplGoogle: 1000, qual: 0.48 },
        { label: 'Month 3', note: '', live: 1, cplMeta: 567, cplGoogle: 850, qual: 0.55 },
        { label: 'Month 4', note: '', live: 1, cplMeta: 458, cplGoogle: 687, qual: 0.60 },
      ],
    },
    dubai: {
      currency: 'AED', tax: 0.05, taxName: 'VAT', visitRate: 0.40, bookRate: 1 / 3,
      months: [
        { label: 'Month 1', note: '2 weeks setup, then about 2 weeks of ads. Target: leads and meetings, no deals', live: 16 / 31, cplMeta: 400, cplGoogle: 650, qual: 0.30 },
        { label: 'Month 2', note: '', live: 1, cplMeta: 375, cplGoogle: 600, qual: 0.35 },
        { label: 'Month 3', note: '', live: 1, cplMeta: 375, cplGoogle: 600, qual: 0.40 },
        { label: 'Month 4', note: '', live: 1, cplMeta: 375, cplGoogle: 600, qual: 0.40 },
      ],
    },
  });
  const MODEL = Object.freeze({ version: '2026-12-02-6', markets: MARKETS });

  /**
   * @param {number} meta  monthly Meta (Facebook + Instagram) ad spend entered, tax included
   * @param {number} google monthly Google ad spend entered, tax included
   * @param {number} [unitPrice] average price per unit
   * @param {'india'|'dubai'} [market]
   */
  function forecast(meta, google, unitPrice, market) {
    const M = MARKETS[market === 'dubai' ? 'dubai' : 'india'];
    meta = Math.max(0, Number(meta) || 0); google = Math.max(0, Number(google) || 0);
    const price = Math.max(0, Number(unitPrice) || 0);
    const net = 1 - M.tax;
    let prevVisits = 0;
    const rows = M.months.map((m) => {
      const spend = (meta + google) * m.live;
      const sMeta = meta * m.live * net, sGoogle = google * m.live * net;
      const leads = sMeta / m.cplMeta + sGoogle / m.cplGoogle;
      const qualified = leads * m.qual;
      const visits = qualified * M.visitRate;
      const bookingsRaw = prevVisits * M.bookRate; // bookings come from last month's site visits
      const bookings = Math.round(bookingsRaw);
      prevVisits = visits;
      return { label: m.label, note: m.note, spend, netSpend: sMeta + sGoogle, leads, qualified, visits, bookingsRaw, bookings,
        cpl: leads ? (sMeta + sGoogle) / leads : 0, qualRate: m.qual };
    });
    const sum = (k) => rows.reduce((a, r) => a + r[k], 0);
    const total = { spend: sum('spend'), netSpend: sum('netSpend'), tax: sum('spend') - sum('netSpend'),
      leads: sum('leads'), qualified: sum('qualified'), visits: sum('visits'), bookings: sum('bookings') };
    total.gst = total.tax;
    total.laterVisits = rows.length ? rows[rows.length - 1].visits : 0; // still converting after Month 4, not counted
    total.perVisit = total.visits ? total.spend / total.visits : 0;
    total.revenue = total.bookings * price;
    total.roas = total.spend ? total.revenue / total.spend : 0;
    return { rows, total, market: market === 'dubai' ? 'dubai' : 'india', taxName: M.taxName, taxRate: M.tax };
  }

  root.QDForecast = Object.freeze({ MODEL, MARKETS, forecast });
})(globalThis);
