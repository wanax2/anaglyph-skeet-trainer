// Clay-target flight model shared by the page (inlined there) and tools/calibrate.js.
// Forces: gravity, quadratic drag, and lift from a spin-stabilised disc whose attitude stays fixed in space.
const G = 9.81, RHO = 1.225;
const AERO = {CD0: 0.08, CL0: 0.1, CLA: 1.4, KI: 0.35, STALL: 0.45};
const CLAY = {
  std:    {m: 0.105, d: 0.110},
  midi:   {m: 0.075, d: 0.090},
  mini:   {m: 0.035, d: 0.060},
  battue: {m: 0.085, d: 0.110, lift: 0.5},
  frag:   {m: 0.012, d: 0.035, lift: 0, cd: 0.6}
};
// Simulate from p0 with speed v0 (m/s), elevation el and azimuth az (rad; az 0 = +z, positive toward +x).
// opts: wind {x,z} m/s, clay type, normal (fixed disc normal; default = launched flat along the velocity), tmax, floor.
function fly(p0, v0, el, az, opts) {
  opts = opts || {};
  const c = CLAY[opts.type || 'std'], A = Math.PI * c.d * c.d / 4, kq = 0.5 * RHO * A / c.m;
  const w = opts.wind || {x: 0, z: 0}, liftK = c.lift === undefined ? 1 : c.lift;
  const dx = Math.sin(az), dz = Math.cos(az), ce = Math.cos(el), se = Math.sin(el);
  const n = opts.normal || [-se * dx, ce, -se * dz];
  const floor = opts.floor === undefined ? 0.05 : opts.floor, tmax = opts.tmax || 14, dt = 1 / 240;
  let p = p0.slice(), v = [v0 * ce * dx, v0 * se, v0 * ce * dz], t = 0;
  const pts = [p.slice()], ts = [0];
  const acc = v => {
    const rx = v[0] - w.x, ry = v[1], rz = v[2] - w.z, sp = Math.hypot(rx, ry, rz) || 1e-9;
    const ux = rx / sp, uy = ry / sp, uz = rz / sp;
    const sa = clamp1(-(n[0] * ux + n[1] * uy + n[2] * uz));            // sin(angle of attack)
    const cl = liftK * (AERO.CL0 + AERO.CLA * Math.max(-AERO.STALL, Math.min(AERO.STALL, Math.asin(sa))));
    const ci = cl - liftK * AERO.CL0, cd = (c.cd || AERO.CD0) + AERO.KI * ci * ci;
    let lx = n[0] + sa * ux, ly = n[1] + sa * uy, lz = n[2] + sa * uz;  // disc normal with the along-flow part removed
    const ll = Math.hypot(lx, ly, lz) || 1; lx /= ll; ly /= ll; lz /= ll;
    const q = kq * sp * sp;
    return [q * (cl * lx - cd * ux), q * (cl * ly - cd * uy) - G, q * (cl * lz - cd * uz)];
  };
  while (t < tmax) {
    const a1 = acc(v), vm = [v[0] + a1[0] * dt / 2, v[1] + a1[1] * dt / 2, v[2] + a1[2] * dt / 2], a2 = acc(vm);
    p = [p[0] + vm[0] * dt, p[1] + vm[1] * dt, p[2] + vm[2] * dt];
    v = [v[0] + a2[0] * dt, v[1] + a2[1] * dt, v[2] + a2[2] * dt];
    t += dt;
    if (p[1] <= floor && v[1] < 0) { p[1] = floor; pts.push(p.slice()); ts.push(t); break; }
    pts.push(p.slice()); ts.push(t);
  }
  return {pts, ts, T: t};
}
function clamp1(x) { return x < -1 ? -1 : x > 1 ? 1 : x; }
if (typeof module !== 'undefined') module.exports = {fly, AERO, CLAY, G};
