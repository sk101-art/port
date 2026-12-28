// ---------- shapes the swarm can take ----------
const pad = document.createElement('canvas'),
  pc = pad.getContext('2d', { willReadFrequently: true });
function sample(W, H, paint, min) {
  W = Math.max(8, W | 0);
  H = Math.max(8, H | 0);
  pad.width = W;
  pad.height = H;
  pc.fillStyle = '#fff';
  pc.strokeStyle = '#fff';
  paint(pc, W, H);
  const d = pc.getImageData(0, 0, W, H).data;
  let q = min || Math.max(2.4, Math.min(W, H) / 34),
    pts;
  for (;;) {
    pts = [];
    for (let y = 0; y + q <= H + 0.5; y += q)
      for (let x = 0; x + q <= W + 0.5; x += q) {
        let s = 0,
          n = 0;
        for (let b = y | 0; b < y + q && b < H; b += 1 + (q > 6))
          for (let a = x | 0; a < x + q && a < W; a += 1 + (q > 6)) {
            s += d[(b * W + a) * 4 + 3];
            n++;
          }
        const c = s / n / 255;
        if (c > 0.12) pts.push([x + q / 2, y + q / 2, q * 0.54 * Math.sqrt(c), 0.72 + 0.28 * c]);
      }
    if (pts.length <= POOL) break;
    q *= 1.08;
  }
  for (let i = pts.length; i--;) {
    const j = (rnd() * (i + 1)) | 0;
    [pts[i], pts[j]] = [pts[j], pts[i]];
  }
  return pts;
}
const words = (t, W, H) =>
  sample(W, H, (c) => {
    const L = t.split('\n');
    let z = (H / L.length) * 0.86;
    c.font = z + 'px Badge';
    const m = Math.max(...L.map((s) => c.measureText(s).width));
    if (m > W * 0.98) z *= (W * 0.98) / m;
    c.font = z + 'px Badge';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    L.forEach((s, i) => c.fillText(s, W / 2, H / 2 + (i - (L.length - 1) / 2) * z * 1.22));
  });
const ICON = Object.fromEntries(
  ['autosre', 'hermes', 'forex', 'daemon', 'civicpulse'].map((k) => [k, (c, W, H) => logoPaint(k)(c, W, H)]),
);
let form = null;
const setForm = (f) => {
  form = f;
  poolT = performance.now();
};
let poolT = 0;
function numForm(el) {
  const r = el.getBoundingClientRect(),
    cs = getComputedStyle(el),
    W = Math.ceil(r.width),
    H = Math.ceil(r.height);
  return {
    el,
    pts: sample(
      W,
      H,
      (c) => {
        c.font = cs.fontSize + ' Badge';
        const m = c.measureText(el.textContent),
          a = m.fontBoundingBoxAscent,
          b = m.fontBoundingBoxDescent;
        c.fillText(el.textContent, 0, (H - a - b) / 2 + a);
      },
      Math.max(1.7, r.height / 24),
    ),
  };
}
