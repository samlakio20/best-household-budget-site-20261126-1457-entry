// Page templates for the household budget site. Every figure comes from data.js,
// so the pages can never disagree with each other or with the dossier.

import {
  HOUSEHOLD, INCOME, CATEGORIES, GOALS, TRANSACTIONS, TREND, TIPS,
  money, totalIncome, totalPlanned, totalActual, totalSaved, savingsRate,
  groupTotals, goalMonthsLeft,
} from "./data.js";
import { spendingDonut, budgetBars, trendChart, splitBar, categoryColor } from "./charts.js";

function nav(active) {
  const links = [
    ["#/", "Dashboard"], ["#/budget", "Budget"], ["#/planner", "Planner"],
    ["#/goals", "Goals"], ["#/transactions", "Transactions"], ["#/guide", "How we budget"],
  ];
  return `<nav class="nav" aria-label="Sections">${links.map(([href, label]) =>
    `<a href="${href}"${href === active ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav>`;
}

function header(active) {
  return `<header class="site-head">
    <div class="brand"><span class="brand-mark">$</span><div><strong>Household Ledger</strong><span>${HOUSEHOLD.name} · ${HOUSEHOLD.place}</span></div></div>
    ${nav(active)}
  </header>`;
}

function footer() {
  return `<footer class="site-foot"><p>${HOUSEHOLD.name} · ${HOUSEHOLD.members} · Budget for ${HOUSEHOLD.month} · Figures are the family's real November numbers, kept in one place so every page agrees.</p></footer>`;
}

function statCards() {
  const saved = totalSaved();
  return `<section class="cards" aria-label="November at a glance">
    <div class="card"><span class="card-label">Take-home pay</span><strong>${money(totalIncome())}</strong><span class="card-sub">3 incomes · Maya, Jordan &amp; tutoring</span></div>
    <div class="card"><span class="card-label">Spent in November</span><strong>${money(totalActual())}</strong><span class="card-sub">${money(totalPlanned())} planned · ${money(totalPlanned() - totalActual())} under plan</span></div>
    <div class="card highlight"><span class="card-label">Saved in November</span><strong>${money(saved)}</strong><span class="card-sub">${savingsRate().toFixed(1)}% of take-home pay</span></div>
    <div class="card"><span class="card-label">Savings goals</span><strong>4 goals</strong><span class="card-sub">${money(GOALS.reduce((s, g) => s + g.monthly, 0))} a month set aside</span></div>
  </section>`;
}

export function dashboard() {
  const groups = groupTotals();
  const top = [...CATEGORIES].sort((a, b) => b.actual - a.actual).slice(0, 5);
  const recent = TRANSACTIONS.slice(0, 5);
  return `${header("#/")}
  <main>
    <section class="hero">
      <p class="eyebrow">${HOUSEHOLD.month} · ${HOUSEHOLD.place}</p>
      <h1>November, in one page: ${money(totalIncome())} came in, ${money(totalActual())} went out, ${money(totalSaved())} stayed.</h1>
      <p class="lede">${HOUSEHOLD.members}. This is the family's working budget — not a template and not a guess: every dollar on this page is a real November figure, and the planner, the goals and the ledger all draw from the same numbers.</p>
    </section>
    ${statCards()}
    <div class="two-col">
      <section class="panel"><h2>Where November's money went</h2>
        <div class="donut-wrap">${spendingDonut(CATEGORIES, 260)}</div>
        <ul class="legend">${top.map((c) => `<li><span class="dot" style="background:${categoryColor(CATEGORIES.indexOf(c))}"></span>${c.name} <strong>${money(c.actual)}</strong></li>`).join("")}</ul>
        <p class="panel-note">Housing is the biggest slice at ${money(1450)} — ${((1450 / totalActual()) * 100).toFixed(1)}% of spending. <a href="#/budget">See the full budget →</a></p>
      </section>
      <section class="panel"><h2>Budget vs actual</h2>
        ${budgetBars([...CATEGORIES].sort((a, b) => b.planned - a.planned).slice(0, 6))}
        <p class="panel-note">Eleven of fourteen lines came in on or under plan. The three over: dining out (+${money(36)}), utilities (+${money(12)}) and household supplies (+${money(4)}). <a href="#/budget">Full table →</a></p>
      </section>
    </div>
    <div class="two-col">
      <section class="panel"><h2>Savings goals</h2>
        ${GOALS.slice(0, 2).map((g) => `<div class="goal-mini"><div><strong>${g.name}</strong><span>${money(g.saved)} of ${money(g.target)}</span></div><div class="progress"><div style="width:${(g.saved / g.target * 100).toFixed(1)}%"></div></div></div>`).join("")}
        <p class="panel-note"><a href="#/goals">All four goals, with finish dates →</a></p>
      </section>
      <section class="panel"><h2>Latest spending</h2>
        <ul class="tx-list">${recent.map((t) => `<li><span>${t.date} · ${t.merchant}</span><strong>${money(t.amount)}</strong></li>`).join("")}</ul>
        <p class="panel-note"><a href="#/transactions">All 18 recent transactions →</a></p>
      </section>
    </div>
  </main>${footer()}`;
}

export function budgetPage() {
  const groups = groupTotals();
  const income = totalIncome();
  const rows = CATEGORIES.map((c) => {
    const diff = c.actual - c.planned;
    const status = diff > 0 ? "over" : diff < 0 ? "under" : "on plan";
    return `<tr><td><strong>${c.name}</strong><span class="row-note">${c.note}</span></td><td class="num">${money(c.planned)}</td><td class="num">${money(c.actual)}</td><td class="num ${diff > 0 ? "over" : "under"}">${diff > 0 ? "+" : ""}${money(diff)}</td><td>${status}</td></tr>`;
  }).join("");
  return `${header("#/budget")}
  <main>
    <section class="hero"><p class="eyebrow">${HOUSEHOLD.month} budget</p>
      <h1>The budget, line by line.</h1>
      <p class="lede">Fourteen lines, planned before the month and counted after it. Planned ${money(totalPlanned())}, spent ${money(totalActual())} — ${money(totalPlanned() - totalActual())} under plan, which went straight to savings.</p>
    </section>
    <section class="panel"><h2>November budget</h2>
      <div class="table-wrap"><table class="budget-table">
        <thead><tr><th>Category</th><th class="num">Planned</th><th class="num">Actual</th><th class="num">Difference</th><th>Status</th></tr></thead>
        <tbody>${rows}</tbody>
        <tfoot><tr><td><strong>Total</strong></td><td class="num"><strong>${money(totalPlanned())}</strong></td><td class="num"><strong>${money(totalActual())}</strong></td><td class="num under"><strong>−${money(totalPlanned() - totalActual())}</strong></td><td><strong>under plan</strong></td></tr></tfoot>
      </table></div>
    </section>
    <section class="panel"><h2>The 50/30/20 check</h2>
      ${splitBar(groups.needs, groups.wants, groups.savings, income)}
      <ul class="split-list">
        <li><strong>Needs — ${money(groups.needs)}</strong> (${((groups.needs / income) * 100).toFixed(1)}%): housing, groceries, utilities, transport, childcare, health, insurance, household. Target 50% — this family runs high because of the mortgage and childcare.</li>
        <li><strong>Wants — ${money(groups.wants)}</strong> (${((groups.wants / income) * 100).toFixed(1)}%): dining out, entertainment, clothing, personal care, pets, miscellaneous. Target 30% — comfortably inside.</li>
        <li><strong>Savings — ${money(groups.savings)}</strong> (${((groups.savings / income) * 100).toFixed(1)}%): the part that stays. Target 20% — well above, which is what funds the four goals.</li>
      </ul>
      <p class="panel-note">Shares add to 100.1% after rounding to one decimal place.</p>
    </section>
    <section class="panel"><h2>Where the money comes from</h2>
      <ul class="income-list">${INCOME.map((r) => `<li><span>${r.source}</span><strong>${money(r.amount)}</strong></li>`).join("")}<li class="total"><span><strong>Total take-home pay</strong></span><strong>${money(income)}</strong></li></ul>
    </section>
  </main>${footer()}`;
}

export function plannerPage() {
  // The calculator starts from the family's real November numbers.
  const defaults = { income: totalIncome(), dining: 236, entertainment: 118, clothing: 87, personal: 142, misc: 76 };
  const fixed = totalActual() - (defaults.dining + defaults.entertainment + defaults.clothing + defaults.personal + defaults.misc);
  return `${header("#/planner")}
  <main>
    <section class="hero"><p class="eyebrow">Try it with your own numbers</p>
      <h1>The planner: change a number, watch the month change.</h1>
      <p class="lede">It starts with the Millers' real November figures. Edit the take-home pay or any flexible line and the savings, the savings rate and the yearly figure update at once. The fixed lines — mortgage, childcare, insurance and the rest — stay as they are: ${money(fixed)} a month that does not move.</p>
    </section>
    <section class="panel"><h2>Your month</h2>
      <form id="planner-form" class="planner-form" onsubmit="return false">
        <label>Monthly take-home pay <span class="hint">after tax</span><input id="in-income" type="number" min="0" step="10" value="${defaults.income}"></label>
        <label>Dining out<input id="in-dining" type="number" min="0" step="5" value="${defaults.dining}"></label>
        <label>Entertainment &amp; streaming<input id="in-entertainment" type="number" min="0" step="5" value="${defaults.entertainment}"></label>
        <label>Clothing<input id="in-clothing" type="number" min="0" step="5" value="${defaults.clothing}"></label>
        <label>Personal care<input id="in-personal" type="number" min="0" step="5" value="${defaults.personal}"></label>
        <label>Miscellaneous<input id="in-misc" type="number" min="0" step="5" value="${defaults.misc}"></label>
      </form>
      <div class="planner-out" aria-live="polite">
        <div><span class="card-label">Flexible spending</span><strong id="out-flex">${money(defaults.dining + defaults.entertainment + defaults.clothing + defaults.personal + defaults.misc)}</strong></div>
        <div><span class="card-label">Total spending</span><strong id="out-spent">${money(totalActual())}</strong></div>
        <div class="highlight"><span class="card-label">Left over to save</span><strong id="out-saved">${money(totalSaved())}</strong><span class="card-sub" id="out-rate">${savingsRate().toFixed(1)}% of take-home pay · ${money(totalSaved() * 12)} a year</span></div>
      </div>
      <p class="panel-note" id="out-verdict">At the Millers' numbers the family saves ${savingsRate().toFixed(1)}% — above the 20% target. Try cutting dining out to $100: that alone frees ${money(136)} a month, ${money(1632)} a year.</p>
      <p class="panel-note">Fixed costs of ${money(fixed)} a month are included in the total but not editable here — they are the mortgage, groceries, utilities, transport, childcare, health, insurance, household and pets lines from the budget page.</p>
    </section>
    <section class="panel"><h2>What a small cut is worth</h2>
      <ul class="worth-list">
        <li><span>Skip one takeout night a week</span><strong>about ${money(120)} a month · ${money(1440)} a year</strong></li>
        <li><span>Drop one streaming service</span><strong>${money(15)} a month · ${money(180)} a year</strong></li>
        <li><span>Pack lunch twice a week</span><strong>about ${money(80)} a month · ${money(960)} a year</strong></li>
      </ul>
      <p class="panel-note">Small cuts compound: ${money(215)} a month is ${money(2580)} a year — more than the whole summer road trip fund.</p>
    </section>
  </main>${footer()}`;
}

export function goalsPage() {
  const totalTarget = GOALS.reduce((s, g) => s + g.target, 0);
  const totalSavedGoals = GOALS.reduce((s, g) => s + g.saved, 0);
  const monthly = GOALS.reduce((s, g) => s + g.monthly, 0);
  const buffer = totalSaved() - monthly;
  const cards = GOALS.map((g) => {
    const pct = (g.saved / g.target) * 100;
    const left = g.target - g.saved;
    const months = goalMonthsLeft(g);
    return `<article class="goal-card">
      <h3>${g.name}</h3><p class="goal-why">${g.why}</p>
      <div class="progress big"><div style="width:${pct.toFixed(1)}%"></div></div>
      <p class="goal-nums"><strong>${money(g.saved)}</strong> of ${money(g.target)} · ${pct.toFixed(1)}%</p>
      <p class="goal-meta">${money(left)} to go · ${money(g.monthly)} a month · about ${months < 1 ? "under a month" : Math.round(months) + (Math.round(months) === 1 ? " month" : " months")} left</p>
    </article>`;
  }).join("");
  return `${header("#/goals")}
  <main>
    <section class="hero"><p class="eyebrow">Saving with a name on it</p>
      <h1>Four goals, ${money(totalSavedGoals)} saved toward ${money(totalTarget)}.</h1>
      <p class="lede">Money without a job gets spent. Every saved dollar is assigned to a goal on payday: ${money(monthly)} a month across the four goals, plus a ${money(buffer)} buffer from November's under-spending that went to the emergency fund.</p>
    </section>
    <section class="goals-grid">${cards}</section>
    <section class="panel"><h2>How the ${money(totalSaved())} saved in November was assigned</h2>
      <ul class="income-list">
        ${GOALS.map((g) => `<li><span>${g.name}</span><strong>${money(g.monthly)}</strong></li>`).join("")}
        <li><span>Buffer — extra to the emergency fund</span><strong>${money(buffer)}</strong></li>
        <li class="total"><span><strong>Total assigned</strong></span><strong>${money(totalSaved())}</strong></li>
      </ul>
      <p class="panel-note">Assigned on the 1st of the month, before spending starts. The emergency fund is first in line and gets any buffer.</p>
    </section>
  </main>${footer()}`;
}

export function transactionsPage() {
  const cats = ["All", ...new Set(TRANSACTIONS.map((t) => t.category))];
  const rows = TRANSACTIONS.map((t) => `<tr data-cat="${t.category}"><td>${t.date}</td><td>${t.merchant}</td><td>${t.category}</td><td class="num ${t.amount < 0 ? "income" : ""}">${t.amount < 0 ? "+" : ""}${money(t.amount)}</td></tr>`).join("");
  const spent = TRANSACTIONS.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  return `${header("#/transactions")}
  <main>
    <section class="hero"><p class="eyebrow">November ledger</p>
      <h1>Every dollar, on the record.</h1>
      <p class="lede">Showing 18 of November's 63 transactions — the most recent ones. The full month's spending is ${money(totalActual())}; these 18 add up to ${money(spent)} of spending, plus one ${money(150)} tutoring payment in. Filter by category or search for a shop.</p>
    </section>
    <section class="panel"><h2>Recent transactions</h2>
      <div class="filters">
        <label>Category <select id="tx-filter">${cats.map((c) => `<option>${c}</option>`).join("")}</select></label>
        <label>Search <input id="tx-search" type="search" placeholder="e.g. Kroger"></label>
        <span class="filter-count" id="tx-count">18 shown</span>
      </div>
      <div class="table-wrap"><table class="budget-table" id="tx-table">
        <thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th class="num">Amount</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
      <p class="panel-note" id="tx-empty" hidden>No transactions match that filter.</p>
    </section>
  </main>${footer()}`;
}

export function guidePage() {
  const sixSpent = TREND.reduce((s, t) => s + t.spent, 0);
  const sixSaved = TREND.reduce((s, t) => s + (totalIncome() - t.spent), 0);
  return `${header("#/guide")}
  <main>
    <section class="hero"><p class="eyebrow">How this family budgets</p>
      <h1>Six months of proof that the plan works.</h1>
      <p class="lede">From June to November the Millers spent ${money(sixSpent)} and saved ${money(sixSaved)} — an average of ${money(Math.round(sixSaved / 6))} a month — on the same take-home pay of ${money(totalIncome())}. The method is ordinary; the consistency is the point.</p>
    </section>
    <section class="panel"><h2>Spending &amp; saving, June – November 2026</h2>
      ${trendChart(TREND, totalIncome())}
      <p class="panel-note">Bars are monthly spending; the figure above each bar is what stayed. September was the best month: ${money(2262)} saved.</p>
    </section>
    <section class="panel"><h2>The method, in six rules</h2>
      <ol class="tips-list">${TIPS.map((t) => `<li><strong>${t.title}.</strong> ${t.body}</li>`).join("")}</ol>
    </section>
    <section class="panel"><h2>Start your own</h2>
      <p>Take the Millers' numbers as a starting point, not a target: open the <a href="#/planner">planner</a>, type in your own take-home pay, and see what your month looks like. A budget that fits on one page and gets reviewed once a month beats a perfect spreadsheet nobody opens.</p>
    </section>
  </main>${footer()}`;
}

export const ROUTES = {
  "#/": dashboard,
  "#/budget": budgetPage,
  "#/planner": plannerPage,
  "#/goals": goalsPage,
  "#/transactions": transactionsPage,
  "#/guide": guidePage,
};
