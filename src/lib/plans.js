/** Packages, prices and the switch for online payment. The pages and api/abo.js both use this file. */

/** Set to true only after the payment provider has approved KaliberHub and its keys are in Vercel (see README.md). */
export const PAYMENT_ON = false;
/** The address of Stripe's customer portal, where customers cancel and find their invoices. */
export const PORTAL = '';

/** Prices in CHF a month; 0 is free. `club` is the price for shooting clubs. Change prices only here. */
export const PLANS = {
  dlDealers: [{ id: 'start', price: 0 }, { id: 'pro', price: 90 }, { id: 'plus', price: 190 }],
  dlRanges: [{ id: 'range', price: 0 }, { id: 'rangeplus', price: 90, club: 45 }],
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
