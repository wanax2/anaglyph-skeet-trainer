// Solves launch speed and elevation so each presentation meets its regulation or design points in still air.
// Run: node tools/calibrate.js
const {fly, AERO} = require('./physics.js');
const hAt = (tr, p0, d) => { // height when horizontal distance from p0 reaches d (no floor)
  for (let i = 1; i < tr.pts.length; i++) {
    const a = tr.pts[i - 1], b = tr.pts[i];
    const da = Math.hypot(a[0] - p0[0], a[2] - p0[2]), db = Math.hypot(b[0] - p0[0], b[2] - p0[2]);
    if (db >= d) return a[1] + (b[1] - a[1]) * (d - da) / (db - da);
  }
  const l = tr.pts[tr.pts.length - 1];
  return l[1] - 5 * (d - Math.hypot(l[0] - p0[0], l[2] - p0[2])); // never got there: steep penalty slope
};
function solve(p0, d1, h1, d2, h2, v, el, opts) {
  const F = (v, el) => { const tr = fly(p0, v, el, 0, Object.assign({floor: -1e9, tmax: 10}, opts)); return [hAt(tr, p0, d1) - h1, hAt(tr, p0, d2) - h2]; };
  for (let it = 0; it < 60; it++) {
    const f = F(v, el), e = Math.hypot(f[0], f[1]);
    if (e < 1e-4) break;
    const fv = F(v + 0.01, el), fe = F(v, el + 0.0005);
    const a = (fv[0] - f[0]) / 0.01, b = (fe[0] - f[0]) / 0.0005, c = (fv[1] - f[1]) / 0.01, d = (fe[1] - f[1]) / 0.0005;
    const det = a * d - b * c;
    let dv = -(d * f[0] - b * f[1]) / det, de = -(-c * f[0] + a * f[1]) / det;
    const s = Math.min(1, 2 / Math.abs(dv), 0.08 / Math.abs(de));
    v += dv * s; el += de * s;
  }
  const tr = fly(p0, v, el, 0, opts), end = tr.pts[tr.pts.length - 1];
  return {v: +v.toFixed(3), el: +el.toFixed(4), mph: +(v * 2.23694).toFixed(1), carry: +Math.hypot(end[0] - p0[0], end[2] - p0[2]).toFixed(1), T: +tr.T.toFixed(2), err: F(v, el).map(x => +x.toFixed(4))};
}
const m = process.argv[2];
if (m === 'trapcheck') { // ATA: 42 mph, 9-10 ft at 30 ft, lands 49-51 yd. Find the elevation, report the carry.
  const p0 = [0, 0.6, 0];
  let lo = 0.1, hi = 0.6;
  for (let i = 0; i < 50; i++) { const el = (lo + hi) / 2; hAt(fly(p0, 18.776, el, 0, {floor: -1e9}), p0, 9.144) > 2.9 ? hi = el : lo = el; }
  const tr = fly(p0, 18.776, lo, 0), e = tr.pts[tr.pts.length - 1];
  console.log('AERO', AERO, 'trap el', lo.toFixed(4), 'carry m', Math.hypot(e[0], e[2]).toFixed(1), '(target 45.7)', 'T', tr.T.toFixed(2));
} else {
  const d0H = Math.hypot(19.3, 5.49), d0L = Math.hypot(19.3, 4.7);
  console.log('skeet high', solve([0, 3.05, 0], d0H, 4.57, 54.86, 0.05, 21, 0.2));
  console.log('skeet low ', solve([0, 1.07, 0], d0L, 4.57, 54.86, 0.05, 21, 0.3));
  console.log('trap      ', solve([0, 0.6, 0], 9.144, 2.9, 45.7, 0.05, 19, 0.3));
  console.log('crosser   ', solve([0, 7, 0], 36, 12, 72, 5, 30, 0.3));
  console.log('incomer   ', solve([0, 1.5, 0], 24, 10, 48, 0.05, 24, 0.6));
}
