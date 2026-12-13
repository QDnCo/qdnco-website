/* Trades shown on the US pages. The sheet rows and `spent` (ad spend for the sample week) are samples and are labelled as
   samples wherever they appear. They are not client data.
   result: '' means the lead passed all five checks; otherwise it is the reason it failed. */

export const TRADES = [
  {
    id: 'pest', label: 'Pest control', van: ['PEST', 'CONTROL'], page: '/usa/pest-control-marketing/',
    searches: ['ants in kitchen', 'exterminator near me', 'termite inspection'],
    area: 'Tampa, FL', spent: 900, mix: '1 quarterly plan, 3 one-time jobs',
    rows: [
      ['Mon', 'Ants in the kitchen, wants a quarterly plan', 'Google Search', 'Brandon', ''],
      ['Mon', 'Termite inspection before closing on a house', 'Google Search', 'Riverview', ''],
      ['Tue', 'Which spray kills roaches', 'Google Search', 'Brandon', 'Not buying a service'],
      ['Wed', 'Wasp nest over the front door, today if possible', 'Local Services Ads', 'Wesley Chapel', ''],
      ['Thu', 'Asking if you are hiring technicians', 'Facebook', 'Tampa', 'Job seeker'],
      ['Fri', 'Mosquito treatment for the yard', 'Instagram', 'Lutz', ''],
    ],
  },
  {
    id: 'electrical', label: 'Electrical', van: ['ELECTRICAL'], page: '/usa/electrician-marketing/',
    searches: ['breaker keeps tripping', 'electrician near me', 'ev charger install'],
    area: 'Austin, TX', spent: 960,
    rows: [
      ['Mon', 'Breaker keeps tripping when the dryer runs', 'Google Search', 'Round Rock', ''],
      ['Mon', 'Quote for a Level 2 EV charger', 'Google Search', 'Cedar Park', ''],
      ['Tue', 'How to wire a three-way switch', 'Google Search', 'Austin', 'Not buying a service'],
      ['Wed', 'Panel upgrade, 100 to 200 amp', 'Facebook', 'Pflugerville', ''],
      ['Thu', 'Ceiling fan install', 'Google Search', 'San Antonio', 'Outside your area'],
      ['Fri', 'Standby generator quote', 'Local Services Ads', 'Georgetown', ''],
    ],
  },
  {
    id: 'plumbing', label: 'Plumbing and HVAC', van: ['PLUMBING', '&amp; HVAC'], page: '/usa/#trades',
    searches: ['water heater leaking', 'ac not cooling', 'plumber open now'],
    area: 'Phoenix, AZ', spent: 1020,
    rows: [
      ['Mon', 'AC running but the house is at 84', 'Local Services Ads', 'Mesa', ''],
      ['Mon', 'Water heater leaking in the garage', 'Google Search', 'Gilbert', ''],
      ['Tue', 'Selling you business listings', 'Website form', 'Scottsdale', 'Salesperson'],
      ['Wed', 'Quote to replace a 15-year-old AC unit', 'Facebook', 'Chandler', ''],
      ['Thu', 'Same caller as Monday, checking the time', 'Google Search', 'Mesa', 'Duplicate'],
      ['Fri', 'Slab leak, needs someone this week', 'Google Search', 'Tempe', ''],
    ],
  },
  {
    id: 'roofing', label: 'Roofing', van: ['ROOFING'], page: '/usa/#trades',
    searches: ['roof leak repair', 'roofers near me', 'hail damage roof'],
    area: 'Dallas, TX', spent: 1500,
    rows: [
      ['Mon', 'Roof leak over the bedroom', 'Local Services Ads', 'Plano', ''],
      ['Tue', 'Hail damage, wants an inspection', 'Facebook', 'Frisco', ''],
      ['Tue', 'Price of a bundle of shingles', 'Google Search', 'Garland', 'Not buying a service'],
      ['Wed', 'Full replacement quote, 2,400 sq ft', 'Google Search', 'McKinney', ''],
      ['Thu', 'Property manager, flat roof on a strip mall', 'Google Search', 'Richardson', ''],
      ['Fri', 'Roof repair in Houston', 'Facebook', 'Houston', 'Outside your area'],
    ],
  },
  {
    id: 'realestate', label: 'Real estate', sign: { top: 'NEW HOMES', main: ['OPEN', 'HOUSE'], rider: 'SATURDAY' }, page: '/usa/real-estate-developer-marketing/',
    searches: ['new homes with a yard', 'new construction homes', 'townhomes for sale'],
    area: 'Charlotte, NC', spent: 960,
    rows: [
      ['Mon', 'Wants to tour the three-bedroom model', 'Google Search', 'Huntersville', ''],
      ['Tue', 'Asking for the floor plans and HOA fee', 'Instagram', 'Matthews', ''],
      ['Wed', 'Looking for a rental', 'Facebook', 'Charlotte', 'Not a service you sell'],
      ['Thu', 'Relocating in spring, lender already chosen', 'Google Search', 'Concord', ''],
      ['Thu', 'Agent asking about commission', 'Website form', 'Charlotte', 'Not a buyer'],
      ['Fri', 'Booked a Saturday visit', 'Google Search', 'Cornelius', ''],
    ],
  },
]

/** The written definition of a good lead for US service businesses. */
export const CHECKS = [
  ['A real person', 'Someone you can reach by phone, text or email.'],
  ['In your area', 'Inside the service area you gave us.'],
  ['For work you do', 'Asking for a service you sell.'],
  ['Soon enough', 'Wants the work done in the window we agreed for your trade.'],
  ['New to you', 'Not a repeat, a current customer, a job seeker or a salesperson.'],
]
