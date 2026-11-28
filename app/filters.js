// Filtering and sorting for the deal list. Every filter is a pure function
// over the deals, so the list, the count and the URL state always agree.

import { SIGNAL_RANK, percentOff } from "./signals.js";

export function blankFilters() {
  return { q: "", category: "All", store: "All", minOff: 0, signal: "All", sort: "best" };
}

export function applyFilters(deals, f) {
  const q = f.q.trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    if (f.category !== "All" && d.category !== f.category) return false;
    if (f.store !== "All" && d.store !== f.store) return false;
    if (f.signal !== "All" && d.signal !== f.signal) return false;
    if (percentOff(d) < f.minOff) return false;
    return true;
  });
}

export function sortDeals(shown, sort) {
  const list = [...shown];
  if (sort === "discount") return list.sort((a, b) => percentOff(b) - percentOff(a) || a.price - b.price);
  if (sort === "saving") return list.sort((a, b) => b.was - b.price - (a.was - a.price));
  if (sort === "price-low") return list.sort((a, b) => a.price - b.price);
  if (sort === "price-high") return list.sort((a, b) => b.price - a.price);
  // best: the honest verdict first, then the deepest cut, then the cheapest.
  return list.sort(
    (a, b) => SIGNAL_RANK[a.signal] - SIGNAL_RANK[b.signal] || percentOff(b) - percentOff(a) || a.price - b.price,
  );
}

export function toHash(f) {
  const parts = [];
  if (f.q) parts.push("q=" + encodeURIComponent(f.q));
  if (f.category !== "All") parts.push("category=" + encodeURIComponent(f.category));
  if (f.store !== "All") parts.push("store=" + encodeURIComponent(f.store));
  if (f.minOff) parts.push("minOff=" + f.minOff);
  if (f.signal !== "All") parts.push("signal=" + encodeURIComponent(f.signal));
  if (f.sort !== "best") parts.push("sort=" + encodeURIComponent(f.sort));
  return "#/" + (parts.length ? "?" + parts.join("&") : "");
}

export function fromHash(hash) {
  const f = blankFilters();
  const query = (hash.match(/^#\/\?(.+)$/) || [])[1];
  if (!query) return f;
  for (const pair of query.split("&")) {
    const [key, value] = pair.split("=");
    if (!key || value === undefined) continue;
    const v = decodeURIComponent(value);
    if (key === "q") f.q = v;
    if (key === "category") f.category = v;
    if (key === "store") f.store = v;
    if (key === "minOff") f.minOff = Number(v) || 0;
    if (key === "signal") f.signal = v;
    if (key === "sort") f.sort = v;
  }
  return f;
}
