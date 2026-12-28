const $ = s => document.querySelector(s), dpr = () => Math.min(devicePixelRatio || 1, 2);
const FAR = location.hostname.endsWith("github.io") ? "https://d3o5hbcljlcprz.cloudfront.net/" : "";
const get = u => fetch(u, { cache: "no-cache" }).then(r => { if (!r.ok) throw Error(u); return r.json(); });
const unzip = async u => { const r = await fetch(u); if (!r.ok) throw Error(u); return new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).json(); };
const dayOf = t => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(t * 1000);
const FUELS = ["Wind", "Solar", "Gas", "Coal", "Nuclear", "Storage", "Hydro", "Other"];
const DARK = { Wind: "#46c7ae", Solar: "#f7c948", Gas: "#f08a5d", Coal: "#b59a88", Nuclear: "#a78bfa", Storage: "#f277b0", Hydro: "#62a8f5", Other: "#9aa7ad" };
const LIGHT = { Wind: "#0b7f6b", Solar: "#c98a00", Gas: "#cc4a1b", Coal: "#6b4f40", Nuclear: "#6a3fc0", Storage: "#bf2f77", Hydro: "#1f66c1", Other: "#66747a" };
const VOLT = { 345: ["#8fd0ff", "#1457a0"], 138: ["#e8c27a", "#8a5b0a"], 115: ["#d79a86", "#8f4630"], 69: ["#8b9aa3", "#7b8a8f"] };
const HUBS = { lzHouston: "Houston", lzNorth: "North and Dallas", lzSouth: "South", lzWest: "West", lzAen: "Austin", lzCps: "San Antonio", hbPan: "Panhandle" };
const TIES = { E: "Eastern US, east link", N: "Eastern US, north link", L: "Mexico, at Laredo", R: "Mexico, near McAllen" };
const AWAY_FROM = { "El Paso": "western US grid", Beaumont: "eastern US grid" };
const EDGE = [[-103.04, 36.5, 0, 0], [-100, 36.5, 0, 0], [-103.04, 32, 0, 0], [-106.62, 31.9, 0, 0], [-104.5, 29.6, 0, 0], [-103.1, 29, 0, 0], [-101.4, 29.75, 0, 0], [-97.2, 25.9, 0, 0], [-93.55, 31.2, 0, 0], [-106.49, 31.76, -56, 30], [-94.1, 30.08, 100, 20], [-93.55, 33.2, 45, 14], [-98.7, 34.95, 40, -20], [-99.1, 25.75, 0, 24], [-100.4, 27.35, -36, 20]];
const LINK = { E: [[-94.95, 33.05], [-93.55, 33.2]], N: [[-99.18, 34.08], [-98.7, 34.95]], L: [[-99.51, 27.57], [-100.4, 27.35]], R: [[-98.37, 26.2], [-99.1, 25.75]] };
const CITY = [["Houston", 29.76, -95.37, 0], ["Dallas", 32.78, -96.8, 0], ["San Antonio", 29.42, -98.49, 0], ["Austin", 30.27, -97.74, 0], ["El Paso", 31.76, -106.49, 0], ["Midland", 32, -102.08, 0], ["Lubbock", 33.58, -101.86, 0], ["Amarillo", 35.2, -101.83, 0], ["Corpus Christi", 27.8, -97.4, 0], ["Laredo", 27.51, -99.51, 0], ["Abilene", 32.45, -99.73, 1], ["Fort Worth", 32.75, -97.33, 2], ["Waco", 31.55, -97.15, 1], ["San Angelo", 31.46, -100.44, 1], ["Brownsville", 25.9, -97.5, 1], ["Wichita Falls", 33.91, -98.49, 1], ["Tyler", 32.35, -95.3, 1], ["Beaumont", 30.08, -94.13, 0], ["Longview", 32.5, -94.74, 1], ["Victoria", 28.8, -97, 2], ["Odessa", 31.85, -102.37, 2], ["Fort Stockton", 30.89, -102.88, 2], ["Del Rio", 29.36, -100.9, 2]];
const NEAR = ["Houston", "Dallas", "San Antonio", "Austin", "Midland", "Lubbock", "Corpus Christi", "Laredo"];
const ICON = {
  Wind: ["", "M10 9.500V18.500M10 9.500V2.500M10 9.500l6 3.500M10 9.500l-6 3.500"],
  Solar: ["", "M5.500 4.500h9l2.500 8.500H3zM10 4.500V13M4.200 8.800h11.600M10 13v4M7 17h6"],
  Gas: ["M10.500 2c.5 3.800 5 5.600 5 10.200a5.500 5.500 0 0 1-11 0c0-2.200 1.100-3.900 2.300-5 .2 1.600.8 2.300 1.600 2.500C8.300 6.900 8.700 4.200 10.500 2z", ""],
  Coal: ["M2.500 17V9.500l4.300 2.700V9.500l4.300 2.700V3h3.400l1 14z", ""],
  Nuclear: ["M5.500 3h9c-1 4.500-.6 8.500 2 14h-13c2.600-5.500 3-9.500 2-14z", ""],
  Storage: ["", "M2.500 6h12.500v8H2.500zM15 8.600h2.300v2.800H15M9.600 7.400L7.300 10.300h3l-2 2.600"],
  Hydro: ["M10 2.300c3.200 4 5.300 6.600 5.300 9.700a5.300 5.300 0 0 1-10.600 0c0-3.100 2.100-5.700 5.300-9.700z", ""],
  Other: ["M10 5a5 5 0 1 0 .01 0z", ""]
};
const GLYPH = FUELS.map(f => ICON[f].map(d => d && new Path2D(d)));
const svg = (f, c) => `<svg viewBox="0 0 20 20" aria-hidden="true" style="color:${c}">${ICON[f][0] ? `<path d="${ICON[f][0]}" fill="currentColor" stroke="none"/>` : ""}${ICON[f][1] ? `<path d="${ICON[f][1]}"/>` : ""}</svg>`;
const comma = d3.format(","), usd = v => (v < 0 ? "-$" : "$") + Math.abs(v).toFixed(2);
const clock = (t, o = {}) => new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", hour: "numeric", minute: "2-digit", ...o }).format(t * 1000);
const still = matchMedia("(prefers-reduced-motion: reduce)");
const style = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

function sun(t, lat, lon) {
  const r = Math.PI / 180, d = t / 86400 - 10957.5, g = (357.529 + .98560028 * d) * r, e = 23.439 * r;
  const l = (280.459 + .98564736 * d + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * r;
  const dec = Math.asin(Math.sin(e) * Math.sin(l)), ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l));
  const h = (280.46062 + 360.98564737 * d + lon) * r - ra;
  return { up: Math.asin(Math.sin(lat * r) * Math.sin(dec) + Math.cos(lat * r) * Math.cos(dec) * Math.cos(h)) / r, rising: Math.sin(h) < 0 };
}
const STOPS = [-13, -5, 1, 11];
const tone = (...c) => d3.scaleLinear(STOPS, c).interpolate(d3.interpolateLab).clamp(true);
const LAND = { am: tone("#172733", "#4a4b66", "#cfaea6", "#dfe6d5"), pm: tone("#172733", "#4e3b58", "#b28f8c", "#dfe6d5") };
const AWAY = { am: tone("#111e28", "#363850", "#a89699", "#cbd5cb"), pm: tone("#111e28", "#3d2f4a", "#977878", "#cbd5cb") };
const SEA = { am: tone("#0a131b", "#2a3453", "#8098ba", "#a6c9d6"), pm: tone("#0a131b", "#2c2a4b", "#716a92", "#a6c9d6") };
const shade = (set, s) => set[s.rising ? "am" : "pm"](s.up);
const bright = c => d3.lab(c).l > 52;

let base = 1, days = [], picked = null, W, H, view = d3.zoomIdentity, geo, net, data, mode = "source", live = true, at = 0, index = [], pulse, paths = {}, moving = [], tree, hot = null, playing = null, heat = true, sky = "night", mapDark = true;
const map = $("#map"), dots = $("#dots"), M = map.getContext("2d"), D = dots.getContext("2d"), tags = $("#tags"), T = tags.getContext("2d");
const project = d3.geoMercator().rotate([99.3, 0]).center([0, 31.2]).scale(3600).translate([0, 0]);
const mid = [31, -99.3];
const panelDark = () => sky === "night" || sky === "dusk";
const color = i => (mapDark ? DARK : LIGHT)[FUELS[i]];
const chip = i => (panelDark() ? DARK : LIGHT)[FUELS[i]];

function unpack() {
  const line = d3.geoPath(project), us = geo.us, away = ["22", "05", "40", "35", "20", "08", "04", "28", "29", "49"];
  geo.counties = topojson.feature(us, us.objects.counties).features.filter(c => c.id.startsWith("48")).map(c => {
    const g = d3.geoCentroid(c);
    return { path: new Path2D(line(c)), at: g, xy: project(g), people: geo.people[c.id] || 0 };
  });
  geo.states = new Path2D(line({ type: "FeatureCollection", features: topojson.feature(us, us.objects.states).features.filter(s => away.includes(s.id)) }));
  geo.mexico = new Path2D(line(topojson.feature(geo.world, geo.world.objects.countries).features.find(c => c.id === "484")));
  geo.edge = new Path2D(line(topojson.mesh(us, us.objects.states, (a, b) => a.id === "48" || b.id === "48")));
  const near = [];
  net.lines = net.lines.map(([kv, a, b, n, c], i) => {
    const p = [], d = [0]; let x = 0, y = 0;
    for (let k = 0; k < c.length; k += 2) { x += c[k]; y += c[k + 1]; p.push(project([x / 1e4, y / 1e4])); }
    for (let k = 1; k < p.length; k++) {
      const [u, v] = [p[k - 1], p[k]], s = Math.hypot(v[0] - u[0], v[1] - u[1]);
      d.push(d[k - 1] + s);
      for (let q = 0; q < s; q += 3) near.push([u[0] + (v[0] - u[0]) * q / s, u[1] + (v[1] - u[1]) * q / s, i]);
    }
    return { kv, a, b, n, p, d };
  });
  geo.others = new Path2D(); for (const l of net.others || []) l.forEach((p, j) => j ? geo.others.lineTo(...project(p)) : geo.others.moveTo(...project(p)));
  tree = d3.quadtree(near, d => d[0], d => d[1]);
  net.plants = net.plants.map(([lon, lat, f, mw, name, exact]) => ({ xy: project([lon, lat]), f, mw, name, exact }));
}

function group() {
  paths = {}; moving = [];
  net.lines.forEach((l, i) => {
    const f = Math.abs(data.flow[i]), k = l.kv + "|" + (mode === "source" ? (f < 3 ? "x" : data.src[i]) : mode === "volts" ? "v" : "x"), q = paths[k] ||= new Path2D();
    l.p.forEach((p, j) => j ? q.lineTo(...p) : q.moveTo(...p));
    if (f > 8) moving.push(i);
  });
  moving.sort((a, b) => Math.abs(data.flow[b]) - Math.abs(data.flow[a]));
}

function look() {
  const s = sun(data.time, ...mid), old = sky + mapDark;
  sky = s.up < -6 ? "night" : s.up < 7 ? (s.rising ? "dawn" : "dusk") : "day";
  mapDark = !bright(shade(LAND, s));
  document.documentElement.dataset.sky = sky;
  document.documentElement.style.setProperty("--onmap", bright(shade(AWAY, s)) ? "#15222a" : "#eef3f5");
  $("meta[name=theme-color]").content = style("--panel");
  if (old !== sky + mapDark) legend();
}
const middle = () => data.price.hbHubAvg ?? d3.median(data.nodes, n => n[2]);
const reach = () => { const m = middle(); return Math.max(2, Math.ceil(d3.quantile(data.nodes.map(n => Math.abs(n[2] - m)), .93) || 0)); };
const cost = (w = reach()) => d3.scaleLinear([-w, 0, w], mapDark ? ["#4aa3ff", "#c9d1d4", "#ff6a55"] : ["#1257b0", "#6e7a7d", "#b9261a"]).interpolate(d3.interpolateLab).clamp(true);

function draw() {
  if (!data) return;
  seenAt = view; for (const c of [map, dots, tags]) c.style.transform = "";
  const r = dpr(), k = view.k, on = p => view.apply(p), seen = p => p[0] > -40 && p[1] > -40 && p[0] < W + 40 && p[1] < H + 40;
  if (geo.lit !== data.time) {
    geo.lit = data.time; geo.sea = shade(SEA, sun(data.time, 28, -94)); geo.away = shade(AWAY, sun(data.time, ...mid));
    for (const c of geo.counties) { const s = sun(data.time, c.at[1], c.at[0]); c.tone = shade(LAND, s); c.up = s.up; }
    const same = d3.group(geo.counties, c => c.tone);
    geo.land = [...same].map(([tone, list]) => { const p = new Path2D(); list.forEach(c => p.addPath(c.path)); return [tone, p]; });
  }
  M.fillStyle = geo.sea; M.setTransform(r, 0, 0, r, 0, 0); M.fillRect(0, 0, W, H);
  M.setTransform(r * k, 0, 0, r * k, r * view.x, r * view.y);
  M.fillStyle = M.strokeStyle = geo.away; M.lineWidth = 5 / k; for (const p of [geo.states, geo.mexico]) { M.fill(p); M.stroke(p); }
  for (const [tone, p] of geo.land) { M.fillStyle = M.strokeStyle = tone; M.lineWidth = .7 / k; M.fill(p); M.stroke(p); }
  M.globalCompositeOperation = "lighter";
  for (const c of geo.counties) if (c.up < 0 && c.people > 25e3) {
    const a = Math.min(1, -c.up / 9), R = 5 + Math.sqrt(c.people) / 34, g = M.createRadialGradient(...c.xy, 0, ...c.xy, R);
    g.addColorStop(0, `rgba(255,190,105,${.42 * a * Math.min(1, .35 + c.people / 15e5)})`); g.addColorStop(1, "rgba(255,170,80,0)");
    M.fillStyle = g; M.beginPath(); M.arc(...c.xy, R, 0, 7); M.fill();
  }
  M.globalCompositeOperation = "source-over";
  M.strokeStyle = mapDark ? "rgba(225,235,240,.3)" : "rgba(25,45,55,.38)"; M.lineWidth = 1 / k; M.stroke(geo.edge);
  M.lineCap = M.lineJoin = "round"; M.strokeStyle = mapDark ? "#74858f" : "#71828a"; M.lineWidth = .9 / k; M.stroke(geo.others);
  for (const kv of [69, 115, 138, 345]) for (const [key, p] of Object.entries(paths)) {
    const [v, s] = key.split("|"); if (+v !== kv) continue;
    M.strokeStyle = s === "x" ? (mapDark ? "#74858f" : "#71828a") : s === "v" ? VOLT[kv][mapDark ? 0 : 1] : color(s);
    M.globalAlpha = kv === 345 ? .95 : kv > 69 ? Math.min(.8, .42 + k * .06) : Math.min(.65, .1 + k * .07);
    M.lineWidth = (kv === 345 ? 1.9 : kv > 69 ? .85 : .5) * Math.min(1.9, .75 + k * .16) / k; M.stroke(p);
  }
  M.globalAlpha = 1; M.setTransform(r, 0, 0, r, 0, 0);
  const ring = mapDark ? "#0f1b25" : "#ffffff";
  if (mode === "price") {
    const m = middle(), c = cost();
    data.nodes.slice().sort((a, b) => Math.abs(a[2] - m) - Math.abs(b[2] - m)).forEach(n => {
      const p = on(project(n)); if (!seen(p)) return;
      M.fillStyle = c(n[2] - m); M.strokeStyle = ring; M.lineWidth = 1; M.beginPath(); M.arc(...p, 3.6 + Math.min(k, 6) * .6, 0, 7); M.fill(); M.stroke();
    });
  } else if (mode === "source") symbols(on, seen, ring);
  const alert = style("--alert"), cover = style("--panel"), names = [];
  T.setTransform(r, 0, 0, r, 0, 0); T.clearRect(0, 0, W, H); T.lineCap = T.lineJoin = "round";
  T.textAlign = "center"; T.textBaseline = "middle";
  data.full.forEach(f => {
    if (f.cost <= 0 && f !== hot) return;
    const c = f.cost > 0 ? alert : style("--focus");
    for (const [w, s] of [[8, cover], [4.5, c]]) {
      T.strokeStyle = s; T.lineWidth = w; T.beginPath();
      for (const i of f.on) net.lines[i].p.forEach((p, j) => j ? T.lineTo(...on(p)) : T.moveTo(...on(p)));
      T.stroke();
    }
    if (!f.spot.length) return;
    const p = on(project([d3.mean(f.spot, s => s[0]), d3.mean(f.spot, s => s[1])])); if (!seen(p)) return;
    if (!f.on.length) { T.fillStyle = c; T.strokeStyle = cover; T.lineWidth = 2; T.beginPath(); T.arc(...p, 6, 0, 7); T.fill(); T.stroke(); }
    if (f.cost < 1 || mode === "price") return;
    const s = "$" + comma(Math.round(f.cost)); T.font = "700 13px Overpass";
    const w = T.measureText(s).width + 14, y = p[1] - 20;
    if (names.some(n => Math.abs(n[0] - p[0]) < (n[2] + w) / 2 && Math.abs(n[1] - y) < 22)) return;
    names.push([p[0], y, w]);
    T.fillStyle = c; T.beginPath(); T.roundRect(p[0] - w / 2, y - 11, w, 22, 5); T.fill();
    T.fillStyle = panelDark() ? "#1c0c0a" : "#ffffff"; T.fillText(s, p[0], y + 1.5);
  });
  if (mode === "price") for (const [v, , ...xy] of data.ends || []) {
    if (!xy.length) continue;
    const p = on(project(xy)); if (!seen(p)) continue;
    const s = (v === data.ends[0][0] ? "Lowest " : "Highest ") + usd(v); T.font = "700 13px Overpass"; const w = T.measureText(s).width + 14; let y = p[1] - 22;
    if (names.some(n => Math.abs(n[0] - p[0]) < (n[2] + w) / 2 && Math.abs(n[1] - y) < 24)) y = p[1] + 22;
    names.push([p[0], y, w]); T.fillStyle = cost()(v - middle()); T.beginPath(); T.roundRect(p[0] - w / 2, y - 11, w, 22, 5); T.fill();
    T.fillStyle = mapDark ? "#101418" : "#ffffff"; T.fillText(s, p[0], y + 1.5);
  }
  for (const [id, [a, b]] of Object.entries(LINK)) {
    const v = data.ties[id], p = on(project(a)), q = on(project(b)); if (v == null || !seen(p) || small() && Math.abs(v) < 2) continue;
    const c = mapDark ? "#eef3f5" : "#15262e", idle = Math.abs(v) < 2; T.globalAlpha = idle ? .55 : 1; T.strokeStyle = c; T.lineWidth = idle ? 1.6 : 2.4; T.lineCap = "butt"; T.setLineDash([7, 5]); T.beginPath(); T.moveTo(...p); T.lineTo(...q); T.stroke(); T.setLineDash([]); T.lineCap = "round";
    const [f, t] = v > 0 ? [q, p] : [p, q], w = Math.atan2(t[1] - f[1], t[0] - f[0]); if (!idle) { T.lineWidth = 2.4; T.beginPath(); T.moveTo(t[0] - 9 * Math.cos(w - .5), t[1] - 9 * Math.sin(w - .5)); T.lineTo(...t); T.lineTo(t[0] - 9 * Math.cos(w + .5), t[1] - 9 * Math.sin(w + .5)); T.stroke(); }
    const s = idle ? (id === "L" || id === "R" ? "Mexico, idle" : "East, idle") : `${comma(Math.abs(v))} MW ${v > 0 ? "in" : "out"}`; T.font = "650 12.5px Overpass"; const wide = T.measureText(s).width, x = Math.max(wide / 2 + 4, Math.min(W - wide / 2 - 4, q[0])), y = q[1] + (b[1] > a[1] ? -13 : 14);
    T.fillStyle = c; T.globalAlpha = idle ? .75 : 1; T.fillText(s, x, y); T.globalAlpha = 1; names.push([x, y, wide]);
  }
  CITY.forEach(([n, la, lo, z]) => {
    if (k < [0, 1.1, 2][z]) return;
    const p = on(project([lo, la])), y = p[1] + 13; if (!seen(p) || p[0] < 0 || p[0] > W) return;
    const deg = heat ? data.temp?.at[n] : null, name = deg == null ? n : `${n} ${deg}°`;
    T.font = `${z ? 500 : 650} ${W < 700 ? 12 : 13.5}px Overpass`; const w = T.measureText(name).width; p[0] = Math.max(w / 2 + 4, Math.min(W - w / 2 - 4, p[0]));
    if (names.some(q => Math.abs(q[0] - p[0]) < (q[2] + w) / 2 + 2 && Math.abs(q[1] - y) < 18)) return;
    names.push([p[0], y, w]);
    const land = shade(LAND, sun(data.time, la, lo));
    T.strokeStyle = land; T.lineWidth = 3.5; T.strokeText(name, p[0], y); T.fillStyle = bright(land) ? "#13232b" : "#f0f4f5"; T.fillText(name, p[0], y);
    const s = AWAY_FROM[n]; if (!s || W < 700) return; T.font = `500 ${W < 700 ? 11 : 12.5}px Overpass`; const x = Math.max(T.measureText(s).width / 2 + (n === "Beaumont" ? p[0] - w / 2 + 14 : 4), Math.min(W - T.measureText(s).width / 2 - 4, p[0]));
    T.strokeText(s, x, y + 16); T.globalAlpha = .8; T.fillText(s, x, y + 16); T.globalAlpha = 1;
  });
}

let mills = [];
function symbols(on, seen, ring) {
  const k = view.k, R = Math.min(13, (W < 700 ? 6.5 : 8) + k * .7), taken = [], big = [], tiny = [], few = small() && rest && k < rest.k * 1.5;
  mills = [];
  net.plants.map((g, i) => [g, data.gen[i], on(g.xy)]).filter(d => d[1] >= (k < 2 ? 60 : 8) && seen(d[2])).sort((a, b) => b[1] - a[1]).forEach(([g, mw, p]) => {
    const c = color(g.f);
    const room = R * (g.f === 0 ? 2.5 : 1.95) * (few ? 1.5 : 1);
    if (taken.some(q => Math.abs(q[0] - p[0]) < room && Math.abs(q[1] - p[1]) < room)) return few || tiny.push([p, c]);
    taken.push(p); big.push([g, mw, p, c]);
  });
  M.strokeStyle = ring; M.lineWidth = 1;
  for (const [p, c] of tiny) { M.fillStyle = c; M.beginPath(); M.arc(...p, 2.3, 0, 7); M.fill(); M.stroke(); }
  big.reverse().forEach(([g, mw, p, c]) => {
    if (g.f === 0) {
      for (const [w, s] of [[4.5, ring], [1.8, c]]) { M.strokeStyle = s; M.lineWidth = w; M.beginPath(); M.moveTo(p[0], p[1]); M.lineTo(p[0], p[1] + R * 1.25); M.stroke(); }
      mills.push([g.xy[0], p[0], p[1], R, .25 + 1.05 * Math.min(1, mw / g.mw), c, ring]); return;
    }
    const z = R / 10 * .66, [fill, line] = GLYPH[g.f];
    M.fillStyle = c; M.strokeStyle = ring; M.lineWidth = 1.5; M.beginPath(); M.arc(...p, R, 0, 7); M.fill(); M.stroke();
    M.save(); M.translate(p[0] - 10 * z, p[1] - 10 * z); M.scale(z, z); M.fillStyle = M.strokeStyle = ring; M.lineWidth = 1.9;
    if (fill) M.fill(fill); if (line) M.stroke(line); M.restore();
  });
  if (still.matches) blades(M, 0);
}
function blades(x, ms) {
  if (mode !== "source") return;
  for (const [n0, a, b, R, rate, c, ring] of mills) for (const [w, s] of [[4.2, ring], [2, c]]) {
    x.strokeStyle = s; x.lineWidth = w; x.lineCap = "round"; x.beginPath();
    for (let n = 0; n < 3; n++) { const t = ms / 1000 * rate + n0 + n * 2.0944; x.moveTo(a, b); x.lineTo(a + Math.sin(t) * R * 1.05, b - Math.cos(t) * R * 1.05); }
    x.stroke();
  }
}

let tick = 0;
function move(ms) {
  requestAnimationFrame(move);
  if (!data || document.hidden) return;
  if (stale) return frame(ms);
  if (still.matches || ms - tick < 30) return;
  paint(ms);
}
// one redraw per screen refresh, all layers together
let stale = false, cost_ms = 0, drawn = 0, seenAt = d3.zoomIdentity;
function frame(ms) {
  if (cost_ms > 22 && ms - drawn < 140) {
    const z = view.k / seenAt.k;
    for (const c of [map, dots, tags]) c.style.transform = `translate(${view.x - seenAt.x * z}px,${view.y - seenAt.y * z}px) scale(${z})`;
    return;
  }
  const a = performance.now(); stale = false; draw(); if (!still.matches) paint(ms);
  cost_ms = cost_ms * .6 + (performance.now() - a) * .4; drawn = ms;
}
function paint(ms) {
  tick = ms;
  const r = dpr(), k = view.k, by = {}, gap = 34, floor = k < 1 ? 60 : k < 2.5 ? 25 : 8;
  D.setTransform(r, 0, 0, r, 0, 0); D.clearRect(0, 0, W, H);
  let left = W < 700 ? 1400 : 4500;
  for (const i of moving) {
    const l = net.lines[i], f = data.flow[i], mw = Math.abs(f), len = l.d.at(-1) * k;
    if (left < 0 || mw < floor) break;
    if (l.kv === 69 && k < 2.5 || len < 5) continue;
    const a = view.apply(l.p[0]), b = view.apply(l.p.at(-1));
    if (Math.max(a[0], b[0]) < -80 || Math.min(a[0], b[0]) > W + 80 || Math.max(a[1], b[1]) < -80 || Math.min(a[1], b[1]) > H + 80) continue;
    const speed = 7 + Math.sqrt(mw) * .55, go = (ms / 1000 * speed + (i * 7.3) % gap) % gap, list = by[mode === "source" ? data.src[i] : "x"] ||= [];
    const size = Math.min(2.6, .75 + Math.sqrt(mw) * .042) * Math.min(1.5, .85 + k * .07);
    for (let s = go; s < len; s += gap) {
      const q = (f > 0 ? s : len - s) / k, j = Math.max(1, Math.min(l.d.length - 1, d3.bisectLeft(l.d, q)));
      const u = (q - l.d[j - 1]) / (l.d[j] - l.d[j - 1] || 1), [c, e] = [l.p[j - 1], l.p[j]];
      list.push(...view.apply([c[0] + (e[0] - c[0]) * u, c[1] + (e[1] - c[1]) * u]), size * Math.min(1, .15 + Math.min(s, len - s) / 9)); left--;
    }
  }
  for (const [s, l] of Object.entries(by)) {
    D.fillStyle = mapDark ? d3.interpolateRgb(s === "x" ? "#c5d3da" : color(s), "#fff")(.55) : d3.interpolateRgb(s === "x" ? "#33454d" : color(s), "#0b161c")(.45);
    D.beginPath();
    for (let i = 0; i < l.length; i += 3) { D.moveTo(l[i] + l[i + 2], l[i + 1]); D.arc(l[i], l[i + 1], l[i + 2], 0, 7); }
    D.fill();
  }
  blades(D, ms);
}

function part(t) {
  if (picked && picked !== dayOf(Date.now() / 1000)) return "on " + new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", month: "short", day: "numeric" }).format(t * 1000);
  const h = +new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", hour: "numeric", hourCycle: "h23" }).format(t * 1000);
  return h < 5 ? "overnight" : h < 12 ? "this morning" : h < 17 ? "this afternoon" : sky === "night" ? "tonight" : "this evening";
}
function text() {
  const total = d3.sum(FUELS, f => Math.max(0, data.fuel[f] || 0)), [top, mw] = d3.greatest(Object.entries(data.fuel), d => d[1]);
  const full = data.full.filter(f => f.cost > 0), west = Math.round(data.export.west / 100) * 100;
  if (mode === "price") {
    const m = middle();
    $("#headline").textContent = `Power ${live ? "is" : "was"} selling for about $${Math.round(m)} per MWh ${part(data.time)}`.replace("$-", "-$");
    $("#lede").textContent = `That is ${+(m / 10).toFixed(1)} cents per kWh, before delivery and other charges. Every dot has its own price. Blue is cheaper, red costs more.`;
  } else if (mode === "volts") {
    $("#headline").textContent = "Think of the lines as roads";
    $("#lede").textContent = "Higher voltage moves more power over longer distances. The thickest lines are the highways. The wires on your street are too small to show here.";
  } else {
  $("#headline").textContent = `${top} ${live ? "is" : "was"} making ${Math.round(mw / total * 100)}% of Texas's power ${part(data.time)}`;
  $("#lede").textContent = (west > 500 ? `West Texas ${live ? "is" : "was"} sending about ${comma(west)} MW toward the cities. ` : west < -500 ? `West Texas ${live ? "is" : "was"} pulling in about ${comma(-west)} MW. ` : "") + (full.length ? `${full.length === 1 ? "One line was" : (["", "", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"][full.length] || full.length) + " lines were"} full at ${clock(data.full_time)}, moving prices.` : "No line was full enough to move prices.");
  }
  const use = live && pulse ? pulse.demand : total + d3.sum(Object.values(data.ties));
  $("#demand").textContent = comma(Math.round(use));
  $("#mwnote").textContent = live && pulse ? "MW at " + clock(pulse.time, { second: "2-digit" }) : "MW in use";
  $("#fuelnote").textContent = live ? `ERCOT's newest, ${clock(data.time)}. It posts every 5 minutes.` : clock(data.time, { weekday: "long", month: "long", day: "numeric" });
  $("#hz").textContent = live && pulse ? pulse.hz.toFixed(3) : "–"; $("#hznote").textContent = live ? "Hz, target 60" : "Hz, live only";
  const S = $("#stack");
  FUELS.forEach((f, i) => { const v = Math.max(0, data.fuel[f] || 0), e = S.children[i] || S.appendChild(document.createElement("i")); e.style.cssText = `order:${-Math.round(v)};flex:${v} 0 0;background:${chip(i)};${v < total * .002 ? "display:none" : ""}`; });
  $("#fuels").innerHTML = FUELS.map((f, i) => [f, data.fuel[f] || 0, i]).map(d => d[0] === "Solar" && d[1] < 5 ? [d[0], 0, d[2]] : d).filter(d => d[0] === "Solar" || d[0] === "Hydro" || d[0] === "Other" || Math.abs(d[1]) >= 1).sort((a, b) => b[1] - a[1]).map(([f, v, i]) => `<li><span>${svg(f, chip(i))}${f === "Storage" ? (v < 0 ? "Batteries charging" : "Batteries discharging") : f === "Solar" && !v && sky === "night" ? "Solar, sun is down" : f === "Hydro" ? (v < 1 ? "Hydro, not running" : "Hydro, from dams") : f === "Other" ? "Other, like biomass" : f}</span><span>${comma(Math.abs(v))} MW</span><span>${v > 0 ? (v / total < .01 ? "<1" : Math.round(v / total * 100)) + "%" : ""}</span></li>`).join("");
  $("#fullhead").textContent = full.length ? `Full lines, ${full.length}` : "Lines near their limit";
  $("#fullnote").textContent = data.full_time ? `ERCOT's list at ${clock(data.full_time)}. It is posted once an hour.${full.length ? " The dollar figure is what one more MW of room on that line would save in an hour. It is not the price of power." : ""}` : "ERCOT has not posted a list for this hour.";
  const row = (f, right, small, hot) => {
    const [li, b, st, c, m] = ["li", "button", "strong", "span", "small"].map(t => document.createElement(t));
    st.textContent = f.a === f.b ? `${f.a} transformer` : `${f.a} to ${f.b}`;
    c.className = hot ? "cost" : ""; c.textContent = right; m.textContent = small + (f.spot.length ? "" : ". Not on the map yet");
    b.append(st, c, m); b.onclick = () => go(f); b.disabled = !f.spot.length; li.append(b); return li;
  };
  $("#full").replaceChildren(...data.full.filter(f => f.a && f.kv > 1).slice(0, 9).map(f => row(f, f.cost > 0 ? "$" + comma(Math.round(f.cost)) : Math.round(f.mw / f.limit * 100) + "%", `${comma(f.mw)} of ${comma(f.limit)} MW, ${f.kv} kV` + (f.base ? "" : ", if another line trips"), f.cost > 0)));
  const A = data.ahead || []; $("#soon").hidden = !A.length;
  $("#ahead").replaceChildren(...A.slice(0, 5).map(f => row(f, "from " + clock(f.hours[0], { minute: undefined }), `${f.kv} kV, limit ${comma(f.limit)} MW, ${f.hours.length === 1 ? "one hour" : f.hours.length + " hours"} in all`)));
  const O = data.out; $("#broken").hidden = !O;
  if (O) {
    $("#outnote").textContent = `ERCOT's count at ${clock(O.time)}, in MW they could make if they were running. ${comma(O.planned)} MW is planned work, the rest is not. ERCOT does not publish which power lines are out.`;
    $("#outs").innerHTML = [["Run on demand, like gas and coal", O.dispatch], ["Renewable", O.renew], ["Total", O.total]].map(([n, v]) => `<li><span>${n}</span><span>${comma(v)} MW</span></li>`).join("");
  }
  const P = Object.entries(HUBS).filter(([k]) => data.price[k] != null).map(([k, n]) => [n, data.price[k]]).sort((a, b) => b[1] - a[1]), big = Math.max(1, ...P.map(p => Math.abs(p[1])));
  $("#pricenote").textContent = P.length ? "What power sells for before it reaches homes, in dollars per MWh. $20 per MWh is 2 cents per kWh." : "Prices for this time are not saved.";
  const E = data.ends || []; $("#spots").textContent = E.length ? `Lowest: ${usd(E[0][0])} at ${E[0][1]}. ${E[0][0] <= 1 ? `More power is made there than the lines can carry away, so extra power is worth ${E[0][0] < 0 ? "less than nothing and plants pay to keep running" : "almost nothing"}. ` : ""}Highest: ${usd(E[1][0])} at ${E[1][1]}. Prices differ like this when full lines keep cheaper power out.` : ""; $("#spots").hidden = !E.length;
  $("#prices").innerHTML = P.map(([n, v]) => `<li><span>${n}</span><span class="bar"><i style="width:${Math.max(2, Math.abs(v) / big * 100)}%"></i></span><span>${usd(v)}</span></li>`).join("");
  const C = data.temp; $("#warm").hidden = !C;
  if (C) {
    $("#warmnote").textContent = `Airport readings from the National Weather Service, ${clock(C.time)}. New ones come about once an hour. Very hot or cold weather pushes power use up.`;
    $("#temps").innerHTML = NEAR.filter(n => C.at[n] != null).sort((a, b) => C.at[b] - C.at[a]).map(n => `<li><span>${n}</span><span>${C.at[n]}°F</span></li>`).join("");
  }
  $("#ties").innerHTML = data.ties.E == null ? "<li><span>Not saved for this time</span></li>" : Object.entries(TIES).map(([k, n]) => { const v = data.ties[k] || 0; return `<li><span>${n}</span><span>${Math.abs(v) < 2 ? "Idle" : comma(Math.abs(v)) + " MW " + (v > 0 ? "coming in" : "going out")}</span></li>`; }).join("");
  $("#clock").textContent = (live ? "Live, " : "") + clock(live && pulse ? Math.max(pulse.time, data.time) : data.time, { timeZoneName: "short" });
  $("#now").classList.toggle("live", live && Date.now() / 1000 - data.time < 1200);
}
function legend() {
  if (!data) return;
  const w = reach(), c = cost(w);
  $("#legend").innerHTML = mode === "source" ? FUELS.map((f, i) => `<span${f === "Other" ? ' class="more"' : ""}>${svg(f, color(i))}${f === "Storage" ? "Batteries" : f === "Other" ? "Other, like biomass" : f}</span>`).join("") + `<span><i style="background:${mapDark ? "#74858f" : "#71828a"}"></i>Other grids, no live data</span><small>Each symbol is a whole power plant or wind farm, not one turbine. A line takes the color of its biggest source. Dots move the way the power flows.<span class="phone"> Zoom in to see more plants.</span></small>`
    : mode === "volts" ? [345, 138, 115, 69].map(v => `<span><i style="background:${VOLT[v][mapDark ? 0 : 1]}"></i>${v} kV, ${{ 345: "highways", 138: "main roads", 115: "main roads, Lubbock", 69: "local roads" }[v]}</span>`).join("") + "<small>kV means thousands of volts. A home outlet is 120 volts.</small>"
    : `<span>Texas average, ${usd(middle())}</span><span class="ramp" style="background:linear-gradient(90deg,${c(-w)},${c(0)},${c(w)})"></span><span class="ends"><b>$${w}+ cheaper</b><b>$${w}+ more</b></span>`;
  room();
}
const small = () => innerWidth <= 700;
function room() {
  const l = $("#legend"), low = $(".say").getBoundingClientRect().bottom + 10;
  l.className = ""; if (small()) return;
  for (const c of ["wide", "bare"]) if (l.getBoundingClientRect().top < low) l.classList.add(c);
}
function ribbon() {
  const c = $("#sky"), r = dpr(), w = c.clientWidth, h = c.clientHeight; if (index.length < 2 || !w) return;
  c.width = w * r; c.height = h * r; const x = c.getContext("2d"); x.scale(r, r);
  const a = index[0].t, b = index.at(-1).t, X = d3.scaleLinear([a, b], [0, w]), Y = d3.scaleLinear([0, d3.max(index, d => d.demand) * 1.08], [h - 3, 21]);
  const lum = t => bright(shade(LAND, sun(t, ...mid)));
  for (let i = 0; i < w; i++) { x.fillStyle = shade(LAND, sun(X.invert(i), ...mid)); x.fillRect(i, 0, 1.5, h); }
  const run = (key, wide, pick) => index.slice(1).forEach((d, i) => { x.strokeStyle = pick(lum(d.t)); x.lineWidth = wide; x.lineCap = "round"; x.beginPath(); x.moveTo(X(index[i].t), Y(index[i][key])); x.lineTo(X(d.t), Y(d[key])); x.stroke(); });
  run("wind", 1.8, l => l ? LIGHT.Wind : DARK.Wind); run("solar", 1.8, l => l ? LIGHT.Solar : DARK.Solar); run("demand", 2.4, l => l ? "#15262e" : "#f2f6f7");
  x.font = "600 11.5px Overpass"; x.textBaseline = "top";
  for (let t = Math.ceil(a / 21600) * 21600; t < b; t += 21600) {
    const p = X(t); if (p < 4 || p > w - 46) continue;
    x.fillStyle = lum(t) ? "#15262e" : "#dfe8ec"; x.fillText(clock(t, { minute: undefined }), p + 4, 4); x.globalAlpha = .35; x.fillRect(p, 0, 1, h); x.globalAlpha = 1;
  }
  const p = Math.min(w - 3, Math.max(3, X(data.time))); x.fillStyle = "#ffffff"; x.strokeStyle = "#15262e"; x.lineWidth = 1; x.beginPath(); x.roundRect(p - 2.5, .5, 5, h - 1, 2); x.fill(); x.stroke();
}
function show(d) { data = d; look(); if (mode === "price") legend(); group(); text(); draw(); ribbon(); }

const fits = new ResizeObserver(room); fits.observe($(".say")); fits.observe($("#box"));
let rest = null;
const zoom = d3.zoom().filter(e => !e.button && (!e.ctrlKey || e.type === "wheel") && !(small() && e.touches?.length === 1 && !$("#stage").classList.contains("near"))).on("zoom", e => { view = e.transform; $("#tip").hidden = true; $("#stage").classList.toggle("near", !!rest && (Math.abs(view.k / rest.k - 1) > .03 || Math.hypot(view.x - rest.x, view.y - rest.y) > 14)); stale = true; });
function free() {
  const o = $("#box").getBoundingClientRect(), box = [".name", "header nav", ".say", "#legend", ".views", ".zoom"].map(q => $(q).getBoundingClientRect()).map(r => [r.left - o.left - 8, r.top - o.top - 8, r.right - o.left + 8, r.bottom - o.top + 8]);
  const a = project([-106.6, 36.5]), b = project([-93.5, 25.8]), big = W >= 700;
  const pts = net.lines.filter((l, n) => n % 12 === 0).map(l => [...l.p[0], 0, 0]).concat(EDGE.map(([lo, la, x, y]) => [...project([lo, la]), big ? x : 0, big ? y : y / 2]));
  const most = Math.min((W - 16) / (b[0] - a[0]), (H - 24) / (b[1] - a[1])), mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let best = null;
  for (let k = most; k > most * .55; k *= .97) {
    for (let m = 0; m <= 14; m++) for (let n = 0; n <= 14; n++) {
      const x = W * (.3 + m * .4 / 14) - mid[0] * k, y = H * (.3 + n * .4 / 14) - mid[1] * k; let bad = 0;
      for (const [p, q, u, v] of pts) { const c = p * k + x + u, d = q * k + y + v; if (c < 6 || d < 6 || c > W - 6 || d > H - 6 || box.some(r => c > r[0] && c < r[2] && d > r[1] && d < r[3])) bad++; }
      const far = Math.hypot(m - 7, n - 7);
      if (!best || bad < best.bad || bad === best.bad && k === best.k && far < best.far) best = { bad, far, k, x, y };
    }
    if (!best.bad) break;
  }
  return best;
}
function home(ms = 0) {
  const { k, x, y } = free(), t = d3.zoomIdentity.translate(x, y).scale(k), s = d3.select(map);
  base = k; rest = t; zoom.scaleExtent([k * .7, k * 40]);
  (ms && !still.matches ? s.transition().duration(ms).ease(d3.easeCubicOut) : s).call(zoom.transform, t);
}
function go(f) {
  hot = f;
  const p = project([d3.mean(f.spot, s => s[0]), d3.mean(f.spot, s => s[1])]), k = Math.max(view.k, 3), s = d3.select(map);
  (still.matches ? s : s.transition().duration(900).ease(d3.easeCubicOut)).call(zoom.transform, d3.zoomIdentity.translate(W / 2 - p[0] * k, H / 2 - p[1] * k).scale(k));
  if (innerWidth <= 1040) scrollTo({ top: 0, behavior: still.matches ? "auto" : "smooth" });
}
function size() {
  const s = $("#box"), w = W, h = H; W = s.clientWidth; H = s.clientHeight;
  for (const c of [map, dots, tags]) { c.width = W * dpr(); c.height = H * dpr(); }
  room(); if (w !== W || h !== H) home();
  draw(); ribbon();
}

function point(e) {
  const [x, y] = d3.pointer(e, map), q = view.invert([x, y]), r = (e.pointerType === "touch" ? 18 : 10) / view.k, tip = $("#tip"); let out = null;
  const far = p => Math.hypot(p[0] - q[0], p[1] - q[1]);
  if (mode === "price") {
    const n = d3.least(data.nodes, n => far(project(n)));
    if (n && far(project(n)) < r * 1.3) out = [n[3], n[4] ? `${usd(n[4][0])} to ${usd(n[4][1])} per MWh` : `${usd(n[2])} per MWh`, (d => Math.abs(d) < 1 ? "About the Texas average." : d < 0 ? `$${Math.round(-d)} below the Texas average. Full lines keep power from leaving.` : `$${Math.round(d)} above the Texas average. Full lines keep cheaper power out.`)(n[2] - middle()) + " Published by ERCOT."];
  } else if (mode === "source") {
    let best = null;
    net.plants.forEach((g, i) => { const d = far(g.xy); if (data.gen[i] >= (view.k < 2 ? 60 : 8) && d < r && (!best || d < best[0])) best = [d, g, i]; });
    if (best) out = [best[1].name, `${FUELS[best[1].f] === "Storage" ? "Battery" : FUELS[best[1].f]}, about ${comma(data.gen[best[2]])} of ${comma(best[1].mw)} MW`, "Calculated from ERCOT's live total for this fuel. Live output per plant is not published." + (best[1].exact ? "" : " Shown at the county center.")];
  }
  const n = !out && tree.find(...q, r);
  if (n) {
    const i = n[2], l = net.lines[i], f = data.flow[i], [a, b] = f >= 0 ? [l.a, l.b] : [l.b, l.a], s = FUELS[data.src[i]];
    out = [a && b && a !== b ? `${a} to ${b}` : a || b ? `${l.kv} kV line at ${a || b}` : `${l.kv} kV line`, `About ${comma(Math.abs(f))} MW at ${l.kv} kV`, Math.abs(f) > 2 ? `${data.share[i]}% from ${s === "Storage" ? "batteries" : s.toLowerCase()}. Calculated, live flow per line is not published.` : "Calculated, live flow per line is not published."];
  }
  map.classList.toggle("hit", !!out); tip.hidden = !out; if (!out) return;
  const [b, m, s] = ["b", "span", "em"].map((t, i) => { const el = document.createElement(t); el.textContent = out[i]; return el; });
  tip.replaceChildren(b, m, s);
  tip.style.left = Math.max(8, Math.min(W - tip.offsetWidth - 8, x + 14)) + "px";
  tip.style.top = (y + tip.offsetHeight + 24 > H ? y - tip.offsetHeight - 12 : y + 16) + "px";
}

const saved = new Map(); let want = 0;
async function jump(i) {
  const t = index[i]?.t; if (!t) return;
  live = false; at = i; want = t; $("#scrub").value = i;
  if (!saved.has(t)) { try { saved.set(t, await unzip(FAR + `live/h/${t}.json.gz`)); } catch { return; } if (saved.size > 120) saved.delete(saved.keys().next().value); }
  if (want === t && !live) { show(saved.get(t)); marks(); }
}
async function rows(list) { return (await Promise.all(list.map(d => get(FAR + `live/d/${d}.json`).catch(() => [])))).flat(); }
async function pick(d) {
  stop(); asked = d; say("");
  days = await get(FAR + "live/days.json").catch(() => days);
  const i = days.includes(d) ? await rows([d]) : [];
  if (asked !== d) return;
  if (!i.length) { marks(); return say(`Nothing saved for ${short(d)}. Saved days: ${days.map(short).join(", ")}.`); }
  const clock = t => (t - 21600) % 86400, now = clock(data.time);
  picked = d; index = i; live = false;
  $("#scrub").max = i.length - 1; marks(d);
  await jump(d3.minIndex(i, r => Math.abs(clock(r.t) - now)));
}
const short = d => new Date(d + "T12:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
let asked = null, hush;
function say(s) { const e = $("#daynote"); clearTimeout(hush); e.textContent = s; e.hidden = !s; if (s) hush = setTimeout(() => say(""), 9000); }
function marks(d = dayOf(data.time)) {
  const e = $("#day"); e.min = days[0]; e.max = days.at(-1); if (e.value !== d) e.value = d;
  $("#prev").disabled = d <= days[0]; $("#next").disabled = d >= days.at(-1);
}
const beside = n => { const d = dayOf(data.time), i = days.indexOf(d) + n; if (days[i]) pick(days[i]); };
function icon(on) { $("#play").setAttribute("aria-label", on ? "Pause" : "Play the last day"); $("#play path").setAttribute("d", on ? "M5 3.500h3.500v13H5zM11.500 3.500H15v13h-3.500z" : "M6 3.500v13l10-6.500z"); }
function stop() { clearTimeout(playing); playing = null; icon(false); }
function play() {
  if (playing) return stop();
  icon(true);
  if (live || at >= index.length - 1) at = -1;
  const step = async () => { if (at >= index.length - 1) return picked ? stop() : back(); await jump(at + 1); if (playing) playing = setTimeout(step, index.length < 30 ? 450 : 170); };
  playing = setTimeout(step, 0);
}
async function back() {
  stop(); live = true; want = 0; picked = asked = null;
  const [n, l] = await Promise.all([get(FAR + "live/now.json"), get(FAR + "live/days.json")]), i = (await rows(l.slice(-2))).filter(r => r.t > n.time - 86400);
  if (!live) return;
  days = l; index = i; const s = $("#scrub"); s.max = index.length - 1; s.value = s.max; show(n); marks();
}

async function start() {
  const [us, world, people, n, p] = await Promise.all([get("vendor/counties.json"), get("vendor/world.json"), get("vendor/people.json"), get(FAR + "net.json"), get(FAR + "live/pulse.json").catch(() => null), document.fonts.load("600 14px Overpass")]);
  geo = { us, world, people }; net = n; pulse = p; unpack(); d3.select(map).call(zoom).on("dblclick.zoom", null);
  await back(); legend(); size(); requestAnimationFrame(move);
  setInterval(async () => { try { pulse = await get(FAR + "live/pulse.json"); if (live) text(); } catch {} }, 8000);
  setInterval(() => { if (live && !document.hidden) back().catch(() => {}); }, 20000);
}
document.querySelectorAll("[data-mode]").forEach(b => b.onclick = () => { mode = b.dataset.mode; document.querySelectorAll("[data-mode]").forEach(x => x.setAttribute("aria-pressed", x === b)); if (!data) return; document.documentElement.dataset.view = mode; legend(); group(); text(); draw(); });
const step = n => d3.select(map).transition().duration(250).call(zoom.scaleBy, n);
$("#in").onclick = () => step(1.7); $("#out").onclick = () => step(1 / 1.7); $("#fit").onclick = () => { hot = null; home(600); };
$("#heat").onclick = e => { heat = !heat; e.currentTarget.setAttribute("aria-pressed", heat); draw(); };
$("#scrub").oninput = e => { stop(); const i = +e.target.value; i >= index.length - 1 && !picked ? back() : jump(i); };
$("#day").onchange = e => { const d = e.target.value; if (d > "2000") pick(d); };
$("#prev").onclick = () => beside(-1); $("#next").onclick = () => beside(1);
$("#play").onclick = play; $("#now").onclick = back;
map.addEventListener("pointermove", e => { if (e.pointerType !== "touch" && data) point(e); });
map.addEventListener("click", e => data && point(e));
map.addEventListener("pointerleave", () => $("#tip").hidden = true);
addEventListener("resize", size);
(async function open() {
  try { await start(); } catch (e) {
    console.error(e); $("#headline").textContent = "The live feed is not answering"; $("#lede").textContent = "Trying again every few seconds."; setTimeout(open, 6000);
  }
})();
