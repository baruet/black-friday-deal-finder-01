// HTML for the list and the deal page. Every value from the data is escaped
// before it goes into the page, and every price shown is computed from the
// deal's own sale and usual prices, so the numbers always add up.

import { CHECKED_AT, categories, deals, sameProduct, stores } from "./data.js";
import { SIGNAL_LABEL, checkedLabel, percentOff, saved, usd } from "./signals.js";
import { applyFilters, sortDeals } from "./filters.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function option(value, label, selected) {
  return `<option value="${escape(value)}"${value === selected ? " selected" : ""}>${escape(label)}</option>`;
}

export function filterBar(f) {
  return `<form id="filters" action="#/" method="get">
  <label>Search <input id="q" name="q" type="search" value="${escape(f.q)}" placeholder="Product, store or category"></label>
  <label>Category <select id="category" name="category">${option("All", "All categories", f.category)}${categories
    .map((c) => option(c, c, f.category))
    .join("")}</select></label>
  <label>Store <select id="store" name="store">${option("All", "All stores", f.store)}${stores
    .map((s) => option(s, s, f.store))
    .join("")}</select></label>
  <label>Discount <select id="minOff" name="minOff">${[0, 20, 30, 40, 50]
    .map((n) => option(String(n), n === 0 ? "Any discount" : n + "% off or more", String(f.minOff)))
    .join("")}</select></label>
  <label>Verdict <select id="signal" name="signal">${option("All", "Any verdict", f.signal)}${Object.entries(SIGNAL_LABEL)
    .map(([v, l]) => option(v, l, f.signal))
    .join("")}</select></label>
  <label>Sort <select id="sort" name="sort">${option("best", "Best deals first", f.sort)}${option("discount", "Biggest discount", f.sort)}${option(
    "saving",
    "Biggest saving",
    f.sort,
  )}${option("price-low", "Lowest price", f.sort)}${option("price-high", "Highest price", f.sort)}</select></label>
</form>`;
}

function dealCard(d) {
  const off = percentOff(d);
  return `<article class="card signal-${escape(d.signal)}">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="price"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s> <span class="off">-${off}%</span></p>
  <p class="save">Save ${usd(saved(d))}</p>
  <p class="verdict"><span class="badge">${escape(SIGNAL_LABEL[d.signal])}</span> ${escape(d.evidence)}</p>
  ${d.note ? `<p class="note">${escape(d.note)}</p>` : ""}
  <p class="meta">Checked ${checkedLabel(d.checked)}</p>
  <p class="actions"><a class="go" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
</article>`;
}

export function listPage(f) {
  const shown = sortDeals(applyFilters(deals, f), f.sort);
  const cards = shown.map(dealCard).join("\n");
  const active = [f.q ? `matching “${f.q}”` : "", f.category !== "All" ? f.category : "", f.store !== "All" ? f.store : "", f.minOff ? `${f.minOff}% off or more` : "", f.signal !== "All" ? SIGNAL_LABEL[f.signal] : ""]
    .filter(Boolean)
    .join(" · ");
  return `<section class="stats" aria-label="Deal counts">
  <div><strong>${deals.length}</strong> deals checked</div>
  <div><strong>${stores.length}</strong> stores</div>
  <div><strong>${categories.length}</strong> categories</div>
  <div><strong>${deals.filter((d) => d.signal === "new-low").length}</strong> new lows</div>
</section>
<h1>Black Friday &amp; Cyber Monday deals</h1>
<p class="lede">Real deals, checked one by one on 27 Nov 2026. Every price below was read from the source named on its card &mdash; never guessed, never carried over from an old sale.</p>
${filterBar(f)}
<p class="count" role="status">Showing <strong>${shown.length}</strong> of ${deals.length} deals${active ? ` &mdash; ${escape(active)}` : ""}</p>
<div class="grid">${cards || `<p class="empty">No deal matches those filters. <a href="#/">Clear the filters</a>.</p>`}</div>`;
}

export function dealPage(d) {
  const off = percentOff(d);
  const others = sameProduct(d).filter((x) => x.id !== d.id);
  const compare =
    others.length === 0
      ? ""
      : `<section class="compare"><h2>Same product, other stores</h2>
<table><thead><tr><th>Store</th><th>Price</th><th>Usual</th><th>Off</th><th></th></tr></thead><tbody>
${others
  .map(
    (o) =>
      `<tr><td>${escape(o.store)}</td><td><strong>${usd(o.price)}</strong></td><td><s>${usd(o.was)}</s></td><td>-${percentOff(o)}%</td><td><a href="${escape(o.url)}" rel="noopener">View &rarr;</a></td></tr>`,
  )
  .join("\n")}
</tbody></table>
<p class="compare-note">Best price for this product: <strong>${usd(Math.min(...sameProduct(d).map((x) => x.price)))}</strong> at ${escape(
    sameProduct(d).reduce((best, x) => (x.price < best.price ? x : best)).store,
  )}.</p></section>`;
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail signal-${escape(d.signal)}">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="price big"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s> <span class="off">-${off}%</span></p>
  <p class="save">You save ${usd(saved(d))} (${off}% off the usual price).</p>
  <p class="verdict"><span class="badge">${escape(SIGNAL_LABEL[d.signal])}</span> ${escape(d.evidence)}</p>
  ${d.note ? `<p class="note">${escape(d.note)}</p>` : ""}
  <dl class="facts">
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Price checked</dt><dd>${checkedLabel(d.checked)}</dd>
    <dt>Price read in</dt><dd>${escape(d.source)}</dd>
    <dt>Sale window</dt><dd>Black Friday Week, 19&ndash;30 Nov 2026 (Cyber Monday 30 Nov)</dd>
  </dl>
  <p class="actions"><a class="go" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
</article>
${compare}`;
}

export function updateList(f) {
  const shown = sortDeals(applyFilters(deals, f), f.sort);
  const count = document.querySelector(".count");
  const grid = document.querySelector(".grid");
  if (!count || !grid) return;
  const active = [f.q ? `matching “${f.q}”` : "", f.category !== "All" ? f.category : "", f.store !== "All" ? f.store : "", f.minOff ? `${f.minOff}% off or more` : "", f.signal !== "All" ? SIGNAL_LABEL[f.signal] : ""]
    .filter(Boolean)
    .join(" · ");
  count.innerHTML = `Showing <strong>${shown.length}</strong> of ${deals.length} deals${active ? ` &mdash; ${escape(active)}` : ""}`;
  grid.innerHTML = shown.map(dealCard).join("\n") || `<p class="empty">No deal matches those filters. <a href="#/">Clear the filters</a>.</p>`;
}

export function missingPage() {
  return `<h1>Deal not found</h1><p>There is no deal at this address. <a href="#/">See all ${deals.length} deals</a>.</p>`;
}

export { CHECKED_AT };
