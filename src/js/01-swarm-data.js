// ---------- one swarm: every grain has a spring and a job ----------
const raw = Uint8Array.from(atob('__PORTRAIT__'), (c) => c.charCodeAt(0)),
  N = raw.length / 4,
  ROWS = 133,
  ROLE = { face: 0, pool: 1, pet: 2, rest: 3 };
const f32 = (n) => new Float32Array(n || N),
  X = f32(),
  Y = f32(),
  VX = f32(),
  VY = f32(),
  SZ = f32(),
  AL = f32(),
  AN = f32(),
  MO = f32(),
  SH = f32(),
  hx = f32(),
  hy = f32(),
  tone = f32(),
  r1 = f32(),
  r2 = f32(),
  ink = new Uint16Array(N),
  ag = new Uint8Array(N),
  lx = f32(),
  ly = f32(),
  role = new Uint8Array(N),
  slotOf = new Int32Array(N),
  OUT = f32(N * 8);
const INK = SIG.flatMap((p, s) => Array.from({ length: p.length / 3 }, (_, i) => [p[i * 3] / 10, p[i * 3 + 1] / 10, s]));
const ARROW = [
    [0, -1.1],
    [-0.78, 0.95],
    [0, 0.5],
    [0.78, 0.95],
  ],
  inTri = () => {
    const s = rnd() < 0.5 ? 1 : 3,
      u = Math.sqrt(rnd()),
      v = rnd(),
      a = ARROW[0],
      b = ARROW[s],
      c = ARROW[2];
    return [0, 1].map((k) => a[k] * (1 - u) + b[k] * u * (1 - v) + c[k] * u * v);
  };
const bodyIdx = [],
  faceIdx = [];
for (let i = 0; i < N; i++) {
  hx[i] = (raw[i * 4] - 94 + 0.5) / ROWS;
  hy[i] = (raw[i * 4 + 1] + 0.5) / ROWS;
  tone[i] = raw[i * 4 + 2] / 255;
  r1[i] = rnd();
  r2[i] = rnd();
  ink[i] = (rnd() * INK.length) | 0;
  SH[i] = 0.7;
  [lx[i], ly[i]] = inTri();
  if (raw[i * 4 + 3]) faceIdx.push(i);
  else bodyIdx.push(i);
}
for (const L of [bodyIdx, faceIdx])
  for (let i = L.length; i--;) {
    const j = (rnd() * (i + 1)) | 0;
    [L[i], L[j]] = [L[j], L[i]];
  }
const PET = GUIDE.grains,
  POOL = faceIdx.length;
faceIdx.forEach((i, k) => {
  role[i] = 1;
  slotOf[i] = k;
});
bodyIdx.forEach((i, k) => {
  role[i] = k < PET ? 2 : 3;
  slotOf[i] = k;
});
// patches of the portrait that fold into each agent
const CEN = [];
{
  const d = f32().fill(9);
  CEN.push([hx[bodyIdx[0]], hy[bodyIdx[0]]]);
  while (CEN.length < M) {
    const c = CEN[CEN.length - 1];
    let b = bodyIdx[0];
    for (const i of bodyIdx) {
      const e = (hx[i] - c[0]) ** 2 + (hy[i] - c[1]) ** 2;
      if (e < d[i]) d[i] = e;
      if (d[i] > d[b]) b = i;
    }
    CEN.push([hx[b], hy[b]]);
  }
  for (const i of bodyIdx) {
    let m = 9;
    CEN.forEach((c, j) => {
      const e = (hx[i] - c[0]) ** 2 + (hy[i] - c[1]) ** 2;
      if (e < m) {
        m = e;
        ag[i] = j;
      }
    });
  }
}
