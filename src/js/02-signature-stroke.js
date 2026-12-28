// ---------- signature: pen timing and stroke mesh ----------
const PEN = [],
  TUBE = [];
{
  let t = 0;
  for (const p of SIG) {
    const m = p.length / 3;
    if (PEN.length) t += 26;
    for (let i = 0; i < m; i++) {
      let v = 0.55;
      if (i && i < m - 1) {
        const x = p[i * 3],
          y = p[i * 3 + 1],
          a1 = Math.atan2(y - p[i * 3 - 2], x - p[i * 3 - 3]),
          a2 = Math.atan2(p[i * 3 + 4] - y, p[i * 3 + 3] - x);
        v =
          (1.7 / (1 + 4.5 * Math.abs(Math.atan2(Math.sin(a2 - a1), Math.cos(a2 - a1))))) *
          Math.min(1, 0.45 + Math.min(i, m - i) * 0.07);
      }
      if (i) t += 1 / v;
      PEN.push([p[i * 3] / 10, p[i * 3 + 1] / 10, p[i * 3 + 2] / 10, t, i]);
    }
  }
  for (const q of PEN) q[3] /= t;
  const wd = PEN.map((q) => q[2]);
  PEN.forEach((q, i) => {
    let s = 0,
      k = 0;
    for (let d = -7; d <= 7; d++) {
      const p = PEN[i + d];
      if (p && p[4] - q[4] === d) {
        s += wd[i + d] * (8 - Math.abs(d));
        k += 8 - Math.abs(d);
      }
    }
    q[2] = s / k;
  });
  const nor = (i) => {
      const a = PEN[i][4] ? PEN[i - 1] : PEN[i],
        b = PEN[i + 1] && PEN[i + 1][4] ? PEN[i + 1] : PEN[i],
        x = b[0] - a[0],
        y = b[1] - a[1],
        l = Math.hypot(x, y) || 1;
      return [-y / l, x / l];
    },
    V = (q, n) => TUBE.push(q[0], q[1], n[0], n[1], q[2], q[3]);
  PEN.forEach((q, i) => {
    const last = !PEN[i + 1] || !PEN[i + 1][4];
    if (q[4] === 0 || last)
      for (const c of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, -1],
        [1, 1],
        [-1, 1],
      ])
        V(q, c);
    if (q[4]) {
      const l = PEN[i - 1],
        a = nor(i - 1),
        b = nor(i),
        m = (n) => [-n[0], -n[1]];
      V(l, a);
      V(l, m(a));
      V(q, b);
      V(q, b);
      V(l, m(a));
      V(q, m(b));
    }
  });
}
