// ---------- the scale: three college years as fine ticks, with a needle you can drag ----------
const G1 = 'Kendriya Vidyalaya K R Puram',
  G2 = 'Kendriya Vidyalaya DRDO',
  ROLES = [
    {
      g: 0,
      t: 'House CCA Vice Captain',
      y: 'Class 6, secondary, 2017–18 AY',
      a: 0,
      b: 1,
      d: 'CCA means co-curricular activities.',
      w: G1,
      e: [],
    },
    { g: 0, t: 'House Vice Captain', y: 'Class 8, secondary, 2019–20 AY', a: 2, b: 3, d: '', w: G1, e: [] },
    { g: 0, t: 'School Vice Captain', y: 'Class 9, secondary, 2020–21 AY', a: 3, b: 4, d: '', w: G1, e: [] },
    { g: 0, t: 'School Captain', y: 'Class 10, secondary, 2021–22 AY', a: 4, b: 5, d: '', w: G1, e: [] },
    { g: 1, t: 'House Vice Captain', y: 'Class 11, senior secondary, 2022–23 AY', a: 5, b: 6, d: '', w: G2, e: [] },
    {
      g: 1,
      t: 'School CCA Captain',
      y: 'Class 12, senior secondary, 2023–24 AY',
      a: 6,
      b: 7,
      d: 'Led co-curricular activities for the whole school.',
      w: G2,
      e: [],
    },
    {
      g: 2,
      t: 'Winner, Turn Coat Competition',
      y: 'SARGAM 2024',
      a: 7,
      b: 7.45,
      d: 'A debate where you argue one side, then switch and argue against yourself.',
      e: [],
    },
    {
      g: 2,
      t: 'President, STEM Club',
      y: '2024–25 AY',
      a: 7,
      b: 8,
      d: 'Led the club and hosted four events.',
      e: [
        ['E-Wasted', 'Turning electronic waste into something useful'],
        ['Nexus', 'Maths and real-life code breaking'],
        ['Builder’s Asylum', 'Design a structure, then test it'],
        ['Lost Satellite', 'Crack ciphers to find it'],
      ],
    },
    {
      g: 2,
      t: 'Secretary, Mobile App Development Club',
      y: '2025–26 AY',
      a: 8,
      b: 9,
      d: 'Ran the club’s two events that year.',
      e: [
        ['Git Out', 'One-day hackathon: a Git escape room, then build and pitch'],
        ['Appsylum', 'A contest for creative app ideas'],
      ],
    },
    {
      g: 2,
      t: 'Co-host, Game Design, Quantum X',
      y: '2025–26 AY',
      a: 8.45,
      b: 9,
      d: 'Ran the Game Design track at a national-level tech event.',
      e: [],
    },
    {
      g: 2,
      t: 'Runner-up, Tech Debate, Quantum X',
      y: 'Quantum X 2026, 2025–26 AY',
      a: 8.62,
      b: 8.98,
      d: 'Second place in the technology debate at the national-level event.',
      e: [],
    },
    {
      g: 2,
      t: 'President, Mobile App Development Club',
      y: '2026–27 AY',
      a: 9,
      b: 10,
      d: 'Runs the club, its events and its Instagram series.',
      e: [
        ['Daemon Hour', 'Two days: a workshop, then a hackathon run as a live game'],
        ['App of the Week', 'One useful everyday app, every Sunday'],
      ],
    },
  ],
  YR = 10,
  CLS = [
    'Class 6',
    'Class 7',
    'Class 8',
    'Class 9',
    'Class 10',
    'Class 11',
    'Class 12',
    'Engineering, year 1',
    'Engineering, year 2',
    'Engineering, year 3',
  ],
  AY = (i) => `${2017 + i}–${18 + i}`;
const SC = { on: -1, n: 9.5, to: 9.5, v: 0, H: null, V: null, mx: -1, drag: 0, auto: 1, at: 0, box: null };
$('rail').outerHTML =
  `<div id="rail" class="scale q" data-b="img"><div class="sdet" aria-live="polite"><div><h3 id="srole"></h3><p id="syear"></p><p id="sdesc"></p></div><ul id="sev"></ul></div><div class="sbed"><canvas id="ticks" aria-hidden="true"></canvas><span id="smon" aria-hidden="true"></span></div><div class="syrs" aria-hidden="true">${Array.from({ length: YR }, (_, i) => `<span>${AY(i)}</span>`).join('')}</div><div class="srol" role="group" aria-label="Roles">${['Secondary school', 'Senior secondary school', 'Engineering college'].map((n, g) => `<div><h3>${n}</h3>${ROLES.map((r, i) => (r.g === g ? `<button type="button" data-i="${i}" aria-pressed="false">${r.t}</button>` : '')).join('')}</div>`).join('')}</div></div>`;
function setRole(i, move) {
  if (i === SC.on) return;
  SC.on = i;
  const r = ROLES[i];
  $('srole').textContent = r.t;
  $('syear').textContent = r.y;
  $('sdesc').textContent = [r.w ? r.w + '.' : '', r.d].filter(Boolean).join(' ');
  $('sev').replaceChildren(
    ...r.e.map(([a, b], k) => {
      const l = document.createElement('li'),
        x = document.createElement('b'),
        y = document.createElement('span');
      x.textContent = a;
      y.textContent = b;
      l.append(x, y);
      l.style.animationDelay = k * 0.07 + 's';
      return l;
    }),
  );
  document.querySelectorAll('.srol button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  if (move) SC.to = (r.a + r.b) / 2;
}
const roleAt = (t) => {
  let best = -1,
    bw = 99;
  ROLES.forEach((r, i) => {
    if (t >= r.a && t <= r.b && r.b - r.a < bw) {
      bw = r.b - r.a;
      best = i;
    }
  });
  return best;
};
{
  const bed = document.querySelector('.sbed'),
    T_ = (e) => {
      const r = bed.getBoundingClientRect();
      return Math.max(0, Math.min(YR, ((e.clientX - r.left) / r.width) * YR));
    };
  bed.onpointerdown = (e) => {
    SC.drag = 1;
    SC.auto = 0;
    SC.idle = performance.now();
    bed.setPointerCapture(e.pointerId);
    SC.to = T_(e);
    setRole(roleAt(SC.to));
  };
  bed.onpointermove = (e) => {
    SC.mx = T_(e);
    if (SC.drag) {
      SC.to = SC.mx;
      SC.idle = performance.now();
      setRole(roleAt(SC.to));
    }
  };
  bed.onpointerup = bed.onpointercancel = () => {
    SC.drag = 0;
  };
  bed.onpointerleave = () => (SC.mx = -1);
  document.querySelector('.srol').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      SC.auto = 0;
      SC.idle = performance.now();
      setRole(+b.dataset.i, 1);
      if (still) drawScale(0.03, 1);
    }
  };
}
setRole(11, 1);
function drawScale(dt, all) {
  const c = $('ticks'),
    r = c.getBoundingClientRect();
  if (!r.width || (!all && (r.bottom < 0 || r.top > h))) return;
  const D = Math.min(2, devicePixelRatio || 1),
    W = r.width,
    Hh = r.height,
    sub = W > 700 ? 24 : 9,
    n = YR * sub + 1,
    now = performance.now();
  if (c.width !== Math.round(W * D) || !SC.H || SC.H.length !== n) {
    c.width = Math.round(W * D);
    c.height = Math.round(Hh * D);
    SC.H = new Float32Array(n).fill(8);
    SC.V = new Float32Array(n);
  }
  if (!SC.auto && now - SC.idle > 12000 && !SC.drag) SC.auto = 1;
  if (SC.auto && !all && now - SC.at > 4600) {
    SC.at = now;
    setRole((SC.on + 1) % ROLES.length, 1);
  }
  const w0 = SC.drag ? 22 : 7;
  {
    const a = 1 + 2 * w0 * dt + w0 * w0 * dt * dt;
    SC.v = (SC.v + (SC.to - SC.n) * w0 * w0 * dt) / a;
    SC.n += SC.v * dt;
    if (all) SC.n = SC.to;
  }
  const x = c.getContext('2d'),
    B = Hh * 0.66,
    R = ROLES[SC.on];
  x.setTransform(D, 0, 0, D, 0, 0);
  x.clearRect(0, 0, W, Hh);
  const px = (t) => 1 + (t / YR) * (W - 2),
    up = B - 14;
  for (let i = 0; i < n; i++) {
    const t = i / sub,
      yr = i % sub === 0,
      mo = i % (sub / 3) === 0;
    let L = yr ? 30 : mo ? 15 : 8,
      on = 0;
    if (t >= R.a && t <= R.b) {
      on = Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, (t - R.a) / (R.b - R.a)))), 0.45);
      L += on * up * 0.42;
    }
    const dn = t - SC.n,
      wv = Math.exp((-dn * dn) / 0.1);
    L += wv * up * 0.34;
    if (SC.mx >= 0 && !SC.drag) {
      const m = t - SC.mx;
      L += Math.exp((-m * m) / 0.07) * up * 0.2;
    }
    L = Math.min(L, up);
    if (all) {
      SC.H[i] = L;
    } else {
      const k = 90,
        z = 13;
      SC.V[i] += ((L - SC.H[i]) * k - SC.V[i] * z) * dt;
      SC.H[i] += SC.V[i] * dt;
    }
    const H1 = Math.max(3, SC.H[i]),
      X = Math.round(px(t) * D) / D,
      g = Math.min(1, 0.26 + (yr ? 0.3 : mo ? 0.12 : 0) + on * 0.42 + wv * 0.5),
      q = x.createLinearGradient(0, B - H1, 0, B);
    q.addColorStop(0, `rgba(255,255,255,${g})`);
    q.addColorStop(0.55, `rgba(170,179,194,${g * 0.85})`);
    q.addColorStop(1, `rgba(90,98,112,${g * 0.5})`);
    x.fillStyle = q;
    x.fillRect(X, B - H1, 1, H1);
    const m = x.createLinearGradient(0, B + 4, 0, B + 4 + H1 * 0.5);
    m.addColorStop(0, `rgba(200,208,220,${g * 0.22})`);
    m.addColorStop(1, 'rgba(200,208,220,0)');
    x.fillStyle = m;
    x.fillRect(X, B + 4, 1, H1 * 0.5);
  }
  const N = px(SC.n),
    gl = x.createRadialGradient(N, B - up * 0.55, 0, N, B - up * 0.55, up * 0.9);
  gl.addColorStop(0, 'rgba(244,247,252,.16)');
  gl.addColorStop(1, 'rgba(244,247,252,0)');
  x.fillStyle = gl;
  x.fillRect(N - up, 0, up * 2, Hh);
  const q = x.createLinearGradient(0, 6, 0, B + 10);
  q.addColorStop(0, '#fff');
  q.addColorStop(0.5, '#c3cad6');
  q.addColorStop(0.54, '#6c7482');
  q.addColorStop(1, '#eef1f6');
  x.fillStyle = q;
  x.fillRect(N - 1.25, 10, 2.5, B);
  SC.box = [r.left + N, r.top + 12];
  const s = $('smon'),
    mi = Math.max(0, Math.min(YR - 1, Math.floor(SC.n))),
    tx = CLS[mi] + ', ' + AY(mi);
  if (s.textContent !== tx) s.textContent = tx;
  s.style.transform = `translate(${N + 250 > W ? N - 250 : N + 36}px,22px)`;
}
if (still || !ext) {
  drawScale(0.03, 1);
  addEventListener('resize', () => drawScale(0.03, 1));
}
