// Router and page interactions. Hash routes only; no network, no storage.
import { ROUTES } from "./views.js";
import { totalActual, totalSaved, savingsRate } from "./data.js";

const app = document.getElementById("app");

function render() {
  const hash = location.hash || "#/";
  const page = ROUTES[hash] || ROUTES["#/"];
  app.innerHTML = page();
  document.title = "Household Ledger — " + (document.querySelector("h1")?.textContent || "Budget");
  window.scrollTo(0, 0);
  if (hash === "#/planner") wirePlanner();
  if (hash === "#/transactions") wireTransactions();
}

// Planner: recompute savings live from the inputs. Fixed costs never move.
const FIXED = totalActual() - (236 + 118 + 87 + 142 + 76);

function wirePlanner() {
  const ids = ["in-income", "in-dining", "in-entertainment", "in-clothing", "in-personal", "in-misc"];
  const read = (id) => Math.max(0, Number(document.getElementById(id).value) || 0);
  const update = () => {
    const income = read("in-income");
    const flex = read("in-dining") + read("in-entertainment") + read("in-clothing") + read("in-personal") + read("in-misc");
    const spent = FIXED + flex;
    const saved = income - spent;
    const rate = income > 0 ? (saved / income) * 100 : 0;
    const fmt = (n) => "$" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });
    document.getElementById("out-flex").textContent = fmt(flex);
    document.getElementById("out-spent").textContent = fmt(spent);
    document.getElementById("out-saved").textContent = fmt(saved);
    document.getElementById("out-rate").textContent =
      rate.toFixed(1) + "% of take-home pay · " + fmt(saved * 12) + " a year";
    const verdict = document.getElementById("out-verdict");
    if (saved < 0) {
      verdict.textContent = "That spends " + fmt(-saved) + " a month more than comes in — something has to give: trim a flexible line or the month ends in the red.";
    } else if (rate >= 20) {
      verdict.textContent = "At these numbers you save " + rate.toFixed(1) + "% — above the 20% target. A strong month.";
    } else if (rate >= 10) {
      verdict.textContent = "At these numbers you save " + rate.toFixed(1) + "% — under the 20% target. Look at dining out and entertainment first; they move fastest.";
    } else {
      verdict.textContent = "At these numbers you save only " + rate.toFixed(1) + "% — the fixed costs leave little room, so the flexible lines matter most.";
    }
  };
  ids.forEach((id) => document.getElementById(id).addEventListener("input", update));
  update();
}

// Transactions: filter by category and search by merchant text.
function wireTransactions() {
  const filter = document.getElementById("tx-filter");
  const search = document.getElementById("tx-search");
  const rows = [...document.querySelectorAll("#tx-table tbody tr")];
  const count = document.getElementById("tx-count");
  const empty = document.getElementById("tx-empty");
  const apply = () => {
    const cat = filter.value;
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    for (const row of rows) {
      const okCat = cat === "All" || row.dataset.cat === cat;
      const okQ = !q || row.textContent.toLowerCase().includes(q);
      row.style.display = okCat && okQ ? "" : "none";
      if (okCat && okQ) shown++;
    }
    count.textContent = shown + (shown === 1 ? " shown" : " shown");
    empty.hidden = shown > 0;
  };
  filter.addEventListener("change", apply);
  search.addEventListener("input", apply);
}

window.addEventListener("hashchange", render);
render();
