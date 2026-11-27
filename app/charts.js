// Inline SVG charts, no libraries. Each returns an SVG string.
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
export function lineChart(rows, key, opts) {
  const w = 640, h = 260, pad = 44;
  const vals = rows.map((r) => r[key]);
  const min = Math.min(...vals), max = Math.max(...vals);
  const span = (max - min) || 1;
  const lo = min - span * 0.15, hi = max + span * 0.15;
  const x = (i) => pad + (i * (w - pad * 2)) / (rows.length - 1);
  const y = (v) => h - pad - ((v - lo) / (hi - lo)) * (h - pad * 2);
  const pts = rows.map((r, i) => x(i).toFixed(1) + "," + y(r[key]).toFixed(1)).join(" ");
  const dots = rows.map((r, i) => `<circle cx="${x(i)}" cy="${y(r[key])}" r="5" fill="${opts.color}"/><text x="${x(i)}" y="${y(r[key]) - 12}" text-anchor="middle" class="clab">${esc(opts.fmt(r[key]))}</text><text x="${x(i)}" y="${h - 14}" text-anchor="middle" class="cax">${r.year}</text>`).join("");
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title)}" class="chart"><line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" class="cgrid"/><polyline points="${pts}" fill="none" stroke="${opts.color}" stroke-width="3" stroke-linejoin="round"/>${dots}</svg>`;
}
export function barChart(rows, key, opts) {
  const w = 640, h = 280, pad = 44;
  const max = Math.max(...rows.map((r) => r[key]));
  const bw = (w - pad * 2) / rows.length;
  const bars = rows.map((r, i) => {
    const bh = ((r[key] / max) * (h - pad * 2));
    const bx = pad + i * bw + 6, by = h - pad - bh;
    return `<rect x="${bx}" y="${by}" width="${bw - 12}" height="${bh}" rx="4" fill="${opts.color}"/><text x="${bx + (bw - 12) / 2}" y="${by - 8}" text-anchor="middle" class="clab">${esc(opts.fmt(r[key]))}</text><text x="${bx + (bw - 12) / 2}" y="${h - 14}" text-anchor="middle" class="cax">${r.year}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title)}" class="chart"><line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" class="cgrid"/>${bars}</svg>`;
}
export function donut(urbanPct) {
  const r = 70, c = 2 * Math.PI * r;
  const filled = (urbanPct / 100) * c;
  return `<svg viewBox="0 0 200 200" role="img" aria-label="Urban share ${urbanPct} percent" class="donut"><circle cx="100" cy="100" r="${r}" fill="none" stroke="#dbe7e2" stroke-width="26"/><circle cx="100" cy="100" r="${r}" fill="none" stroke="#0f766e" stroke-width="26" stroke-dasharray="${filled.toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 100 100)"/><text x="100" y="98" text-anchor="middle" class="dbig">${urbanPct}%</text><text x="100" y="120" text-anchor="middle" class="cax">urban, 2025</text></svg>`;
}
export function hBars(rows, opts) {
  const max = Math.max(...rows.map((r) => r.pop));
  return rows.map((r) => `<div class="hbar"><span class="hname">${esc(r.name)}</span><span class="htrack"><span class="hfill" style="width:${((r.pop / max) * 100).toFixed(1)}%"></span></span><span class="hval">${esc(opts.fmt(r.pop))}</span></div>`).join("");
}
