// Wiring: hash routes, live filtering, and the screenshot hook.
//   #/                 the deal list (filters live in the hash query)
//   #/deal/<id>        one deal, with its cross-store comparison
// Typing or changing a filter updates only the grid and the count, so the
// search box never loses focus. window.__shotReady is false while a page
// renders and true once it is on screen, so a screenshot script knows when
// to capture.

import { deals } from "./data.js";
import { blankFilters, fromHash, toHash } from "./filters.js";
import { dealPage, listPage, missingPage, updateList } from "./render.js";

const app = document.getElementById("app");

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Bargain Bell`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    const f = fromHash(location.hash);
    document.title = "Bargain Bell — Black Friday & Cyber Monday deals";
    app.innerHTML = listPage(f);
    wireFilters(f);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireFilters(f) {
  const form = document.getElementById("filters");
  if (!form) return;
  form.addEventListener("submit", (event) => event.preventDefault());
  const read = () => {
    const next = blankFilters();
    next.q = form.querySelector("#q").value;
    next.category = form.querySelector("#category").value;
    next.store = form.querySelector("#store").value;
    next.minOff = Number(form.querySelector("#minOff").value) || 0;
    next.signal = form.querySelector("#signal").value;
    next.sort = form.querySelector("#sort").value;
    return next;
  };
  const apply = () => {
    const next = read();
    history.replaceState(null, "", toHash(next));
    updateList(next);
  };
  form.querySelector("#q").addEventListener("input", apply);
  for (const select of form.querySelectorAll("select")) select.addEventListener("change", apply);
}

window.addEventListener("hashchange", render);
render();
