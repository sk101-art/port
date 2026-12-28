// 1. paint every part once
function paintGuide({ part, lit, c, g }) {
  part('body', 20, 30, 10, 29, () => {
    // a teardrop chest, bright on the left edge like poured metal, with arrow marks down the front
    const q = c.createLinearGradient(2, 0, 18, 0);
    [
      [0, 0.62],
      [0.18, 1],
      [0.4, 0.74],
      [0.62, 0.94],
      [0.84, 0.5],
      [1, 0.8],
    ].forEach(([k, v]) => q.addColorStop(k, g(v)));
    c.fillStyle = q;
    c.beginPath();
    c.moveTo(10, 0.5);
    c.bezierCurveTo(16.5, 2, 18.6, 9, 16.4, 16);
    c.bezierCurveTo(15, 21, 12, 24.5, 10, 26);
    c.bezierCurveTo(8, 24.5, 5, 21, 3.6, 16);
    c.bezierCurveTo(1.4, 9, 3.5, 2, 10, 0.5);
    c.fill();
    c.strokeStyle = g(0.3);
    c.lineWidth = 0.9;
    for (let k = 0; k < 4; k++) {
      const y = 8 + k * 4,
        r = 4.6 - k * 0.8;
      c.beginPath();
      c.moveTo(10 - r, y);
      c.lineTo(10, y + 2.6);
      c.lineTo(10 + r, y);
      c.stroke();
    }
  });
  part('head', 18, 13, 7, 10, () => {
    // seen from the side, looking right: flat brow, hooked beak
    c.fillStyle = lit(1, 13, 0.7, 1);
    c.beginPath();
    c.moveTo(1.4, 11.6);
    c.bezierCurveTo(0.4, 5, 3, 1, 7.4, 1);
    c.quadraticCurveTo(10.6, 1, 12, 3.6);
    c.lineTo(12, 7.6);
    c.quadraticCurveTo(10.6, 9.6, 11, 12);
    c.closePath();
    c.fill();
    c.fillStyle = g(0.42);
    c.beginPath();
    c.moveTo(11.6, 3.8);
    c.quadraticCurveTo(16.4, 4, 16, 10);
    c.quadraticCurveTo(14.6, 7.6, 11.6, 7.8);
    c.closePath();
    c.fill();
    c.fillStyle = g(0.04);
    c.beginPath();
    c.moveTo(6.6, 3.2);
    c.lineTo(11.4, 4.4);
    c.lineTo(10.6, 6.6);
    c.lineTo(8, 6.2);
    c.closePath();
    c.fill();
    c.fillStyle = g(1);
    c.fillRect(10, 4, 1, 1);
  });
  part('tail', 14, 13, 7, 1, () => {
    for (const [x, l, v] of [
      [3.4, 9.5, 0.55],
      [10.6, 9.5, 0.5],
      [7, 11.8, 0.85],
    ]) {
      c.fillStyle = g(v);
      c.beginPath();
      c.moveTo(6 + (x - 7) * 0.3, 0);
      c.lineTo(8 + (x - 7) * 0.3, 0);
      c.lineTo(x + 2.2, l - 3);
      c.lineTo(x, l);
      c.lineTo(x - 2.2, l - 3);
      c.closePath();
      c.fill();
    }
  });
}
// 2. put the parts together, every frame
// Asta is a hawk of liquid silver. Every wing feather is one of the site's arrows: 12 a side, 24 in all.
function drawPet(T, dt) {
  const p = pet,
    z = p.z,
    S0 = FIG[p.hi ? 'hi' : 'lo'],
    out = [],
    st = p.hi ? 0.5 : 1,
    ease = (k) => Math.min(1, dt * k),
    cmd = p.aim && !p.sleep,
    dn = p.dance > T,
    fast = Math.min(1, Math.max(0, (p.sp || 0) - 40) / 160);
  const vy = (p.y - (p.py == null ? p.y : p.py)) / Math.max(dt, 0.004);
  p.py = p.y;
  p.vy = (p.vy || 0) + (vy - (p.vy || 0)) * ease(6);
  const dive = p.drag ? 0 : Math.min(1, Math.max(0, p.vy - 160) / 300),
    openTo = p.cast === 'up' || cmd || p.drag || dn ? 1 : fast;
  p.wg = (p.wg || 0) + (openTo - (p.wg || 0)) * ease(openTo > (p.wg || 0) ? 7 : 3.2);
  const mv = Math.max(-1, Math.min(1, (p.vx || 0) / 8));
  p.ln = (p.ln || 0) + (mv - (p.ln || 0)) * ease(5);
  // bank into the turn, sway in the dance
  const roll = p.ln * 0.34 + (dn ? Math.sin(T * 4) * 0.22 : 0),
    cr = Math.cos(roll),
    sr = Math.sin(roll),
    rate = p.cast === 'up' ? 2.4 : 5 + fast * 4,
    beat = Math.sin(T * rate),
    bob = -p.wg * (2.2 + beat * 1.3) + (1 - p.wg) * Math.sin(T * 1.7) * 0.22;
  const at = (x, y) => {
    y += bob + 24;
    return [(x * cr - y * sr) * z, (x * sr + y * cr - 24) * z];
  };
  // a band of light slides over the metal
  const push = (x, y, s1, v) => {
    const q = at(x, y),
      f = Math.sin(x * 0.16 + y * 0.12 - T * 1.5),
      k = v < 0.35 ? v : Math.min(1, v * 0.86 + 0.34 * f * f * f * f * f * f);
    out.push([q[0], q[1], s1 * z, k]);
  };
  // the lead arrow: a crest when he rests, and it swings out to point when he commands. Light starts here.
  const up = p.cast === 'up';
  p.beamOn += ((cmd ? 1 : 0) - p.beamOn) * ease(4);
  p.sR = near(p.sR, cmd ? Math.atan2(p.aim[1] - (p.y - 26 * z), p.aim[0] - p.x) : -1.57, ease(6));
  const go = p.beamOn,
    R = 20.5 + 12.5 * go + (up ? 7 : 0) + Math.sin(T * 2.3) * 0.5,
    ca = Math.cos(p.sR),
    sa = Math.sin(p.sR),
    X0 = ca * R,
    Y0 = -26 + sa * R;
  for (let a = -3.5; a <= 3.5; a += st)
    for (let b = -3; b <= 3; b += st) {
      const m = Math.abs(b);
      if (m > (3.9 - a) * 0.42 || a < -3.6 + (3 - m) * 0.62) continue;
      if (Math.abs(a - 1.5) < 0.6 && m < 0.6) p.tipK = out.length;
      const q = at(X0 + ca * a - sa * b, Y0 + sa * a + ca * b);
      out.push([q[0], q[1], st * 0.56 * z, 1]);
    }
  p.tip = at(X0 + ca * 3, Y0 + sa * 3);
  for (const [x, y, s1, v] of S0.tail) push(x * (1 + p.wg * 0.5), -10 + y * (0.78 + p.wg * 0.2), s1, v);
  // feet: gripping when perched, tucked in flight
  for (const sx of [-3, 3])
    for (let k = 0; k < 4 / st; k++) push(sx + (k * st > 2 ? (k % 2 ? 1 : -1) : 0), -5 + k * st * (1 - p.wg * 0.6), st * 0.5, 0.45);
  const wing = (sd) => {
    let o = p.wg;
    if (p.wave > T && sd > 0) o = Math.max(o, 0.9);
    const fl = (up ? 0.25 : 0.5) * beat * (1 - dive) + (p.wave > T && sd > 0 ? Math.sin(T * 8) * 0.3 : 0),
      mix = (a, b) => a + (b - a) * o,
      a1 = mix(1.32, -0.5 + fl + dive * 0.2),
      a2 = mix(1.72, -0.2 + fl * 1.5 + dive * 1.2),
      S = [mix(6.6, 5), -26],
      A = mix(8, 11),
      B = mix(6, 10),
      W1 = [S[0] + Math.cos(a1) * A, S[1] + Math.sin(a1) * A];
    const bone = (u) => {
      const k = u * 2;
      return k < 1
        ? [S[0] + (W1[0] - S[0]) * k, S[1] + (W1[1] - S[1]) * k]
        : [W1[0] + Math.cos(a2) * B * (k - 1), W1[1] + Math.sin(a2) * B * (k - 1)];
    };
    for (let i = 0; i < 12; i++) {
      const u = i / 11,
        [bx, by] = bone(u),
        an = mix(1.6 + u * 0.08, 1.62 + (a2 + 0.12 - 1.62) * u * u),
        L = mix(9 - u * 1.5, 10 + u * 5),
        C = Math.cos(an),
        D = Math.sin(an),
        v = (i % 2 ? 0.66 : 0.95) - (sd > 0 ? 0.06 : 0),
        put = (a, b, s1, q) => push(sd * (bx + C * a - D * b), by + D * a + C * b, s1, q);
      const n = p.hi ? 18 : 9;
      for (let k = 0; k < n; k++) put(((k + 0.5) / n) * (L - 3), 0, p.hi ? 0.62 : 0.84, v * 0.86);
      for (let a = 0; a < 4; a += st) {
        const hw = (4 - a) * 0.5;
        for (let b = -Math.floor(hw / st) * st; b <= hw; b += st) if (a >= (1.6 - Math.abs(b)) * 0.4) put(L - 4 + a, b, st * 0.52, v);
      }
    }
    const n = p.hi ? 22 : 11;
    for (let k = 0; k < n; k++) {
      const q = bone(k / (n - 1));
      push(sd * q[0], q[1], p.hi ? 0.85 : 1.05, 1);
    }
  };
  wing(-1);
  wing(1);
  for (const [x, y, s1, v] of S0.body) push(x, -7 + y * 0.96, s1, v);
  // the head turns to whatever he is looking at
  p.face = (p.face || 1) + ((p.look < -0.12 ? -1 : p.look > 0.12 ? 1 : p.face < 0 ? -1 : 1) - (p.face || 1)) * ease(9);
  for (const [x, y, s1, v] of S0.head) push(x * p.face, -31.5 + y + (p.sleep ? 1.6 : 0), s1, v);
  return out;
}
