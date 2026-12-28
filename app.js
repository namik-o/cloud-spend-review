"use strict";
const D = window.DATA, $ = id => document.getElementById(id);
const COLORS = ["var(--s1)", "var(--s2)", "var(--s3)"];

// ---------------------------------------------------------------- helpers
// All text goes in with textContent, so a loaded file can never add HTML.
function el(tag, props = {}, ...kids) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) k in node && k !== "style" ? node[k] = v : node.setAttribute(k, v);
  node.append(...kids.filter(k => k != null));
  return node;
}
function svg(tag, attrs = {}, text) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text != null) node.textContent = text;
  return node;
}
function money(v, currency = "USD") {
  const a = Math.abs(v), s = v < 0 ? "−" : "", c = currency === "USD" ? "$" : currency + " ";
  if (a >= 999500) return s + c + (a / 1e6).toFixed(2) + "M";
  if (a >= 1000) return s + c + Math.round(a / 1e3) + "K";
  return s + c + a.toFixed(a < 100 ? 2 : 0);
}
const full = v => "$" + Math.round(v).toLocaleString("en-US");
const date = (iso, opts) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", ...opts });
const month = iso => date(iso, { month: "short", year: "numeric" });
const day = iso => date(iso, { day: "numeric", month: "short", year: "numeric" });
const teamName = t => t === "untagged" ? "No owner" : t[0].toUpperCase() + t.slice(1);
const change = (a, b) => (b >= a ? "+" : "−") + Math.abs(100 * (b / a - 1)).toFixed(1) + "%";

function tip(text, x, y) {
  const t = $("tip");
  if (!text) { t.hidden = true; return; }
  t.textContent = text; t.hidden = false;
  t.style.left = Math.max(8, Math.min(x + 14, innerWidth - t.offsetWidth - 8)) + "px";
  t.style.top = Math.max(8, Math.min(y + 14, innerHeight - t.offsetHeight - 8)) + "px";
}
function table(columns, rows, right = []) {
  const cell = (tag, v, i) => el(tag, { className: right.includes(i) ? "r" : "" }, v instanceof Node ? v : String(v ?? "–"));
  return el("div", { className: "scroll" }, el("table", {},
    el("thead", {}, el("tr", {}, ...columns.map((c, i) => cell("th", c, i)))),
    el("tbody", {}, ...rows.map(r => el("tr", {}, ...r.map((v, i) => cell("td", v, i)))))));
}
const asTable = (columns, rows) => el("details", {}, el("summary", {}, "Show as table"),
  table(columns, rows, columns.map((_, i) => i).slice(1)));
const tile = (k, v, d) => el("div", { className: "tile" }, el("div", { className: "k" }, k), el("div", { className: "v" }, v), el("div", { className: "d" }, d));

function bars(id, items, format = money) {
  const max = Math.max(...items.map(i => i.value), 0) || 1;
  $(id).replaceChildren(el("div", { className: "bars" }, ...items.map(i => {
    const row = el("div", { className: "bar" }, el("span", { className: "n" }, i.name),
      el("span", { className: "t" },
        el("span", { className: "b", style: `width:${Math.max(0, 72 * i.value / max)}%;background:${i.color || "var(--s1)"}` }),
        el("span", { className: "x" }, format(i.value))));
    if (i.tip) { row.onpointermove = e => tip(i.tip, e.clientX, e.clientY); row.onpointerleave = () => tip(); }
    return row;
  })));
}

// One chart for lines and stacked columns. Series share one y axis.
// Series: {name, values, color, dash}; null values are gaps.
function chart(id, { x, series, format, kind = "line", band, zero = true, notes = [], rows, columns }) {
  const box = $(id), plot = el("div");
  const legend = series.length > 1 && el("div", { className: "legend" }, ...series.map(s =>
    el("span", {}, el("i", { style: `background:${s.color}` }), s.name)));
  box.replaceChildren(...(legend ? [legend] : []), plot, asTable(columns || ["Month", ...series.map(s => s.name)],
    rows || x.map((m, i) => [month(m), ...series.map(s => s.values[i] == null ? "–" : format(s.values[i]))])));
  let active = -1;
  function draw() {
    const W = plot.clientWidth; if (!W) return;
    const H = 260, L = 52, R = kind === "line" ? 56 : 12, T = 22, B = 26, n = x.length;
    const tops = kind === "stack" ? x.map((_, i) => series.reduce((a, s) => a + s.values[i], 0))
      : series.flatMap(s => s.values).concat(band ? band.high : []).filter(v => v != null);
    const lowest = zero ? 0 : Math.min(...tops), span = Math.max(...tops) - lowest;
    const step = [1, 2, 2.5, 5, 10].map(m => m * 10 ** Math.floor(Math.log10(span / 4))).find(s => span / s <= 5);
    const lo = Math.floor(lowest / step) * step, hi = Math.ceil(Math.max(...tops) / step) * step;
    const slot = (W - L - R) / (kind === "stack" ? n : n - 1);
    const X = i => L + slot * (kind === "stack" ? i + .5 : i), Y = v => T + (H - T - B) * (1 - (v - lo) / (hi - lo));
    const g = svg("svg", { viewBox: `0 0 ${W} ${H}`, height: H, tabindex: 0, role: "img",
      "aria-label": `Chart of ${series.map(s => s.name).join(", ")} by month. Use the arrow keys to read values.` });
    for (let v = lo; v <= hi + step / 2; v += step) {
      g.append(svg("line", { x1: L, x2: W - R, y1: Y(v), y2: Y(v), stroke: v === lo ? "var(--axis)" : "var(--grid)" }),
        svg("text", { x: L - 8, y: Y(v) + 4, "text-anchor": "end" }, format(v).replace(/\.00?(?=[M%]|$)/, "").replace(/(\.\d)0(?=M)/, "$1")));
    }
    const every = Math.ceil(n / Math.max(2, Math.floor((W - L - R) / 78)));
    x.forEach((m, i) => { if (i % every === 0) g.append(svg("text", { x: X(i), y: H - 6, "text-anchor": "middle" }, month(m))); });
    if (band) {
      const ids = x.map((_, i) => i).filter(i => band.high[i] != null);
      g.append(svg("path", { fill: "var(--s1)", opacity: .14, d: "M" + ids.map(i => `${X(i)},${Y(band.high[i])}`).join("L")
        + "L" + ids.reverse().map(i => `${X(i)},${Y(band.low[i])}`).join("L") + "Z" }));
    }
    const cursor = g.appendChild(svg("line", { y1: T, y2: H - B, stroke: "var(--axis)", visibility: "hidden" }));
    if (kind === "stack") {
      const w = Math.min(24, slot * .68);
      x.forEach((_, i) => {
        let base = 0;
        series.forEach((s, k) => {
          const y0 = Y(base), y1 = Y(base += s.values[i]), last = k === series.length - 1, h = Math.max(0, y0 - y1 - (last ? 0 : 2));
          const r = last ? Math.min(4, h) : 0, a = X(i) - w / 2, b = a + w, top = y0 - h;
          g.append(svg("path", { fill: s.color, d: `M${a},${y0}V${top + r}Q${a},${top} ${a + r},${top}H${b - r}Q${b},${top} ${b},${top + r}V${y0}Z` }));
        });
      });
    } else series.forEach(s => {
      const pts = s.values.map((v, i) => v == null ? null : [X(i), Y(v)]).filter(Boolean), end = pts[pts.length - 1];
      g.append(svg("path", { fill: "none", stroke: s.color, "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round",
        "stroke-dasharray": s.dash ? "2 5" : "none", d: "M" + pts.map(p => p.join()).join("L") }),
      svg("circle", { cx: end[0], cy: end[1], r: 4, fill: s.color, stroke: "var(--card)", "stroke-width": 2 }));
      if (s.label !== false) g.append(svg("text", { class: "strong", ...(s.above ? { x: end[0], y: end[1] - 12, "text-anchor": "middle" } : { x: end[0] + 9, y: end[1] + 4 }) },
        format(s.values.filter(v => v != null).pop())));
    });
    for (const note of W < 560 ? [] : notes) {
      const i = x.indexOf(note.x);
      g.append(svg("text", { x: X(i), y: Y(note.y) - 10, "text-anchor": "middle" }, note.text));
    }
    const dots = series.map(s => g.appendChild(svg("circle", { r: 4, fill: s.color, stroke: "var(--card)", "stroke-width": 2, visibility: "hidden" })));
    function show(i, cx, cy) {
      active = i;
      const on = i >= 0;
      cursor.setAttribute("visibility", on && kind === "line" ? "visible" : "hidden");
      if (on) { cursor.setAttribute("x1", X(i)); cursor.setAttribute("x2", X(i)); }
      dots.forEach((d, k) => {
        const v = on && kind === "line" ? series[k].values[i] : null;
        d.setAttribute("visibility", v == null ? "hidden" : "visible");
        if (v != null) { d.setAttribute("cx", X(i)); d.setAttribute("cy", Y(v)); }
      });
      if (!on) return tip();
      const lines = series.filter(s => s.values[i] != null).map(s => `${s.name}: ${format(s.values[i])}`);
      if (kind === "stack") lines.push(`Total: ${format(tops[i])}`);
      if (band && band.high[i] != null && band.high[i] !== band.low[i]) lines.push(`Range: ${format(band.low[i])} to ${format(band.high[i])}`);
      const r = g.getBoundingClientRect();
      tip([month(x[i]), ...lines].join("\n"), cx ?? r.left + X(i), cy ?? r.top + T);
    }
    g.onpointermove = e => {
      const p = e.clientX - g.getBoundingClientRect().left - L;
      show(Math.max(0, Math.min(n - 1, kind === "stack" ? Math.floor(p / slot) : Math.round(p / slot))), e.clientX, e.clientY);
    };
    g.onpointerleave = g.onblur = () => show(-1);
    g.onkeydown = e => {
      const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (move) { e.preventDefault(); show(Math.max(0, Math.min(n - 1, active < 0 ? n - 1 : active + move))); }
      if (e.key === "Escape") show(-1);
    };
    plot.replaceChildren(g);
  }
  new ResizeObserver(draw).observe(plot);
}

// ---------------------------------------------------------------- summary
function summary() {
  const { actual, forecast, growth_pct, test_error_pct } = D.trend;
  const now = actual[actual.length - 1], ago = actual[actual.length - 13], next = forecast[0];
  const u = D.unit[D.unit.length - 1], u0 = D.unit[D.unit.length - 13];
  const saved = D.savings.reduce((a, s) => a + s.usd, 0);
  $("headline").textContent = `Cloud cost is up ${Math.round(100 * (now.value / ago.value - 1))}% in a year. Up to ${money(saved)} a year could be saved.`;
  $("lead").textContent = `Growth in customers explains most of the increase. Discounts we don't use, idle resources and an invoice paid twice explain where money is lost.`;
  $("tiles").replaceChildren(
    tile("Cloud cost, November", money(now.value), `${change(ago.value, now.value)} from November 2025`),
    tile("Possible savings per year", money(saved), "Up to, for cloud and software together"),
    tile("Paid twice, to claim back", money(D.duplicate), "One AWS invoice, November 2025"),
    tile("Forecast, December", money(next.value), `Likely between ${money(next.low)} and ${money(next.high)}`));
  document.querySelector("[data-t=growth]").textContent = growth_pct.toFixed(0);
  const x = [...actual, ...forecast].map(r => r.month), a = actual.length;
  chart("c-trend", {
    x, format: money, band: { high: x.map((_, i) => i < a - 1 ? null : i === a - 1 ? now.value : forecast[i - a].high), low: x.map((_, i) => i < a - 1 ? null : i === a - 1 ? now.value : forecast[i - a].low) },
    series: [{ name: "Actual", color: "var(--s1)", above: true, values: x.map((_, i) => i < a ? actual[i].value : null) },
      { name: "Forecast", color: "var(--s1)", dash: true, values: x.map((_, i) => i < a - 1 ? null : i === a - 1 ? now.value : forecast[i - a].value) }],
    notes: actual.filter(r => r.one_off > 0).map(r => ({ x: r.month, y: r.value, text: "One-off job" })),
    columns: ["Month", "Cost", "Type", "Range"],
    rows: [...actual.map(r => [month(r.month), money(r.value), "Actual", "–"]), ...forecast.map(r => [month(r.month), money(r.value), "Forecast", `${money(r.low)} to ${money(r.high)}`])],
  });
  $("c-trend").querySelector(".legend").replaceChildren(el("span", {}, "Solid line: actual"), el("span", {}, "Dotted line: forecast with likely range"));
  $("trend-note").textContent = `The peaks in March and September 2026 are one-off jobs. The forecast continues the growth trend without them. When tested on the last three months, it was wrong by ${test_error_pct}% on average.`;

  const b = D.bridge, total = b.end - b.start;
  $("bridge-title").textContent = `${Math.round(100 * b.usage / total)}% of the increase comes from using more`;
  bars("c-bridge", [{ name: "More usage", value: b.usage }, { name: "Higher average price", value: b.price }, { name: "Unused commitments", value: b.unused }], v => "+" + money(v));
  $("c-bridge").append(el("p", { className: "note" }, `Total change: +${money(total)} a month. Customer projects grew ${Math.round(100 * (u.projects / u0.projects - 1))}% over the same time, so cost per project went from $${u0.usd.toFixed(2)} to $${u.usd.toFixed(2)}. The average price rose because fewer servers get a discount.`),
    el("p", { className: "note" }, `Unused commitments already cost about ${full(b.unused_before)} a month in November 2025. They cost ${full(b.unused_now)} a month now, so the change over the year is small even though the waste is not.`));

  $("savings").replaceChildren(...D.savings.map(s => el("div", { className: "save" },
    el("strong", {}, s.title), el("span", { className: "usd" }, full(s.usd)),
    el("p", { className: "act" }, `Next step: ${s.next}.`),
    el("p", {}, `${s.owner}. Confidence: ${s.confidence.toLowerCase()}. ${s.how}`))));

  const label = { "duplicate invoice": "Paid twice", overbilled: "Billed too much", "missing invoice": "No invoice received" };
  $("claims").replaceChildren(table(["Invoice", "Problem", "Difference"], D.claims.map(c => [`${c.provider}, ${month(c.month)}`, label[c.result] || c.result, full(Math.abs(c.difference_usd))]), [2]),
    el("p", { className: "note" }, "The missing invoice is not a saving. Expect that cost to arrive later."));
  $("renewals-title").textContent += `, as of ${day(D.as_of)}`;
  $("renewals").replaceChildren(table(["Contract", "Per year", "Decide by"], D.renewals.map(r => [r.vendor + (r.auto_renew === "t" ? " (renews by itself)" : ""), full(r.annual_value_usd),
    r.days_left_to_cancel < 0 ? el("span", { className: "late" }, `${day(r.cancel_by_date)}. ${r.auto_renew === "t" ? `Notice date missed, renews ${day(r.end_date)}` : "Overdue, decide now"}`) : day(r.cancel_by_date)]), [1]),
    el("p", { className: "note" }, "Dates are counted from 26 December 2026, the last day of data."));
}

// ---------------------------------------------------------------- details
function details() {
  const pivot = (rows, key, value) => {
    const x = [...new Set(rows.map(r => r.month))], names = [...new Set(rows.map(r => r[key]))];
    return { x, series: names.map((name, i) => ({ name, color: COLORS[i], values: x.map(m => rows.find(r => r.month === m && r[key] === name)?.[value] ?? null) })) };
  };
  const providers = pivot(D.providers, "provider", "cost_usd");
  providers.series.sort((a, b) => b.values.at(-1) - a.values.at(-1)).forEach((s, i) => s.color = COLORS[i]);
  const share = providers.series[0].values.at(-1) / providers.series.reduce((a, s) => a + s.values.at(-1), 0);
  $("c-providers").parentNode.querySelector("h2").textContent = `${providers.series[0].name} is ${Math.round(100 * share)}% of the cloud bill`;
  chart("c-providers", { ...providers, kind: "stack", format: money });
  $("team-title").textContent = `${Math.round(D.untagged.pct)}% of cloud cost has no owner`;
  bars("c-teams", D.teams.map(t => ({ name: teamName(t.team), value: t.cost_usd, color: t.team === "untagged" ? "var(--s2)" : "var(--s1)" })));
  bars("c-seats", D.seats.map(s => ({ name: s.vendor, value: s.usd, tip: `${s.vendor}\n${s.seats_active} of ${s.seats_paid} seats used\nRenews ${day(s.renewal_date)}` })));
  $("c-seats").append(asTable(["Tool", "Paid", "Used", "Unused cost"], D.seats.map(s => [s.vendor, s.seats_paid, s.seats_active, full(s.usd)])));
  const dollars = v => "$" + v.toFixed(2), pct = v => v.toFixed(0) + "%";
  chart("c-unit", { x: D.unit.map(r => r.month), zero: false, format: dollars, series: [{ name: "Cost per project", color: "var(--s1)", values: D.unit.map(r => r.usd) }],
    notes: [{ x: "2026-03-01", y: D.unit.find(r => r.month === "2026-03-01").usd, text: "One-off job" }] });
  $("c-unit").append(el("p", { className: "note" }, "This axis does not start at zero, so small changes are visible."));
  chart("c-coverage", { ...pivot(D.coverage, "name", "coverage_pct"), format: pct });
  $("c-coverage").append(el("p", { className: "note" }, "The dip in May 2026 is a Savings Plan that ended on 30 April. A new one started on 15 June."));
  const util = pivot(D.coverage, "name", "utilization_pct");
  util.series[0].label = false;   // the two AWS lines end at the same value
  chart("c-util", { ...util, format: pct });
}

// ------------------------------------------------------------------ FOCUS
const FIELDS = ["BilledCost", "EffectiveCost", "ListCost", "BillingCurrency", "ServiceName", "ServiceCategory", "ProviderName", "ChargeCategory",
  "ChargePeriodStart", "CommitmentDiscountId", "CommitmentDiscountName", "CommitmentDiscountStatus"];
const REQUIRED = ["BilledCost", "EffectiveCost", "BillingCurrency", "ServiceName", "ServiceCategory", "ChargePeriodStart"];

// CSV reader that handles quotes, commas and line breaks inside fields.
function* csvRows(text) {
  let row = [], i = text.charCodeAt(0) === 0xFEFF ? 1 : 0;
  while (i < text.length) {
    let value;
    if (text[i] === '"') {
      let start = ++i, out = "";
      for (;;) {
        const q = text.indexOf('"', i);
        if (q < 0) { out += text.slice(start); i = text.length; break; }
        if (text[q + 1] === '"') { out += text.slice(start, q + 1); i = start = q + 2; continue; }
        out += text.slice(start, q); i = q + 1; break;
      }
      value = out;
    } else {
      const start = i;
      while (i < text.length && text[i] !== "," && text[i] !== "\n" && text[i] !== "\r") i++;
      value = text.slice(start, i);
    }
    row.push(value);
    if (text[i] === ",") { i++; if (i >= text.length) row.push(""); else continue; }
    if (text[i] === "\r") i++;
    if (text[i] === "\n") i++;
    if (row.length > 1 || row[0] !== "") yield row;
    row = [];
  }
}
function readFocus(text) {
  const rows = csvRows(text), head = (rows.next().value || []).map(h => h.trim());
  const at = Object.fromEntries(FIELDS.map(f => [f, head.indexOf(f)]));
  const missing = REQUIRED.filter(f => at[f] < 0);
  if (missing.length) throw new Error(`This doesn't look like a FOCUS file. Missing columns: ${missing.join(", ")}.`);
  const all = new Map();
  let bad = 0;
  for (const r of rows) {
    const get = f => { const v = at[f] < 0 ? "" : (r[at[f]] ?? "").trim(); return v === "NULL" || v === "null" ? "" : v; };
    const num = f => get(f) === "" ? 0 : Number(get(f));
    const billed = num("BilledCost"), effective = num("EffectiveCost"), list = num("ListCost");
    if (![billed, effective, list].every(Number.isFinite)) { bad++; continue; }
    const currency = get("BillingCurrency") || "Unknown";
    if (!all.has(currency)) all.set(currency, { currency, rows: 0, billed: 0, effective: 0, list: 0, usage: 0, from: "", to: "", providers: new Set(), category: new Map(), service: new Map(), commit: new Map() });
    const s = all.get(currency), add = (m, k, v) => m.set(k, (m.get(k) || 0) + v), d = get("ChargePeriodStart").slice(0, 10);
    s.rows++; s.billed += billed; s.effective += effective;
    if ((get("ChargeCategory") || "Usage") === "Usage") { s.list += list; s.usage += effective; }
    if (d && (!s.from || d < s.from)) s.from = d;
    if (d > s.to) s.to = d;
    if (get("ProviderName")) s.providers.add(get("ProviderName"));
    add(s.category, get("ServiceCategory") || "Not set", effective); add(s.service, get("ServiceName") || "Not set", effective);
    const id = get("CommitmentDiscountId"), status = get("CommitmentDiscountStatus");
    if (id && status) {
      if (!s.commit.has(id)) s.commit.set(id, { name: get("CommitmentDiscountName") || id, Used: 0, Unused: 0 });
      const c = s.commit.get(id);
      if (status in c) c[status] += effective;
    }
  }
  if (!all.size) throw new Error("This file has the right columns but no rows with costs.");
  const main = [...all.values()].sort((a, b) => b.rows - a.rows)[0];
  return { ...main, hasList: at.ListCost >= 0, bad, others: [...all.keys()].filter(c => c !== main.currency) };
}
function showFocus(name, s) {
  const m = v => money(v, s.currency), top = (map, n) => {
    const list = [...map].sort((a, b) => b[1] - a[1]), rest = list.slice(n).reduce((a, r) => a + r[1], 0);
    return [...list.slice(0, n).map(([k, v]) => ({ name: k, value: v })), ...(Math.abs(rest) > .005 ? [{ name: "Other", value: rest, color: "var(--mute)" }] : [])];
  };
  $("focus-name").textContent = name;
  $("focus-meta").textContent = `${s.rows.toLocaleString("en-US")} ${s.rows === 1 ? "row" : "rows"}, ${s.from} to ${s.to}.${s.providers.size ? ` ${[...s.providers].join(", ")}.` : ""}`
    + (s.others.length ? ` Shown in ${s.currency} only. Rows in ${s.others.join(", ")} are left out.` : "") + (s.bad ? ` ${s.bad} rows with unreadable costs were skipped.` : "");
  const saved = s.list - s.usage;
  $("focus-tiles").replaceChildren(
    tile("Billed cost", m(s.billed), "What the invoices say"),
    tile("Effective cost", m(s.effective), Math.abs(s.billed - s.effective) < .005 ? "There were no upfront payments to spread this month" : "With prepaid fees spread over time"),
    ...(s.hasList && s.list > 0 ? [tile("List cost of usage", m(s.list), "The same usage at full price"),
      tile("Net saving from discounts", m(saved), `${(100 * saved / s.list).toFixed(1)}% below full price, after unused commitments`)] : []));
  bars("c-fcat", top(s.category, 10), m); bars("c-fsvc", top(s.service, 10), m);
  const c = [...s.commit.values()].sort((a, b) => b.Unused - a.Unused);
  $("focus-commit").replaceChildren(c.length ? table(["Commitment", "Used", "Unused", "Used %"], c.slice(0, 15).map(r => [r.name, m(r.Used), m(r.Unused), r.Used + r.Unused > 0 ? (100 * r.Used / (r.Used + r.Unused)).toFixed(0) + "%" : "–"]), [1, 2, 3])
    : el("p", { className: "note" }, "This file has no commitment discounts."));
}
let sample;
async function loadSample() {
  try {
    if (!sample) {
      const reply = await fetch("focus-sample.csv");
      if (!reply.ok) throw new Error();
      sample = readFocus(await reply.text());
    }
    $("focus-error").hidden = $("focus-reset").hidden = true;
    showFocus("Sample: Northwind Cloud, November 2026", sample);
  } catch { fail("The sample could not be loaded. Reload the page to try again."); }
}
const fail = text => { $("focus-error").textContent = text; $("focus-error").hidden = false; };
function focus() {
  $("focus-file").onchange = async e => {
    const file = e.target.files[0]; e.target.value = "";
    if (!file) return;
    if (file.size > 150e6) return fail("This file is larger than 150 MB. Try one month or one account.");
    try { const s = readFocus(await file.text()); $("focus-error").hidden = true; $("focus-reset").hidden = false; showFocus(file.name, s); }
    catch (error) { fail(error.message); }
  };
  $("focus-reset").onclick = loadSample;
  const v = D.focus.validation;
  $("focus-check").replaceChildren(
    el("p", {}, `The sample file passes ${v.passed} automatic checks of FOCUS 1.2. ${v.failed} fail and ${v.skipped} were skipped, because they don't apply or the tool can't test them.`),
    el("p", {}, `The ${v.failed} failures come from two rules that appear to be wrong in the tool. One expects a commitment to be "Active" or "Expired", while the standard says "Used" or "Unused". The other expects every invoice number to be empty.`),
    el("p", { className: "note" }, `${v.tool}, rule set ${v.rules}, run on ${day(v.date)}. This is a self-check, not a certification. It covers the sample, not files you open here.`));
}

// -------------------------------------------------------------- questions
function questions() {
  const words = c => { const t = c.replace(/_usd$/, "").replace(/_pct$/, " %").replace(/_/g, " "); return t[0].toUpperCase() + t.slice(1); };
  const show = (v, c) => v == null ? "–" : c === "team" ? teamName(v) : v === "t" ? "Yes" : v === "f" ? "No" : /^\d{4}-\d\d-\d\d$/.test(v) ? (c === "month" || c === "invoice_month" ? month(v) : day(v))
    : /_usd$/.test(c) ? "$" + Number(v).toLocaleString("en-US", { maximumFractionDigits: c.includes("per_project") ? 2 : 0, minimumFractionDigits: c.includes("per_project") ? 2 : 0 }) : /_pct$/.test(c) ? v + "%" : /^\d+$/.test(v) ? Number(v).toLocaleString("en-US") : v;
  const open = n => {
    const q = D.questions[n], c = q.result.columns;
    [...$("q-list").children].forEach((b, i) => b.setAttribute("aria-pressed", i === n));
    $("q-out").replaceChildren(el("h2", {}, q.q), el("p", { className: "answer" }, q.a),
      table(c.map(words), q.result.rows.map(r => r.map((v, i) => show(v, c[i]))), c.map((_, i) => i).filter(i => /_usd$|_pct$|seats|days|projects|times/.test(c[i]))),
      el("details", {}, el("summary", {}, "Show the SQL"), el("pre", {}, q.sql)));
  };
  $("q-list").replaceChildren(...D.questions.map((q, i) => el("button", { type: "button", onclick: () => open(i) }, q.q)));
  open(0);
}

// ------------------------------------------------------------- navigation
const pages = { summary, details, focus, ask: questions, next() {} }, ready = new Set();
function go() {
  const id = location.hash.slice(1) in pages ? location.hash.slice(1) : "summary";
  for (const p in pages) $(p).hidden = p !== id;
  document.querySelectorAll("nav a").forEach(a => a.hash === "#" + id ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  if (!ready.has(id)) { ready.add(id); pages[id](); if (id === "focus") loadSample(); }
  tip(); scrollTo(0, 0);
}
addEventListener("hashchange", go);
go();
