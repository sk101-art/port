// ---------- turning a piece of the page into grains ----------
const TH = __THUMBS__,
  thumb = (k) => (typeof TH[k] === 'string' ? (TH[k] = Uint8Array.from(atob(TH[k]), (c) => c.charCodeAt(0))) : TH[k]);
const lum = (c) => {
  const m = c.match(/[\d.]+/g);
  return !m || (m.length > 3 && +m[3] < 0.1) ? 1 : (+m[0] * 0.3 + +m[1] * 0.6 + +m[2] * 0.1) / 255;
};
const gcv = document.createElement('canvas'),
  gc = gcv.getContext('2d', { willReadFrequently: true });
function shape(el, cap) {
  // points as [x, y, half size, shade], in window pixels
  if (el.id === 'uni') return uniShape(cap);
  const r = el.getBoundingClientRect(),
    out = [],
    edge = (q, n, sh) => {
      const per = 2 * (q.width + q.height);
      n = Math.min(n, (per / 4) | 0);
      for (let i = 0; i < n; i++) {
        let d = (i / n) * per,
          x,
          y;
        if (d < q.width) {
          x = d;
          y = 0;
        } else if ((d -= q.width) < q.height) {
          x = q.width;
          y = d;
        } else if ((d -= q.height) < q.width) {
          x = q.width - d;
          y = q.height;
        } else {
          x = 0;
          y = q.height - (d - q.width);
        }
        out.push([q.left + x, q.top + y, 1.3, sh]);
      }
    };
  const top = Math.max(r.top, -60),
    bot = Math.min(r.bottom, h + 160),
    lf = Math.max(r.left, 0),
    rt = Math.min(r.right, w),
    W = rt - lf,
    H = bot - top;
  if (W < 4 || H < 4) return out;
  if (el.pc_) {
    const slab = el.closest('[data-ui]'),
      t = thumb(slab.dataset.ui),
      [X0, Y0, PW, PH_] = UI[slab.dataset.ui].find((u) => u[4] === el.pc_),
      q = Math.max(3.2, Math.sqrt((W * H) / cap));
    for (let y = top + q / 2; y < bot; y += q)
      for (let x = lf + q / 2; x < rt; x += q) {
        const a = Math.min(95, ((X0 + ((x - r.left) / r.width) * PW) * 0.96) | 0),
          b = Math.min(59, ((Y0 + ((y - r.top) / r.height) * PH_) * 0.6) | 0);
        out.push([x, y, q * 0.52, 0.1 + (t[b * 96 + a] / 255) * 0.9]);
      }
    return out;
  }
  if (el.dataset.b === 'ui') {
    edge(r, (cap * 0.6) | 0, 0.9);
    return out;
  }
  const svgs = el.querySelectorAll('svg');
  for (const s1 of svgs) {
    const L = [...(s1.querySelector('.cover') || s1).querySelectorAll('path,rect,circle,line')]
        .filter((e) => e.getTotalLength)
        .slice(0, 150),
      ln = L.map((e) => {
        try {
          return e.getTotalLength();
        } catch (x) {
          return 0;
        }
      }),
      tot = ln.reduce((a, b) => a + Math.min(b, 1500), 0) || 1;
    L.forEach((e, i) => {
      const m = e.getScreenCTM();
      if (!m || !ln[i]) return;
      const n = Math.max(2, ((Math.min(ln[i], 1500) / tot) * cap * 0.9) | 0);
      for (let j = 0; j < n; j++) {
        const p = e.getPointAtLength((ln[i] * (j + 0.5)) / n),
          x = p.x * m.a + p.y * m.c + m.e,
          y = p.x * m.b + p.y * m.d + m.f;
        if (x > 0 && x < w && y > -60 && y < h + 160) out.push([x, y, 1.35, 0.85]);
      }
    });
  }
  const boxes = [el, ...el.querySelectorAll('li,div,span,a,button,pre,td')].slice(0, 40);
  for (const b of boxes) {
    if (b.closest('svg') || (b.namespaceURI && b.namespaceURI.includes('svg'))) continue;
    const cs = getComputedStyle(b);
    if (el.dataset.b === 'type' && b === el) continue;
    if (
      parseFloat(cs.borderTopWidth) > 0 ||
      (cs.backgroundImage !== 'none' && b.classList.contains('btn')) ||
      (b.closest('.tags') && b.tagName === 'LI')
    )
      edge(b.getBoundingClientRect(), b === el ? 240 : 70, 0.85);
  }
  gcv.width = W;
  gcv.height = H;
  gc.fillStyle = '#fff';
  let any = 0;
  const tw = document.createTreeWalker(el, 4),
    rg = document.createRange();
  let nd,
    words = 0;
  while ((nd = tw.nextNode()) && words < 260) {
    const pe = nd.parentElement;
    if (!nd.data.trim() || pe.closest('svg,.num')) continue;
    const cs = getComputedStyle(pe),
      sh = lum(cs.color);
    gc.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const mt = gc.measureText('Hg'),
      as = mt.fontBoundingBoxAscent;
    for (const m of nd.data.matchAll(/\S+/g)) {
      if (++words > 260) break;
      rg.setStart(nd, m.index);
      rg.setEnd(nd, m.index + m[0].length);
      const q = rg.getBoundingClientRect();
      if (q.bottom < top || q.top > bot) continue;
      gc.globalAlpha = 0.25 + 0.75 * sh;
      gc.fillText(m[0], q.left - lf, q.top - top + as);
      any = 1;
    }
  }
  if (any) {
    const d = gc.getImageData(0, 0, W | 0, H | 0).data,
      w2 = W | 0,
      h2 = H | 0,
      fs = parseFloat(getComputedStyle(el).fontSize),
      q = fs > 26 ? 2.6 : 2,
      pts = [];
    for (let y = 0; y + q <= h2; y += q)
      for (let x = 0; x + q <= w2; x += q) {
        const o = (((y + q / 2) | 0) * w2 + ((x + q / 2) | 0)) * 4 + 3;
        let a = d[o];
        if (a < 70) a = Math.max(a, d[o + 4] || 0) * 0.8;
        if (a > 70) pts.push([lf + x + q / 2, top + y + q / 2, q * 0.56, Math.max(0.05, (a / 255 - 0.25) / 0.75)]);
      }
    const room = Math.max(200, cap - out.length);
    if (pts.length > room) {
      const st = pts.length / room;
      for (let i = 0; i < room; i++) {
        const p = pts[(i * st) | 0];
        p[2] *= Math.min(1.35, 1 + st * 0.05);
        out.push(p);
      }
    } else out.push(...pts);
  }
  return out;
}
// bat: nearly out of battery. slow: this machine cannot keep up. Either one halves the grains
const LOW = { bat: 0, slow: 0 };
function emit(list) {
  if ((LOW.bat || LOW.slow) && list.length > 60) list = list.filter((g, i) => i % 2 || g[8] === 3);
  // list: x, y, size, shade, launch, land, end, stays on screen when scrolling, where from (0 and 1 are his hands, 2 is his chest)
  const from = gp;
  if (!list.length) return [from, 0];
  for (const g of list) {
    const o = gp * 12;
    GR[o] = g[0];
    GR[o + 1] = g[7] ? g[1] : g[1] + scrollY;
    GR[o + 2] = g[2];
    GR[o + 3] = g[3];
    GR[o + 4] = g[4];
    GR[o + 5] = g[5];
    GR[o + 6] = g[6];
    GR[o + 7] = Math.random();
    const f = Math.random() * 2 - 1;
    GR[o + 8] = Math.sign(f) * Math.pow(Math.abs(f), 0.9) * 0.5;
    GR[o + 9] = 0.5 + Math.random() * 0.32;
    GR[o + 10] = g[7] ? 1 : 0;
    GR[o + 11] = g[8] == null ? gp & 1 : g[8];
    gp = (gp + 1) % NC;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, bC);
  if (gp > from) gl.bufferSubData(gl.ARRAY_BUFFER, from * 48, GR.subarray(from * 12, gp * 12));
  else {
    gl.bufferSubData(gl.ARRAY_BUFFER, from * 48, GR.subarray(from * 12));
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, GR.subarray(0, gp * 12));
  }
  return [from, list.length];
}
// moves where grains already in the air will land, for when their window shifts under them
function nudge([from, n], dy) {
  if (n > NC / 2) return;
  gl.bindBuffer(gl.ARRAY_BUFFER, bC);
  for (let i = 0; i < n; i++) GR[((from + i) % NC) * 12 + 1] += dy;
  const end = Math.min(NC, from + n);
  gl.bufferSubData(gl.ARRAY_BUFFER, from * 48, GR.subarray(from * 12, end * 12));
  if (from + n > NC) gl.bufferSubData(gl.ARRAY_BUFFER, 0, GR.subarray(0, (from + n - NC) * 12));
}
function cast(g, j) {
  // first the agent itself, then its frame, then the content in the order it will appear
  const r = j.el.getBoundingClientRect(),
    fx = !!j.el.closest('#nav'),
    T0 = clock,
    out = [],
    pd = j.el.pc_ ? 0 : 5,
    s = big ? 5.2 : 4.6;
  if (j.fresh) {
    for (let i = 0; i < 110; i++) {
      const [a, b] = inTri(),
        A = -0.5,
        x = a * s,
        y = b * s + s * 1.1,
        t = T0 + Math.random() * 0.22;
      out.push([
        r.left - pd + x * Math.cos(A) - y * Math.sin(A),
        r.top - pd + x * Math.sin(A) + y * Math.cos(A),
        0.9,
        1,
        t,
        T0 + j.pre * (0.72 + Math.random() * 0.2),
        T0 + j.pre + 0.02,
        fx,
      ]);
    }
  }
  const cap = (big ? 1 : 0.6) * (j.el.pc_ ? 900 : Math.min(2300, 650 + (r.width * Math.min(r.height, h)) / 170)),
    box = T0 + j.pre + 0.36,
    nl = Math.max(1, Math.round(r.height / (parseFloat(getComputedStyle(j.el).lineHeight) || r.height)));
  for (const [x, y, z, sh] of shape(j.el, cap)) {
    const u =
        j.type === 'type'
          ? (Math.min(nl - 1, (((y - r.top) / r.height) * nl) | 0) + (x - r.left) / r.width) / nl
          : (y - r.top) / r.height,
      L = box - 0.16 + Math.max(0, Math.min(1, u)) * j.len + Math.random() * 0.06,
      t = T0 + Math.pow(Math.random(), 0.85) * Math.max(0.02, L - 0.46 - T0);
    out.push([x, y, z, sh, t, Math.max(L, t + 0.3), Math.max(L, t + 0.3) + 0.2 + Math.random() * 0.12, fx]);
  }
  emit(out);
}
