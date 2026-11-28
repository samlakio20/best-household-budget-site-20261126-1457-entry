// Small SVG charts, drawn in code from the budget data. No libraries, no images.

const PALETTE = [
  "#2f6f4f", "#c98a2b", "#3d7ea6", "#b5543f", "#6a5a8c",
  "#4a9b7e", "#8c6d3f", "#57708a", "#a86a9e", "#7a8a3d",
  "#946b4a", "#4f8f8a", "#96555f", "#5f7d4f",
];

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

export function categoryColor(i) {
  return PALETTE[i % PALETTE.length];
}

// Donut of actual spending by category, with a centre label.
export function spendingDonut(categories, size) {
  const total = categories.reduce((s, c) => s + c.actual, 0);
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r - 34;
  let a0 = -Math.PI / 2;
  const parts = [];
  categories.forEach((c, i) => {
    const frac = c.actual / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    parts.push(`<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${PALETTE[i % PALETTE.length]}"><title>${esc(c.name)}: $${c.actual.toLocaleString("en-US")}</title></path>`);
    a0 = a1;
  });
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart of November spending by category" class="chart-svg">${parts.join("")}<text x="${cx}" y="${cy - 6}" text-anchor="middle" class="donut-centre-big">$${total.toLocaleString("en-US")}</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-centre-small">spent in November</text></svg>`;
}

// Horizontal planned-vs-actual bars, one row per category.
export function budgetBars(categories) {
  const max = Math.max(...categories.map((c) => Math.max(c.planned, c.actual)));
  return categories.map((c) => {
    const over = c.actual > c.planned;
    const diff = c.actual - c.planned;
    return `<div class="bar-row">
      <div class="bar-label"><span>${esc(c.name)}</span><span class="bar-nums">${"$" + c.actual.toLocaleString("en-US")} of ${"$" + c.planned.toLocaleString("en-US")}</span></div>
      <div class="bar-track"><div class="bar-planned" style="width:${(c.planned / max * 100).toFixed(1)}%"></div><div class="bar-actual${over ? " over" : ""}" style="width:${(c.actual / max * 100).toFixed(1)}%"></div></div>
      <div class="bar-diff${over ? " over" : ""}">${over ? "+" : ""}${"$" + diff.toLocaleString("en-US")} vs plan</div>
    </div>`;
  }).join("");
}

// Six-month spending bars with the amount saved above each bar.
export function trendChart(trend, income) {
  const w = 640, h = 260, padL = 46, padB = 30, padT = 34;
  const max = income;
  const bw = (w - padL - 16) / trend.length;
  const bars = trend.map((t, i) => {
    const x = padL + i * bw + 8;
    const bh = (t.spent / max) * (h - padT - padB);
    const saved = income - t.spent;
    return `<g>
      <rect x="${x.toFixed(1)}" y="${(h - padB - bh).toFixed(1)}" width="${(bw - 16).toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="#2f6f4f"><title>${t.month}: spent $${t.spent.toLocaleString("en-US")}, saved $${saved.toLocaleString("en-US")}</title></rect>
      <text x="${(x + (bw - 16) / 2).toFixed(1)}" y="${(h - padB - bh - 8).toFixed(1)}" text-anchor="middle" class="trend-saved">$${saved.toLocaleString("en-US")} saved</text>
      <text x="${(x + (bw - 16) / 2).toFixed(1)}" y="${h - 10}" text-anchor="middle" class="trend-month">${t.month}</text>
    </g>`;
  }).join("");
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const y = h - padB - f * (h - padT - padB);
    return `<line x1="${padL}" y1="${y}" x2="${w - 8}" y2="${y}" class="trend-grid"/><text x="${padL - 6}" y="${y + 4}" text-anchor="end" class="trend-axis">$${Math.round(income * f).toLocaleString("en-US")}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart of monthly spending and saving, June to November 2026" class="chart-svg">${grid}${bars}</svg>`;
}

// 50/30/20 split as three stacked segments.
export function splitBar(needs, wants, savings, income) {
  const np = (needs / income) * 100, wp = (wants / income) * 100, sp = (savings / income) * 100;
  return `<div class="split-bar" role="img" aria-label="Needs ${np.toFixed(1)} percent, wants ${wp.toFixed(1)} percent, savings ${sp.toFixed(1)} percent of income">
    <div class="split-needs" style="width:${np.toFixed(1)}%">Needs ${np.toFixed(1)}%</div>
    <div class="split-wants" style="width:${wp.toFixed(1)}%">Wants ${wp.toFixed(1)}%</div>
    <div class="split-savings" style="width:${sp.toFixed(1)}%">Savings ${sp.toFixed(1)}%</div>
  </div>`;
}
