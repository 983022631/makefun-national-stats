import { HEADLINE, POP_YEARS, GDP_YEARS, PROVINCES, SOURCES, fmtPop, fmtFull } from "./data.js";
import { lineChart, barChart, donut, hBars } from "./charts.js";

function cards() {
  return HEADLINE.map((h) => `<article class="card"><h3>${h.label}</h3><p class="big">${h.value}</p><p>${h.note}</p><p class="src">Source: ${h.source}</p></article>`).join("");
}
export function overviewView() {
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 6);
  return `<section class="hero"><p class="kicker">National statistics · China</p>
<h1>1.4 billion people, one clear picture.</h1>
<p class="lede">China's headline figures — population, economy, land and provinces — with every number dated and sourced. Start with the six figures below, then explore each section.</p>
<div class="cta"><a class="btn" href="#/population">Explore population</a><a class="btn ghost" href="#/provinces">Find a province</a></div></section>
<section class="grid">${cards()}</section>
<section class="panel"><h2>Population is now falling</h2><p>Year-end population peaked in this series at 1,412.60 million in 2021 and fell to 1,404.89 million by the end of 2025 — births (7.92m) no longer cover deaths (11.31m).</p>
${lineChart(POP_YEARS, "pop", { color: "#c2410c", title: "Population by year", fmt: (v) => v.toFixed(0) })}
<p class="src">Source: NBS Statistical Communiqués 2021–2025. <a href="#/population">Full population section →</a></p></section>
<section class="panel"><h2>Where people live</h2><p>The six most populous province-level divisions held 552.7 million people at the 2020 census — two in five of the mainland total.</p>
${hBars(top, { fmt: fmtPop })}
<p class="src">Source: Seventh National Population Census, 1 Nov 2020. <a href="#/provinces">Search all provinces →</a></p></section>`;
}
export function populationView(state) {
  const metric = state.metric || "pop";
  const chart = metric === "births"
    ? barChart(POP_YEARS, "births", { color: "#0f766e", title: "Births by year", fmt: (v) => v.toFixed(1) })
    : lineChart(POP_YEARS, "pop", { color: "#c2410c", title: "Population by year", fmt: (v) => v.toFixed(0) });
  const rows = POP_YEARS.map((r) => `<tr><td>${r.year}</td><td>${r.pop.toFixed(2)}</td><td>${r.births.toFixed(2)}</td><td>${r.deaths.toFixed(2)}</td><td>${(r.births - r.deaths).toFixed(2)}</td><td>${r.urban.toFixed(2)}%</td></tr>`).join("");
  return `<h1>Population</h1><p class="lede">Mainland China counted 1,404.89 million people at the end of 2025, down 3.39 million in one year. The population has fallen every year since 2021.</p>
<div class="controls" role="group" aria-label="Chart choice">
<button data-metric="pop" class="${metric === "pop" ? "on" : ""}">Population</button>
<button data-metric="births" class="${metric === "births" ? "on" : ""}">Births per year</button></div>
<section class="panel"><h2>${metric === "births" ? "Births, million per year" : "Year-end population, million"}</h2>${chart}
<p class="src">Source: NBS Statistical Communiqués 2021–2025.</p></section>
<section class="split"><div class="panel"><h2>City and countryside</h2>${donut(67.89)}<p>Two in three residents now live in urban areas. The urban share rose from 64.72% in 2021 to 67.89% in 2025.</p><p class="src">Source: NBS, end of 2025.</p></div>
<div class="panel"><h2>What changed in 2025</h2><ul class="facts"><li>Births fell to <strong>7.92 million</strong>, from 9.54 million in 2024.</li><li>Deaths rose to <strong>11.31 million</strong>.</li><li>Natural change: <strong>−3.39 million</strong> people in one year.</li><li>The 2020 census counted <strong>1,411,778,724</strong> mainland residents.</li></ul><p class="src">Sources: NBS Communiqué 2025; Seventh Census 2020.</p></div></section>
<section class="panel"><h2>The numbers, year by year</h2><div class="tablewrap"><table><thead><tr><th>Year</th><th>Population (m)</th><th>Births (m)</th><th>Deaths (m)</th><th>Natural change (m)</th><th>Urban share</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
}
export function economyView(state) {
  const mode = state.mode || "level";
  const chart = mode === "growth"
    ? barChart(GDP_YEARS, "growth", { color: "#b45309", title: "GDP growth by year", fmt: (v) => v.toFixed(1) + "%" })
    : barChart(GDP_YEARS, "gdp", { color: "#0f766e", title: "GDP by year", fmt: (v) => "¥" + v.toFixed(0) });
  const rows = GDP_YEARS.map((r) => `<tr><td>${r.year}</td><td>¥${r.gdp.toFixed(2)} trillion</td><td>+${r.growth.toFixed(1)}%</td></tr>`).join("");
  return `<h1>Economy</h1><p class="lede">China's GDP reached ¥134.81 trillion in 2024 on the final verified count — passing ¥130 trillion for the first time — and grew 5.0% that year.</p>
<div class="controls" role="group" aria-label="Chart choice">
<button data-mode="level" class="${mode === "level" ? "on" : ""}">GDP level</button>
<button data-mode="growth" class="${mode === "growth" ? "on" : ""}">Growth rate</button></div>
<section class="panel"><h2>${mode === "growth" ? "Real GDP growth, % per year" : "Nominal GDP, trillion yuan"}</h2>${chart}
<p class="src">Sources: NBS final verification for 2024; IMF series via FRED for the run of years.</p></section>
<section class="grid"><article class="card"><h3>2024 GDP (final)</h3><p class="big">¥134.81 tn</p><p>Revised down ¥101.8 billion from the preliminary ¥134.91 trillion.</p><p class="src">Source: NBS, 26 Dec 2025</p></article>
<article class="card"><h3>2024 growth</h3><p class="big">+5.0%</p><p>At constant prices, meeting the year's target of around 5%.</p><p class="src">Source: NBS Communiqué 2024</p></article>
<article class="card"><h3>Scale in context</h3><p class="big">2nd largest</p><p>China's economy passed ¥100 trillion in 2020 and ¥120 trillion in 2022.</p><p class="src">Source: NBS via SCIO, Jan 2023</p></article></section>
<section class="panel"><h2>GDP, year by year</h2><div class="tablewrap"><table><thead><tr><th>Year</th><th>Nominal GDP</th><th>Real growth</th></tr></thead><tbody>${rows}</tbody></table></div>
<p class="src">Levels: IMF nominal GDP series (millions of yuan) via FRED. Growth: NBS communiqués.</p></section>`;
}
export function geographyView() {
  return `<h1>Geography &amp; climate basics</h1><p class="lede">China covers about 9.6 million km² of land in East Asia, on the western shore of the Pacific — the third-largest country in the world by area.</p>
<section class="grid"><article class="card"><h3>Land area</h3><p class="big">≈ 9.6m km²</p><p>Official country-profile figure for total land area.</p><p class="src">Source: Central Government profile</p></article>
<article class="card"><h3>Capital</h3><p class="big">Beijing</p><p>21,893,095 permanent residents at the 2020 census.</p><p class="src">Source: Seventh Census, 2020</p></article>
<article class="card"><h3>People per km²</h3><p class="big">≈ 146</p><p>1,404.89 million people spread over ≈9.6 million km² (2025 population ÷ land area).</p><p class="src">Computed from NBS 2025 and land area</p></article></section>
<section class="panel"><h2>How the country is organised</h2><ul class="facts"><li><strong>31</strong> province-level divisions on the mainland: provinces, autonomous regions and the municipalities of Beijing, Tianjin, Shanghai and Chongqing.</li><li>The <strong>Hong Kong</strong> and <strong>Macao</strong> Special Administrative Regions sit outside the mainland census counts used on this site.</li><li>Two province-level divisions passed <strong>100 million</strong> residents in 2020: Guangdong and Shandong.</li><li>Three had fewer than <strong>10 million</strong> residents in 2020.</li></ul><p class="src">Source: NBS Seventh Census Communiqué (No. 3), 2021. <a href="#/provinces">Browse the provinces →</a></p></section>
<section class="panel"><h2>Reading the map in words</h2><p>Population concentrates in the east and south: the six largest divisions — Guangdong, Shandong, Henan, Jiangsu, Hebei and Hunan — together held about 40% of the mainland's people in 2020, while large western divisions such as Qinghai (5.92 million) hold far fewer people per square kilometre.</p><p class="src">Computed from Seventh Census provincial counts, 2020.</p></section>`;
}
export function provincesView(state) {
  const q = (state.q || "").toLowerCase();
  const region = state.region || "All";
  const sort = state.sort || "pop";
  let list = PROVINCES.filter((p) => (region === "All" || p.region === region) && (p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)));
  list = [...list].sort((a, b) => sort === "name" ? a.name.localeCompare(b.name) : b.pop - a.pop);
  const regions = ["All", ...new Set(PROVINCES.map((p) => p.region))];
  const opts = regions.map((r) => `<option ${r === region ? "selected" : ""}>${r}</option>`).join("");
  const rows = list.map((p, i) => `<tr><td>${i + 1}</td><td><strong>${p.name}</strong></td><td>${p.capital}</td><td>${p.region}</td><td>${fmtFull(p.pop)}</td><td>${p.share.toFixed(2)}%</td></tr>`).join("");
  const top = [...list].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `<h1>Provinces &amp; regions</h1><p class="lede">Permanent residents at the Seventh National Population Census, 1 November 2020. Search by province or capital, filter by region, and sort the table.</p>
<form class="controls" id="prov-controls">
<label>Search <input id="q" type="search" placeholder="e.g. Guangdong or Wuhan" value="${state.q || ""}"></label>
<label>Region <select id="region">${opts}</select></label>
<label>Sort <select id="sort"><option value="pop" ${sort === "pop" ? "selected" : ""}>Population, largest first</option><option value="name" ${sort === "name" ? "selected" : ""}>Name, A–Z</option></select></label>
</form>
<p class="count" id="prov-count">${list.length} of ${PROVINCES.length} divisions shown</p>
<section class="panel"><h2>Largest in this view</h2>${list.length ? hBars(top, { fmt: fmtPop }) : "<p>No division matches. Clear the search to see all provinces.</p>"}</section>
<section class="panel"><div class="tablewrap"><table><thead><tr><th>#</th><th>Division</th><th>Capital</th><th>Region</th><th>Residents, 2020</th><th>Share of mainland</th></tr></thead><tbody>${rows || `<tr><td colspan="6">No matches.</td></tr>`}</tbody></table></div>
<p class="src">Source: NBS, Communiqué of the Seventh National Population Census (No. 3), 2021. Shares computed against the mainland total of 1,411,778,724.</p></section>`;
}
export function sourcesView() {
  const items = SOURCES.map((s) => `<article class="panel"><h2>${s.title}</h2><p>${s.body}</p><p class="src">Reference: ${s.url}</p></article>`).join("");
  return `<h1>Sources &amp; method</h1><p class="lede">Every figure on this site comes from an official release listed below. Nothing here is estimated by the site's maker; the two computed figures (density and provincial shares) show their inputs.</p>
<section class="panel"><h2>How to read these figures</h2><ul class="facts"><li><strong>Mainland</strong> means the 31 province-level divisions; Hong Kong, Macao and Taiwan residents are excluded from NBS mainland counts.</li><li><strong>Year-end population</strong> is the NBS figure for 31 December of that year.</li><li><strong>Census counts</strong> are permanent residents at 00:00 on 1 November 2020.</li><li><strong>GDP growth</strong> is at constant prices; GDP levels are at current prices.</li></ul></section>${items}`;
}
