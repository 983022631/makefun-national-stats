import { overviewView, populationView, economyView, geographyView, provincesView, sourcesView } from "./views.js";

const app = document.getElementById("app");
const state = { metric: "pop", mode: "level", q: "", region: "All", sort: "pop" };

function route() {
  const hash = location.hash || "#/";
  if (hash.startsWith("#/population")) app.innerHTML = populationView(state);
  else if (hash.startsWith("#/economy")) app.innerHTML = economyView(state);
  else if (hash.startsWith("#/geography")) app.innerHTML = geographyView();
  else if (hash.startsWith("#/provinces")) app.innerHTML = provincesView(state);
  else if (hash.startsWith("#/sources")) app.innerHTML = sourcesView();
  else app.innerHTML = overviewView();
  document.querySelectorAll(".nav a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === hash));
  wire();
  window.scrollTo(0, 0);
}
function wire() {
  app.querySelectorAll("[data-metric]").forEach((b) => b.addEventListener("click", () => { state.metric = b.dataset.metric; route(); }));
  app.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => { state.mode = b.dataset.mode; route(); }));
  const form = app.querySelector("#prov-controls");
  if (form) {
    form.addEventListener("submit", (e) => e.preventDefault());
    const q = app.querySelector("#q");
    q.addEventListener("input", () => { state.q = q.value; const pos = q.selectionStart; route(); const nq = app.querySelector("#q"); nq.focus(); nq.setSelectionRange(pos, pos); });
    app.querySelector("#region").addEventListener("change", (e) => { state.region = e.target.value; route(); });
    app.querySelector("#sort").addEventListener("change", (e) => { state.sort = e.target.value; route(); });
  }
}
window.addEventListener("hashchange", route);
route();
