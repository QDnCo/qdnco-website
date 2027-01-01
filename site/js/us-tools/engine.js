// @ts-check
/**
 * Arithmetic behind the calculators on /usa/ and /usa/tools/. The page generator and the browser both load this file,
 * so the numbers printed in the HTML and the ones a visitor sees can never differ.
 * Rates come from content/us/tool-rates.mjs. Nothing here is a QDnCo result or a promise.
 */
(function (root) {
  'use strict';

  /** @typedef {{cpl:number, book:number, job:number|null}} Source ad cost per lead, % of leads that book, average job value */
  /** @typedef {{search:Source, lsa:Source, close:number}} Rates */

  /** @param {number} top @param {number} bottom @returns {number|null} null when there is nothing to divide by */
  function ratio(top, bottom) {
    return bottom > 0 ? top / bottom : null;
  }

  /** First-job revenue. Null when a source brings jobs but has no job value, so a partial total never looks complete. @param {[number, number][]} parts [paid jobs, job value] @returns {number|null} */
  function revenueOf(parts) {
    if (parts.some(([paid, job]) => paid > 0 && !(job > 0))) return null;
    return parts.reduce((sum, [paid, job]) => sum + paid * (job || 0), 0);
  }

  /** What one ad budget buys. @param {number} spend @param {Source} source @param {number} close @returns {{leads:number, booked:number, paid:number}} */
  function buy(spend, source, close) {
    const leads = spend / source.cpl;
    const booked = leads * source.book / 100;
    return { leads, booked, paid: booked * close / 100 };
  }

  /**
   * Ad budget in, leads and jobs out.
   * @param {{search:number, lsa:number, close:number, jobSearch:number, jobLsa:number, fee:number}} input monthly budgets in dollars, close in %
   * @param {Rates} rates
   */
  function estimate(input, rates) {
    const a = buy(input.search, rates.search, input.close);
    const b = buy(input.lsa, rates.lsa, input.close);
    const spend = input.search + input.lsa;
    const paid = a.paid + b.paid;
    const total = spend + input.fee;
    const revenue = revenueOf([[a.paid, input.jobSearch], [b.paid, input.jobLsa]]);
    return { leads: a.leads + b.leads, booked: a.booked + b.booked, paid, spend, total,
      perPaid: ratio(total, paid), revenue, perDollar: revenue === null || !spend ? null : revenue / total };
  }

  /**
   * Jobs wanted in, ad budget out. `both` takes half the jobs from each source.
   * @param {{jobs:number, source:string, close:number, jobSearch:number, jobLsa:number, fee:number}} input
   * @param {Rates} rates
   */
  function budget(input, rates) {
    const shares = { search: [1, 0], lsa: [0, 1], both: [0.5, 0.5] }[input.source] || [1, 0];
    const need = (/** @type {Source} */ source, /** @type {number} */ jobs) => jobs / (source.book / 100 * input.close / 100);
    const searchLeads = need(rates.search, input.jobs * shares[0]);
    const lsaLeads = need(rates.lsa, input.jobs * shares[1]);
    const spend = searchLeads * rates.search.cpl + lsaLeads * rates.lsa.cpl;
    const total = spend + input.fee;
    const revenue = revenueOf([[input.jobs * shares[0], input.jobSearch], [input.jobs * shares[1], input.jobLsa]]);
    return { leads: searchLeads + lsaLeads, spend, total, perPaid: ratio(total, input.jobs), revenue,
      share: revenue === null ? null : ratio(total, revenue) };
  }

  /** Last month's real figures in, costs out. @param {{spend:number, fee:number, leads:number, good:number, jobs:number, profit:number}} input */
  function leadCost(input) {
    const total = input.spend + input.fee;
    return { total, perLead: ratio(total, input.leads), perGood: ratio(total, input.good), perJob: ratio(total, input.jobs),
      breakEven: ratio(total, input.profit), left: input.jobs * input.profit - total };
  }

  /** One lead source in the side-by-side calculator. @param {{spend:number, leads:number, booked:number, paid:number}} side */
  function sourceCosts(side) {
    return { perLead: ratio(side.spend, side.leads), perBooked: ratio(side.spend, side.booked), perPaid: ratio(side.spend, side.paid) };
  }

  root.QDUsTools = Object.freeze({ buy, estimate, budget, leadCost, sourceCosts });
})(globalThis);
