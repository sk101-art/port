// ---------- the 24 agents ----------
let glint = 0;
const over = $('over'),
  AG = AGENTS.map((n, i) => {
    const e = document.createElement('div');
    e.className = 'tag';
    e.textContent = n;
    document.body.append(e);
    return { i, n, e, x: 0, y: 0, a: -0.5, s: 9, k: 1, job: null };
  });
let queue = [],
  roostC = [90, 40, 140];
const io = new IntersectionObserver(
  (es) => {
    for (const e of es)
      if (e.isIntersecting && live && !e.target.seen) {
        e.target.seen = 1;
        queue.push({ el: e.target, at: performance.now() });
        io.unobserve(e.target);
      }
  },
  { rootMargin: '0px 0px -4% 0px' },
);
// what was built on an earlier visit is simply there on the next one. The first screen and the skills map always play
let BUILT = new Set();
const laid = new Set(),
  partOf = (e) => {
    if (e.id === 'uni' || e.closest('#top,#nav')) return '';
    const s = e.closest('.plate') || e.closest('section.w,footer');
    return e.closest('#pv') ? `pv-${view.id}-${view.lv}` : s ? s.id : '';
  },
  rebuildAll = () => {
    BUILT = new Set();
    laid.clear();
    try {
      localStorage.removeItem('built');
    } catch (e) {}
  };
try {
  BUILT = new Set(JSON.parse(localStorage.getItem('built') || '[]'));
} catch (e) {}
const watch = () =>
  document.querySelectorAll('[data-b]').forEach((e) => {
    if (!e.seen && BUILT.has(partOf(e))) {
      e.seen = e.done = 1;
      e.classList.replace('q', 'on');
      e.querySelectorAll('.num').forEach((n) => n.classList.add('done'));
      if (e.end) e.end();
      if (e.dataset.end === 'iso' && iso) iso.el.end();
    }
    if (!e.seen) {
      io.unobserve(e);
      io.observe(e);
    }
  });
function pieces(slab) {
  const shot = slab.querySelector('.shot'),
    R = UI[slab.dataset.ui],
    src = slab.querySelector('img').getAttribute('src');
  let left = R.length;
  R.forEach(([x, y, W, H, n], i) => {
    const d = document.createElement('span');
    d.className = 'piece q';
    d.style.cssText = `left:${x}%;top:${y}%;width:${W}%;height:${H}%;background-image:url(${src});background-size:${1e4 / W}% ${1e4 / H}%;background-position:${W > 99.9 ? 0 : (x / (100 - W)) * 100}% ${H > 99.9 ? 0 : (y / (100 - H)) * 100}%`;
    d.dataset.b = 'img';
    d.pc_ = n;
    d.end = () => {
      if (!--left) {
        shot.classList.remove('wire');
        setTimeout(() => shot.querySelectorAll('.piece').forEach((p) => p.remove()), 600);
      }
    };
    shot.append(d);
    queue.push({ el: d, at: performance.now() + 4500 + i * 90 });
  });
}
function finish(j) {
  const el = j.el;
  if (j.ended) return;
  j.ended = 1;
  const part = partOf(el);
  if (part && !laid.has(part)) {
    laid.add(part);
    try {
      localStorage.setItem('built', JSON.stringify([...new Set([...BUILT, ...laid])]));
    } catch (e) {}
  }
  el.classList.add('on');
  el.classList.remove('q');
  el.style.clipPath = '';
  if (j.text != null) el.textContent = j.text;
  if (j.sel) {
    j.sel.style.opacity = 0;
    setTimeout(() => j.sel.remove(), 400);
  }
  if (el.end) el.end();
  if (el.dataset.end === 'iso' && iso) iso.el.end();
  if (el.dataset.b === 'ui') {
    if (!el.done) {
      el.done = 1;
      pieces(el);
    }
  }
}
function take(g) {
  let best = -1,
    bd = 1e9;
  queue.forEach((q, i) => {
    const r = q.el.getBoundingClientRect(),
      d = Math.hypot(r.left - g.x, r.top - g.y);
    if (d < bd) {
      bd = d;
      best = i;
    }
  });
  const q = queue.splice(best, 1)[0];
  {
    const el = q.el,
      ty = el.dataset.b,
      n = ty === 'type' ? el.textContent.length : 0,
      q2 = el.getBoundingClientRect();
    g.job = {
      el,
      ph: g.k < 0.6 ? -1 : 0,
      t: 0,
      type: ty,
      fresh: g.k < 0.6,
      len: ty === 'type' ? Math.min(1.5, 0.35 + n * 0.018) : el.pc_ ? 0.75 : el.id === 'uni' ? 2.4 : q2.height > 200 ? 1 : 0.55,
    };
    if (g.k < 0.6) {
      [g.x, g.y] = homeAt(g.i);
    } else {
      g.job.pre = Math.max(0.25, Math.min(0.55, Math.hypot(q2.left - g.x, q2.top - g.y) / 1500));
      cast(g, g.job);
    }
  }
  if (g.job.type === 'ui' && !q.el.done) q.el.querySelector('.shot').classList.add('wire');
}
function work(g, dt) {
  const j = g.job,
    r = j.el.getBoundingClientRect(),
    part = j.el.pc_;
  j.t += dt;
  if (!r.width || r.bottom < -300 || r.top > h + 300) {
    finish(j);
    g.job = null;
    return null;
  }
  j.rect = r;
  if (j.ph < 0) {
    const X1 = pet.x + pet.tip[0],
      Y1 = pet.y + pet.tip[1],
      near2 = Math.hypot(g.x - X1, g.y - Y1) < 26;
    g.kw = near2 ? 0 : 1;
    if (j.t > 0.8 || (near2 && g.k < 0.2 && j.t > 0.2)) {
      j.ph = 0;
      j.t = 0;
      j.pre = 0.62;
      g.k = 0;
      g.x = r.left - 5;
      g.y = r.top - 5;
      cast(g, j);
    }
    return [X1, Y1, 7.5];
  }
  const pd = part ? 0 : 5,
    L = r.left - pd,
    U = r.top - pd,
    Rr = r.right + pd,
    D2 = r.bottom + pd;
  if (j.ph === 0) {
    g.kw = j.fresh && j.t < j.pre * 0.82 ? 0 : 1;
    if (j.t >= j.pre) {
      j.ph = 1;
      j.t = 0;
      j.sel = document.createElement('div');
      j.sel.className = part ? 'sel part' : 'sel';
      if (part && !big) j.sel.classList.add('mute');
      j.sel.append(document.createElement('i'));
      over.append(j.sel);
    }
    return [L, U, j.fresh ? 60 : 12];
  }
  g.kw = 1;
  const box = (k) => {
    const s = j.sel.style;
    s.left = L + scrollX + 'px';
    s.top = U + scrollY + 'px';
    s.width = (Rr - L) * k + 'px';
    s.height = (D2 - U) * k + 'px';
    j.sel.firstChild.textContent = (part ? part + ' ' : '') + Math.round((Rr - L) * k) + ' × ' + Math.round((D2 - U) * k);
  };
  if (j.ph === 1) {
    const k = soft(j.t / 0.36);
    box(k);
    if (k >= 1) {
      j.ph = 2;
      j.t = 0;
      if (j.type === 'type') {
        j.text = j.el.textContent;
        const a = document.createElement('span'),
          b = document.createElement('span');
        b.style.visibility = 'hidden';
        b.textContent = j.text;
        j.el.replaceChildren(a, b);
        j.a = a;
        j.b = b;
      } else j.el.style.clipPath = 'inset(-40px -40px 100% -40px)';
      j.el.classList.add('on');
      j.el.classList.remove('q');
    }
    return [L + (Rr - L) * k, U + (D2 - U) * k, 40];
  }
  box(1);
  if (j.type === 'type') {
    const n = j.text.length,
      len = j.len,
      k = Math.min(1, j.t / len),
      m = Math.ceil(k * n);
    if (m !== j.m) {
      j.m = m;
      j.a.textContent = j.text.slice(0, m);
      j.b.textContent = j.text.slice(m);
    }
    const rs = j.a.getClientRects(),
      e = rs[rs.length - 1] || r;
    if (k >= 1) {
      finish(j);
      g.job = null;
    }
    return [e.right + 3, e.bottom - 5, 40];
  }
  const k = Math.min(1, j.t / j.len);
  j.el.style.clipPath = `inset(${part ? 0 : -40}px ${part ? 0 : -40}px ${(1 - k) * 100}% ${part ? 0 : -40}px)`;
  if (k >= 1) {
    finish(j);
    g.job = null;
  }
  return [Rr - (Rr - L) * 0.2 * (1 - k), U + (D2 - U) * k, 40];
}
function agents(T, dt, now, ds) {
  let picks = 0;
  clock += dt;
  const call = calling > now;
  for (const g of AG) {
    let X0,
      Y0,
      K = 5,
      s = big ? 5.2 : 4.6;
    if (T < SOLID) {
      const a = (g.i / M) * 6.283;
      g.x = pet.x + Math.cos(a) * 30 * (pet.z || 2);
      g.y = pet.y - 24 * (pet.z || 2) + Math.sin(a) * 30 * (pet.z || 2);
      g.k = T > SOLID - 0.5 ? 1 : 0;
      g.s = 4.4;
      g.out = 1;
      continue;
    }
    if (g.out && !g.job && T < SOLID + 0.25 + g.i * 0.055) {
      const q = (g.i / M) * 6.283 + T * 3,
        R = 30 * pet.z;
      g.x += (pet.x + Math.cos(q) * R - g.x) * Math.min(1, dt * 9);
      g.y += (pet.y - 24 * pet.z + Math.sin(q) * R - g.y) * Math.min(1, dt * 9);
      g.a = q + 1.57;
      continue;
    }
    g.out = 0;
    if (!g.job && queue.length && live && !WK.hold && picks < 4) {
      picks++;
      take(g);
    }
    if (((g.job && g.job.ph < 0) || (!g.job && ((PW.on && PW.r && g.i < 4) || (call && want)))) && hold(g, now)) {
      [g.x, g.y] = homeAt(g.i);
      g.k = 0;
      continue;
    }
    const t = g.job && work(g, dt);
    let home = false;
    if (t) [X0, Y0, K] = t;
    else if (call && want) {
      const q = (g.i / M) * 6.283 + T * 1.1,
        R = 34 + (g.i % 3) * 20;
      X0 = mx + Math.cos(q) * R;
      Y0 = my + Math.sin(q) * R;
      K = 6;
    } else if (PW.on && PW.r && g.i < 4) {
      const r = PW.r;
      X0 = g.i % 2 ? r[2] : r[0];
      Y0 = g.i > 1 ? r[3] : r[1];
      K = 11;
      s = big ? 6 : 5.2;
      g.k = Math.min(1, g.k + dt * 6);
    } else {
      home = true;
      s = 3;
      [X0, Y0] = homeAt(g.i);
      K = 5.2;
      const d = Math.hypot(X0 - g.x, Y0 - g.y);
      if (d < 9 && g.k > 0) {
        if (g.k > 0.9) {
          glint = now;
          SG = Math.max(SG, now + 420);
        }
        g.k = Math.max(0, g.k - dt * 7);
      }
    }
    if (t) g.k += Math.max(-dt * 7, Math.min(dt * 7, (g.kw == null ? 1 : g.kw) - g.k));
    else if (call && want) g.k = Math.min(1, g.k + dt * 6);
    g.s += (s - g.s) * Math.min(1, dt * 3.5);
    const nx = g.x + (X0 - g.x) * Math.min(1, dt * K),
      ny = g.y + (Y0 - g.y) * Math.min(1, dt * K),
      sp = Math.hypot(nx - g.x, ny - g.y) / Math.max(dt, 0.001);
    let A2 = -0.5;
    if (call && want && !t) A2 = Math.atan2(mx - nx, -(my - ny));
    else if (PW.on && !t && PW.r && g.i < 4) A2 = [-0.8, 0.8, -2.4, 2.4][g.i];
    else if (sp > 150 && (!g.job || g.job.ph <= 0)) A2 = Math.atan2(nx - g.x, -(ny - g.y));
    g.a += Math.atan2(Math.sin(A2 - g.a), Math.cos(A2 - g.a)) * Math.min(1, dt * 9);
    g.x = nx;
    g.y = ny;
  }
  tickSign(now);
  for (let i = queue.length; i--;)
    if (now - queue[i].at > 5000) {
      finish(queue[i]);
      queue.splice(i, 1);
    }
  for (const g of AG) {
    const o = T > SOLID + 0.3 && g.job && g.job.ph > 0 && (big || !g.job.el.pc_) ? 1 : 0;
    if (g.o !== o) {
      g.o = o;
      g.e.style.opacity = o;
    }
    if (o) g.e.style.transform = `translate(${Math.min(g.x + 7, w - 90)}px,${g.y + 9}px)`;
  }
}
