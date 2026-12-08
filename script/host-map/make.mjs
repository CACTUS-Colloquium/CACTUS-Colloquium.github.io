// Generates _includes/dmv-map.svg: the DC/MD/VA outline (with PA and DE as
// context) and a red dot for every institution that has hosted CACTUS/P.
//
//   cd script/host-map && npm install && npm run build
//
// To add a host: add a line to HOSTS. If it is in a new city, also add a LABEL.
// State boundaries come from the US Census via the us-atlas package.

import fs from "node:fs";
import { merge, mesh } from "topojson-client";
import { geoConicConformal, geoPath } from "d3-geo";

// [tooltip text, longitude, latitude]
const HOSTS = [
  ["University of Maryland, College Park: Dec 2021, May 2023, Jun 2024, Dec 2025", -76.943, 38.986],
  ["George Washington University: May 2022, Dec 2024, May 2025", -77.049, 38.900],
  ["Georgetown University: Dec 2023", -77.072, 38.907],
  ["George Mason University (Mason Square, Arlington): May 2026", -77.102, 38.885],
  ["Carnegie Mellon University, Pittsburgh: Dec 2022", -79.943, 40.443],
  ["Johns Hopkins University, Baltimore: Dec 2026", -76.620, 39.329],
];

// City labels (shown in the footer map). dx/dy shift the text from the point,
// in map pixels (the map is 600x400). leader: draw a line from the point.
const LABELS = [
  { lon: -79.943, lat: 40.443, dx: 12, dy: -4, anchor: "start", city: "Pittsburgh", hosts: "CMU" },
  { lon: -76.620, lat: 39.329, dx: 11, dy: 1, anchor: "start", city: "Baltimore", hosts: "JHU" },
  { lon: -77.02, lat: 38.93, dx: -64, dy: 56, anchor: "end", leader: [-7, 5, -52, 36],
    city: "Washington, DC area", hosts: "UMD · GWU · Georgetown · GMU" },
];

// Visible area: [west lon, east lon, south lat, north lat]
const [LON0, LON1, LAT0, LAT1] = [-80.7, -74.95, 38.0, 41.05];
const W = 600, H = 400;

const topo = JSON.parse(fs.readFileSync(new URL("./node_modules/us-atlas/states-10m.json", import.meta.url)));
const states = topo.objects.states.geometries;
const core = states.filter(g => ["11", "24", "51"].includes(g.id)); // DC, MD, VA
const context = states.filter(g => ["42", "10"].includes(g.id));   // PA, DE

const ring = [];
for (let i = 0; i <= 20; i++) ring.push([LON0 + (LON1 - LON0) * i / 20, LAT0]);
for (let i = 0; i <= 20; i++) ring.push([LON1, LAT0 + (LAT1 - LAT0) * i / 20]);
for (let i = 20; i >= 0; i--) ring.push([LON0 + (LON1 - LON0) * i / 20, LAT1]);
for (let i = 20; i >= 0; i--) ring.push([LON0, LAT0 + (LAT1 - LAT0) * i / 20]);
ring.push(ring[0]);
const box = { type: "Polygon", coordinates: [ring.reverse()] };

const proj = geoConicConformal().parallels([38.3, 40.7]).rotate([77.8, 0])
  .fitExtent([[0, 0], [W, H]], box).clipExtent([[0, 0], [W, H]]);
const path = geoPath(proj).digits(1);
const pt = (lon, lat) => proj([lon, lat]).map(v => +v.toFixed(1));

const contextPath = context.map(g => path(merge(topo, [g]))).join("");
const coreOutline = path(merge(topo, core));
const coreBorders = path(mesh(topo, { type: "GeometryCollection", geometries: core }, (a, b) => a !== b));

const labels = LABELS.map(l => {
  const [x0, y0] = pt(l.lon, l.lat);
  const r = v => +v.toFixed(1);
  const x = r(x0 + l.dx), y = r(y0 + l.dy);
  const line = l.leader
    ? `    <line x1="${r(x0 + l.leader[0])}" y1="${r(y0 + l.leader[1])}" x2="${r(x0 + l.leader[2])}" y2="${r(y0 + l.leader[3])}"/>\n`
    : "";
  return `${line}    <text x="${x}" y="${y}" text-anchor="${l.anchor}"><tspan class="region-city" x="${x}">${l.city}</tspan><tspan x="${x}" dy="1.15em">${l.hosts}</tspan></text>`;
}).join("\n");

const dots = HOSTS.map(([name, lon, lat]) => {
  const [x, y] = pt(lon, lat);
  return `    <circle class="region-dot" cx="${x}" cy="${y}" r="5"><title>${name}</title></circle>`;
}).join("\n");

const svg = `<svg class="region-map" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="region-fade-y" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.14" stop-color="#fff"/><stop offset="0.84" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <mask id="region-fade" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#region-fade-y)"/></mask>
  </defs>
  <g mask="url(#region-fade)">
    <path class="region-context" d="${contextPath}"/>
    <path class="region-outline" d="${coreOutline}"/>
    <path class="region-borders" d="${coreBorders}"/>
  </g>
  <g class="region-labels">
${labels}
  </g>
  <g class="region-places">
${dots}
  </g>
</svg>
`;

const out = new URL("../../_includes/dmv-map.svg", import.meta.url);
fs.writeFileSync(out, svg);
console.log(`Wrote ${out.pathname} (${HOSTS.length} hosts)`);
