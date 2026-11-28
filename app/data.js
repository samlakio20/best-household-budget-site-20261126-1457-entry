// The Miller family budget — every figure on the site comes from here.
// Household: Maya (teacher) and Jordan (nurse), two kids (Leo, 9 and Nora, 6),
// Columbus, Ohio. Month in focus: November 2026. All amounts in US dollars.
//
// Arithmetic the whole site relies on:
//   income 6,850 = 3,400 + 3,150 + 300
//   planned spending 4,750; actual spending 4,661; saved 2,189 (6,850 - 4,661)
//   savings rate 2,189 / 6,850 = 32.0%
//   50/30/20 split: needs 3,944 (57.6%), wants 717 (10.5%), savings 2,189 (32.0%)
//   goal contributions 500 + 300 + 400 + 600 = 1,800; buffer 2,189 - 1,800 = 389
//   six-month trend: income is 6,850 every month; saved = 6,850 - spent.

export const HOUSEHOLD = {
  name: "The Miller Family",
  place: "Columbus, Ohio",
  members: "Maya (teacher) · Jordan (nurse) · Leo, 9 · Nora, 6",
  month: "November 2026",
  dog: "Biscuit, the beagle",
};

export const INCOME = [
  { source: "Maya — teaching, take-home pay", amount: 3400 },
  { source: "Jordan — nursing, take-home pay", amount: 3150 },
  { source: "Weekend tutoring (Maya)", amount: 300 },
];

// group is one of "needs" | "wants" for the 50/30/20 split.
export const CATEGORIES = [
  { name: "Housing", note: "Mortgage, incl. taxes & insurance", planned: 1450, actual: 1450, group: "needs" },
  { name: "Groceries", note: "Kroger & North Market, weekly shop", planned: 720, actual: 698, group: "needs" },
  { name: "Utilities", note: "Electric, gas, water, internet", planned: 310, actual: 322, group: "needs" },
  { name: "Transport", note: "Fuel, bus passes, car upkeep", planned: 380, actual: 365, group: "needs" },
  { name: "Childcare", note: "After-school club, Leo & Nora", planned: 520, actual: 520, group: "needs" },
  { name: "Dining out", note: "Takeout & restaurants", planned: 200, actual: 236, group: "wants" },
  { name: "Health", note: "Pharmacy, copays, dentist", planned: 240, actual: 185, group: "needs" },
  { name: "Insurance", note: "Auto + homeowners", planned: 310, actual: 310, group: "needs" },
  { name: "Entertainment", note: "Streaming, movies, outings", planned: 120, actual: 118, group: "wants" },
  { name: "Clothing", note: "Kids outgrow everything", planned: 100, actual: 87, group: "wants" },
  { name: "Household", note: "Cleaning, paper goods, basics", planned: 90, actual: 94, group: "needs" },
  { name: "Personal care", note: "Haircuts, toiletries", planned: 150, actual: 142, group: "wants" },
  { name: "Pets", note: "Biscuit: food, vet, treats", planned: 60, actual: 58, group: "wants" },
  { name: "Miscellaneous", note: "Gifts, fees, the unexpected", planned: 100, actual: 76, group: "wants" },
];

export const GOALS = [
  { name: "Emergency fund", why: "Six months of essentials, for the month nobody plans", target: 15000, saved: 11400, monthly: 500 },
  { name: "Summer road trip", why: "Two weeks down the coast, van packed, kids in charge of the playlist", target: 2400, saved: 1850, monthly: 300 },
  { name: "New car fund", why: "Replace the 2013 Civic before it replaces itself", target: 8000, saved: 3200, monthly: 400 },
  { name: "College fund", why: "A start for Leo and Nora, a little every month", target: 25000, saved: 6750, monthly: 600 },
];

// Recent spending, newest first. A subset: 18 of November's 63 transactions.
export const TRANSACTIONS = [
  { date: "Nov 27", merchant: "Kroger", category: "Groceries", amount: 86.40 },
  { date: "Nov 26", merchant: "Shell", category: "Transport", amount: 42.10 },
  { date: "Nov 25", merchant: "City Power & Light", category: "Utilities", amount: 148.75 },
  { date: "Nov 24", merchant: "Bright Kids After-School", category: "Childcare", amount: 260.00 },
  { date: "Nov 23", merchant: "Chipotle", category: "Dining out", amount: 28.45 },
  { date: "Nov 22", merchant: "CVS Pharmacy", category: "Health", amount: 34.20 },
  { date: "Nov 21", merchant: "Kroger", category: "Groceries", amount: 112.30 },
  { date: "Nov 20", merchant: "Netflix", category: "Entertainment", amount: 15.49 },
  { date: "Nov 19", merchant: "PetSmart", category: "Pets", amount: 31.80 },
  { date: "Nov 18", merchant: "Target", category: "Household", amount: 47.60 },
  { date: "Nov 17", merchant: "AMC Theatres", category: "Entertainment", amount: 38.00 },
  { date: "Nov 16", merchant: "Tutoring payment", category: "Income", amount: -150.00 },
  { date: "Nov 15", merchant: "H&M", category: "Clothing", amount: 52.15 },
  { date: "Nov 13", merchant: "Kroger", category: "Groceries", amount: 94.55 },
  { date: "Nov 12", merchant: "State Farm", category: "Insurance", amount: 155.00 },
  { date: "Nov 10", merchant: "Great Clips", category: "Personal care", amount: 24.00 },
  { date: "Nov 8", merchant: "Kroger", category: "Groceries", amount: 78.90 },
  { date: "Nov 5", merchant: "City Water", category: "Utilities", amount: 61.30 },
];

// Six months of totals. Income is 6,850 every month; saved = 6,850 - spent.
export const TREND = [
  { month: "Jun", spent: 4812 },
  { month: "Jul", spent: 4905 },
  { month: "Aug", spent: 4730 },
  { month: "Sep", spent: 4588 },
  { month: "Oct", spent: 4702 },
  { month: "Nov", spent: 4661 },
];

export const TIPS = [
  { title: "Pay savings first", body: "On payday, $1,800 moves to the four goals before anything else is spent. What is left is the month's real budget — $5,050 — not the other way round." },
  { title: "One grocery run a week", body: "The weekly Kroger shop is capped at $165. A second trip in the same week comes out of the dining-out envelope, which is why November's groceries came in $22 under plan." },
  { title: "The $100 rule", body: "Anything over $100 that is not a bill waits 48 hours. Most of it never gets bought. November's miscellaneous line came in $24 under plan because of it." },
  { title: "Dining out is the leak", body: "November's only over-budget line: dining out ran $36 over. Three takeout nights became two in December, which frees $100 a month — $1,200 a year — toward the car fund." },
  { title: "Biscuit has a line too", body: "Even the dog gets a budget line. Small, named lines stop small spending from hiding in 'miscellaneous'." },
  { title: "Review on the 1st", body: "First Sunday of the month, 20 minutes, coffee: compare planned vs actual, move the buffer, set next month's numbers. November's review took 18 minutes." },
];

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

export function totalIncome() {
  return INCOME.reduce((s, r) => s + r.amount, 0);
}
export function totalPlanned() {
  return CATEGORIES.reduce((s, c) => s + c.planned, 0);
}
export function totalActual() {
  return CATEGORIES.reduce((s, c) => s + c.actual, 0);
}
export function totalSaved() {
  return totalIncome() - totalActual();
}
export function savingsRate() {
  return (totalSaved() / totalIncome()) * 100;
}
export function groupTotals() {
  const out = { needs: 0, wants: 0, savings: totalSaved() };
  for (const c of CATEGORIES) out[c.group] += c.actual;
  return out;
}
export function goalMonthsLeft(g) {
  return Math.max(0, (g.target - g.saved) / g.monthly);
}
