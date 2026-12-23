/** Packages, prices and the switch for online payment. The pages and api/abo.js both use this file. */

/** Set to true only when everything under "Online payment" in README.md is done. */
export const PAYMENT_ON = false;
/** TWINT payment links from the TWINT Business Portal, one per amount. The keys are '<plan>-month' and '<plan>-year' for pro, plus, rangeplus, bothpro and bothplus; the last three also need '-club' versions, such as 'rangeplus-month-club'. */
export const PAYLINKS = {};
export const payLink = (id, interval, club) => PAYLINKS[`${id}-${interval}${club ? '-club' : ''}`];

/** Prices in CHF a month; 0 is free. `club` is the price for shooting clubs. Change prices only here. */
export const PLANS = {
  dlDealers: [{ id: 'start', price: 0 }, { id: 'pro', price: 90 }, { id: 'plus', price: 190 }],
  dlRanges: [{ id: 'range', price: 0 }, { id: 'rangeplus', price: 90, club: 45 }],
  // Ranges that also sell guns: the dealer package plus the range package.
  dlBoth: [{ id: 'both', price: 0 }, { id: 'bothpro', price: 180, club: 135 }, { id: 'bothplus', price: 280, club: 235 }],
};
/** Discount in percent for a yearly subscription. */
export const YEARLY = 10;

const all = Object.values(PLANS).flat();
export const paidPlans = all.filter((p) => p.price > 0);
/** What a package costs per payment in CHF; undefined if it can't be booked that way. */
export function cost(id, interval, club = false) {
  const plan = paidPlans.find((p) => p.id === id);
  const price = club ? plan?.club : plan?.price;
  if (!price) return undefined;
  if (interval === 'month') return price;
  return interval === 'year' ? (price * 12 * (100 - YEARLY)) / 100 : undefined;
}
