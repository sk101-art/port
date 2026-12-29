// ---------- break it: real shards fall, Asta pulls them back in, the agents build it again ----------
const shc = $('shards'),
  shx = shc.getContext('2d');
let SHD = [],
  shS = 0;
function smashOne(el, cx, cy, cap) {
  if (!el.isConnected || !el.classList.contains('on')) return;
  const r = el.getBoundingClientRect(),
    ui = el.dataset.b === 'ui',
    P = ui ? [] : shape(el, cap),
    t = performance.now(),
    max = big ? 9000 : 3400;
  for (const [x, y, z, s] of P) {
    if (SHD.length >= max) break;
    const dx = x - cx,
      dy = y - cy,
      d = Math.hypot(dx, dy) || 1,
      f = (260 + Math.random() * 420) * Math.max(0.35, 1.25 - d / 900);
    SHD.push({
      x,
      y,
      vx: (dx / d) * f + (Math.random() - 0.5) * 160,
      vy: (dy / d) * f * 0.7 - 120 - Math.random() * 300,
      z: Math.max(1.1, z) * (1 + Math.random() * 0.8),
      c: Math.min(7, Math.max(1, (s * 7.4) | 0)),
      t: t + 960 + Math.random() * 520,
      w: 0,
    });
  }
  if (ui) {
    const im = el.querySelector('img'),
      b = im.getBoundingClientRect(),
      q = big ? Math.max(13, Math.sqrt((b.width * b.height) / 1500)) : 11,
      K = im.naturalWidth / b.width;
    let pic = im;
    if (im.complete && K) {
      pic = document.createElement('canvas');
      pic.width = im.naturalWidth;
      pic.height = im.naturalHeight;
      const c = pic.getContext('2d');
      c.filter = 'grayscale(1) brightness(.9)' + (LITE.on ? ' invert(1)' : '');
      c.drawImage(im, 0, 0);
    }
    if (im.complete && K)
      for (let y = 0; y < b.height; y += q)
        for (let x = 0; x < b.width; x += q) {
          const X0 = b.left + x,
            Y0 = b.top + y;
          if (Y0 > h || Y0 < -q) continue;
          const dx = X0 - cx,
            dy = Y0 - cy,
            d = Math.hypot(dx, dy) || 1,
            f = (200 + Math.random() * 460) * Math.max(0.35, 1.25 - d / 900);
          SHD.push({
            x: X0 + q / 2,
            y: Y0 + q / 2,
            vx: (dx / d) * f + (Math.random() - 0.5) * 220,
            vy: (dy / d) * f * 0.7 - 140 - Math.random() * 320,
            z: q / 2,
            c: 8,
            im: pic,
            sx: x * K,
            sy: y * K,
            sz: q * K,
            a: 0,
            va: (Math.random() - 0.5) * 13,
            t: t + 960 + Math.random() * 560,
            w: 0,
          });
        }
  }
  if (el.dataset.b === 'ui') {
    el.done = 0;
    el.querySelectorAll('.piece').forEach((p) => p.remove());
    el.querySelector('.shot').classList.add('wire');
  }
  el.classList.remove('on');
  el.classList.add('q');
  el.seen = 1;
  setTimeout(() => {
    if (el.isConnected && el.classList.contains('q')) queue.push({ el, at: performance.now() });
  }, 1750);
}
const bang = (x, y) => {
  const e = document.createElement('div');
  e.className = 'bang';
  e.style.left = x + 'px';
  e.style.top = y + 'px';
  document.body.append(e);
  setTimeout(() => e.remove(), 900);
};
function smash(els, cx, cy) {
  if (!ext || still) return;
  const busy = new Set(AG.filter((g) => g.job).map((g) => g.job.el)),
    L = els.filter((e) => !busy.has(e));
  if (!L.length) return;
  if (SHD.length === 0) {
    shc.width = w;
    shc.height = h;
  }
  shS = scrollY;
  bang(cx, cy);
  html.classList.remove('quake');
  void html.offsetWidth;
  html.classList.add('quake');
  const A = (e) => {
      const r = e.getBoundingClientRect();
      return Math.max(1, (Math.min(r.right, w) - Math.max(0, r.left)) * (Math.min(r.bottom, h) - Math.max(0, r.top)));
    },
    tot = L.reduce((s, e) => s + A(e), 0),
    room = big ? 8600 : 3200;
  for (const e of L) {
    const r = e.getBoundingClientRect(),
      d = Math.hypot(Math.max(r.left - cx, 0, cx - r.right), Math.max(r.top - cy, 0, cy - r.bottom));
    setTimeout(() => smashOne(e, cx, cy, Math.max(40, Math.min(1500, (room * A(e)) / tot))), d * 0.42);
  }
}
function smashAll() {
  closeAsk();
  closeCard();
  const E = [...document.querySelectorAll('main [data-b].on,#pv [data-b].on,footer [data-b].on')].filter((e) => {
    const r = e.getBoundingClientRect();
    return r.width && r.bottom > 70 && r.top < h && !e.pc_ && !e.parentElement.closest('[data-b].on');
  });
  if (!E.length) return;
  pet.slam = (last - t0) / 1000 + 1;
  hint('Oops. Give me a second.', 2600);
  smash(E, pet.x, pet.y - 20 * pet.z);
}
function stepShards(dt, now) {
  if (!SHD.length) return;
  const ds = scrollY - shS;
  shS = scrollY;
  shx.clearRect(0, 0, w, h);
  const tx_ = pet.x + pet.tip[0],
    ty_ = pet.y + pet.tip[1],
    B8 = [[], [], [], [], [], [], [], [], []];
  pet.aim = [w / 2, h * 0.62];
  SHD = SHD.filter((p) => {
    p.y -= ds;
    if (now < p.t) {
      p.vy += 1500 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.im) p.a += p.va * dt;
      if (p.y > h - 3) {
        p.y = h - 3;
        p.va *= 0.5;
        p.vy *= -0.28;
        p.vx *= 0.7;
      }
    } else {
      const dx = tx_ - p.x,
        dy = ty_ - p.y,
        d = Math.hypot(dx, dy);
      if (d < 16) return false;
      p.w = Math.min(1, p.w + dt * 1.9);
      const v = 420 + p.w * 1500,
        k = Math.min(1, dt * (4 + p.w * 9));
      p.vx += ((dx / d) * v - (dy / d) * v * 0.34 * (1 - p.w) - p.vx) * k;
      p.vy += ((dy / d) * v + (dx / d) * v * 0.34 * (1 - p.w) - p.vy) * k;
      const m = Math.min(1, d / (Math.hypot(p.vx, p.vy) * dt || 1));
      p.x += p.vx * dt * m;
      p.y += p.vy * dt * m;
    }
    B8[p.c].push(p);
    return now < p.t + 2600;
  });
  for (const p of B8.pop()) {
    const s = p.z * (1 - p.w * 0.72),
      C = Math.cos(p.a),
      S = Math.sin(p.a),
      fl = Math.abs(Math.cos(p.a * 1.3)) * 0.75 + 0.25;
    shx.setTransform(C * fl, S * fl, -S, C, p.x, p.y);
    shx.drawImage(p.im, p.sx, p.sy, p.sz, p.sz, -s, -s, s * 2, s * 2);
  }
  shx.setTransform(1, 0, 0, 1, 0, 0);
  B8.forEach((L, c) => {
    if (!L.length) return;
    const n = ((c / 7) * 245) | 0;
    shx.fillStyle = `rgb(${n - 4 > 0 ? n - 4 : 0},${n},${Math.min(255, n + 8)})`;
    for (const p of L) {
      const s = p.z * (1 - p.w * 0.35);
      shx.fillRect(p.x - s, p.y - s, s * 2, s * 2);
    }
  });
  if (!SHD.length) shx.clearRect(0, 0, w, h);
}
// shake him while holding him and the page breaks
let shk = [];
function shake(x) {
  const n = performance.now(),
    l = shk[shk.length - 1];
  if (!l || Math.abs(x - l.x) > 14) {
    const d = l ? Math.sign(x - l.x) : 0;
    if (l && d === l.d) {
      l.x = x;
    } else shk.push({ x, d, n });
    shk = shk.filter((q) => n - q.n < 1100);
    if (shk.length > 6) {
      shk = [];
      setTimeout(smashAll, 30);
    }
  }
}
