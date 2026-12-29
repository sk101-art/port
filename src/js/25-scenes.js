// ---------- scenes: Asta builds his windows, powers up to think, writes his answers, and turns the lights on ----------
// one scene plays at a time. step(t, dt) returns where he should be and what he works on, or nothing once it is over
const ACT = { s: null, t: 0 },
  // his answers: think (drawing power in), shot (one pulse from the chest), write (both palms on the text)
  TALK = { ph: '', t: 0, em: 0, hold: 0, at: null },
  // the light theme: a circle of light with its middle and radius in window pixels. k is the strength of the rays, e of the bright rim
  LITE = { r: 0, x: 0, y: 0, k: 0, e: 0, on: 0 };
const canAct = () => ext && !still && live && pet.up,
  mid = (r) => [(r.left + r.right) / 2, (r.top + r.bottom) / 2],
  toward = (v, to, k) => v + (to - v) * Math.min(1, k),
  play = (s) => {
    const was = ACT.s;
    ACT.s = null;
    if (was && was.end) was.end();
    ACT.s = s;
    ACT.t = 0;
  };
// a place next to a box where his beams reach it and never cross his legs. Prefers the side away from what was picked
function beside(b, y, src) {
  const z = pet.z,
    fits = { r: b.right + z * 46 < w, l: b.left - z * 46 > 0 },
    sd = src && (src[0] + src[2]) / 2 > (b.left + b.right) / 2 ? 'l' : 'r',
    s = fits[sd] ? sd : fits.r ? 'r' : fits.l ? 'l' : '';
  if (!s) return [Math.max(z * 18, b.left + z * 17), b.top - 6];
  return [s === 'r' ? b.right + z * 30 : b.left - z * 30, Math.max(z * GUIDE.height + 74, Math.min(h - 14, y + z * 32))];
}
function actShow(dt, now, T) {
  const p = pet;
  tickOps(dt, now);
  if (ACT.s) {
    // the Skills scene gives way. If its beam had already landed, the loop simply stays lit
    if (UP.ph) {
      if (UP.ph === 3 && UP.front > 0) UP.front = 9;
      UP.ph = UP.wait = 0;
    }
    ACT.t += dt;
    const s = ACT.s,
      o = s.step(ACT.t, dt, now, T);
    if (o) return o;
    if (ACT.s === s) play(null);
  }
  return talkShow(dt, now, T) || uniShow(dt, now, T);
}
// grains leave something on the page and stream into his chest
function drain(r, n, spread = 0) {
  const L = [];
  for (let i = 0; i < n; i++) {
    const t = clock + Math.random() * spread,
      e = t + 0.42 + Math.random() * 0.3;
    L.push([r[0] + Math.random() * (r[2] - r[0]), r[1] + Math.random() * (r[3] - r[1]), 1.5, 1, t, e, e, 1, 3]);
  }
  emit(L);
}

// a window as points, without the parts of it that are scrolled out of sight
function pane(el, cap) {
  const b = el.getBoundingClientRect();
  return shape(el, cap).filter(([x, y]) => x > b.left - 2 && x < b.right + 2 && y > b.top - 2 && y < b.bottom + 2);
}

// ---------- a window is drawn by his palms, then switched on by his chest ----------
function forge(el, src) {
  if (!canAct()) return;
  const strong = el.id === 'ask',
    b = el.getBoundingClientRect(),
    t0_ = src ? 0.4 : 0.1,
    hit = strong ? 0.92 : t0_ + 0.5,
    over_ = strong ? 1.5 : hit + 0.45,
    c = mid(b),
    side = strong ? [Math.max(pet.z * 20, Math.min(w - pet.z * 20, pet.x > w / 2 ? b.right + 6 : b.left - 6)), b.top - 8] : beside(b, c[1], src),
    // the light spreads from where the beam lands
    from = strong ? [b.width / 2, b.height / 2] : [side[0] < c[0] ? 0 : b.width, b.height * 0.4],
    far = Math.hypot(b.width, b.height),
    L = [];
  if (b.width < 10) return;
  for (const [x, y, z, s] of pane(el, big ? 2200 : 1100)) {
    const u = (x - b.left) / b.width,
      a = clock + t0_ + (pet.x > c[0] ? 1 - u : u) * 0.3 + Math.random() * 0.05;
    L.push([x, y, z, s, a, a + 0.3 + Math.random() * 0.08, clock + hit + 0.3 + Math.random() * 0.2, 1]);
  }
  emit(L);
  el.classList.add('forging');
  el.style.setProperty('--fx', from[0] + 'px');
  el.style.setProperty('--fy', from[1] + 'px');
  el.style.setProperty('--fr', '0px');
  let rung = 0;
  play({
    step(t, dt, now, T) {
      const p = pet;
      if (t > over_ || !el.classList.contains('up')) return null;
      if (t > hit) {
        const k = soft((t - hit) / 0.42);
        el.style.setProperty('--fr', far * 1.05 * k + 'px');
        if (!rung) {
          rung = 1;
          el.classList.add('forged');
          if (strong) p.rings = [[-1, T, 0.45, 40], [1, T, 0.8, 130]];
        }
      }
      if (strong) {
        p.charge = t < 0.5 ? 0 : t < 0.86 ? Math.min(1, (t - 0.5) / 0.3) : toward(p.charge, 0, dt * 22);
        p.blast = t > 0.84 && t < 1.2 ? toward(p.blast, 1, dt * 26) : toward(p.blast, 0, dt * 12);
      }
      return { at: side, aim: src && t < 0.42 ? [(src[0] + src[2]) / 2, (src[1] + src[3]) / 2] : t < over_ - 0.12 ? mid(el.getBoundingClientRect()) : null };
    },
    end() {
      pet.charge = pet.blast = 0;
      el.classList.remove('forging');
      setTimeout(() => el.classList.remove('forged'), 500);
    },
  });
}
// closing a window: it goes back to grains and he takes them in again
function unforge(el) {
  if (!canAct() || (ACT.s && el.classList.contains('forging'))) return;
  const L = [];
  for (const [x, y, z] of pane(el, big ? 700 : 350)) {
    const a = clock + Math.random() * 0.14,
      e = a + 0.36 + Math.random() * 0.24;
    L.push([x, y, Math.max(1.3, z), 1, a, e, e, 1, 3]);
  }
  emit(L);
}

// ---------- thinking and writing ----------
function talkShow(dt, now, T) {
  const p = pet,
    W = WRT,
    on = PW.busy || W || TALK.hold > clock,
    box = card.classList.contains('up') ? card : $('stage').classList.contains('up') ? $('said') : null;
  if (!on || !box || TR) {
    if (TALK.ph) {
      TALK.ph = '';
      p.charge = p.blast = 0;
    }
    return null;
  }
  TALK.t += dt;
  const go = (ph) => {
      TALK.ph = ph;
      TALK.t = 0;
    },
    text = W && W.txt;
  if (!TALK.ph || (TALK.ph === 'write' && PW.busy && !W)) go('think');
  const b = box.getBoundingClientRect(),
    src = box === card ? PW.r : null,
    line = (box === card ? $(text ? 'cans' : 'casked') : box).getBoundingClientRect(),
    rest = line.height ? [line.left + Math.min(line.width, 260) / 2, Math.min(line.top + 14, b.bottom - 20)] : mid(b),
    want_ = TALK.ph === 'write' && W && W.at ? W.at : rest;
  TALK.at = TALK.at && TALK.box === box ? TALK.at.map((v, i) => toward(v, want_[i], dt * 13)) : want_;
  TALK.box = box;
  const out = { at: beside(b, TALK.at[1], src), aim: TALK.at };
  if (TALK.ph === 'think') {
    // he draws on the thing that was picked: it glows, and its power runs into his chest
    p.blast = 0;
    p.charge = toward(p.charge, 0.62 + 0.24 * Math.sin(TALK.t * 5), dt * 5);
    if (now - TALK.em > 45) {
      TALK.em = now;
      const q = src || $('f').getBoundingClientRect();
      drain(src ? src : [q.left, q.top, q.right, q.bottom], big ? 15 : 8, 0.05);
    }
    if (text && TALK.t > 0.3) {
      go('shot');
      p.rings = [[-1, T, 0.4, 36], [1, T + 0.06, 0.6, 60]];
    }
  } else if (TALK.ph === 'shot') {
    p.charge = toward(p.charge, 0, dt * 26);
    p.blast = toward(p.blast, 0.9, dt * 28);
    if (TALK.t > 0.3) go('write');
  } else {
    p.charge = 0;
    p.blast = p.blast < 0.06 ? 0 : toward(p.blast, 0, dt * 24);
  }
  return out;
}
// the letters of a piece of text as points, so that his grains can land as those letters
function glyphs(el, node, a, b) {
  const cs = getComputedStyle(el),
    box = el.getBoundingClientRect(),
    font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`,
    rg = document.createRange(),
    q = 1.6,
    pts = [];
  let at = null;
  for (const m of node.data.slice(a, b).matchAll(/\S+/g)) {
    rg.setStart(node, a + m.index);
    rg.setEnd(node, a + m.index + m[0].length);
    const r = rg.getBoundingClientRect();
    if (!r.width || r.bottom < box.top || r.top > box.bottom + 2) continue;
    const W = Math.ceil(r.width) + 2,
      H = Math.ceil(r.height);
    gcv.width = W;
    gcv.height = H;
    gc.font = font;
    gc.fillStyle = '#fff';
    gc.fillText(m[0], 0, gc.measureText('Hg').fontBoundingBoxAscent);
    const d = gc.getImageData(0, 0, W, H).data;
    for (let y = q / 2; y < H; y += q)
      for (let x = q / 2; x < W; x += q) {
        const v = d[((y | 0) * W + (x | 0)) * 4 + 3];
        if (v > 80) pts.push([r.left + x, r.top + y, v / 255]);
      }
    at = [r.right, r.top + r.height / 2];
  }
  return [pts, at];
}
// writes text as it arrives. Each word leaves his palms as grains, lands as its own letters, and only then turns into real text
let WRT = null;
const hush = () => WRT && WRT.stop();
function writer(el, done) {
  hush();
  const plain = !canAct(),
    a = document.createElement('span'),
    b = document.createElement('span'),
    fl = [];
  b.style.visibility = 'hidden';
  let n = 0,
    m = 0,
    fin = 0,
    began = 0,
    top = null;
  const me = {
    txt: '',
    at: null,
    set: (t) => (me.txt = t),
    end: () => (fin = 1),
    stop() {
      clearInterval(id);
      if (WRT === me) WRT = null;
    },
  };
  const id = setInterval(() => {
    const full = me.txt;
    if (plain) {
      if (full) el.textContent = full;
    } else {
      if (!full || TALK.ph !== 'write') return;
      if (!began) {
        began = 1;
        el.replaceChildren(a, b);
      }
      while (fl.length && fl[0][1] <= clock) n = fl.shift()[0];
      m = Math.min(m, full.length);
      n = Math.min(n, m);
      let e = Math.min(full.length, m + Math.max(3, ((full.length - m) / 22) | 0));
      while (e < full.length && !/\s/.test(full[e])) e++;
      // a word that is still arriving waits for its last letter
      if (e === full.length && !fin) while (e > m && !/\s/.test(full[e - 1])) e--;
      const fresh = e > m;
      a.textContent = full.slice(0, n);
      b.textContent = full.slice(n, Math.max(m, e));
      if (fresh) el.scrollTop = 1e5;
      // the window grows as he writes. Letters still in the air follow their line
      const y = el.getBoundingClientRect().top - el.scrollTop;
      if (top != null && Math.abs(y - top) > 0.4) for (const f of fl) nudge(f[2], y - top);
      top = y;
      if (fresh) {
        const [P, at] = glyphs(el, b.firstChild, m - n, e - n);
        if (at) me.at = at;
        const air = emit(
          P.map(([x, y, s]) => {
            const t = clock + Math.random() * 0.07;
            return [x, y, 0.92, 0.55 + 0.45 * s, t, t + 0.27 + Math.random() * 0.08, clock + 0.4, 1];
          }),
        );
        fl.push([e, clock + 0.38, air]);
        m = e;
      }
    }
    if (fin && (plain || (n >= full.length && !fl.length))) {
      el.textContent = full;
      me.stop();
      if (done) done();
    }
  }, 32);
  return (WRT = me);
}
// buttons that follow an answer are built by the same hands, before he lowers them
function finishWith(el) {
  if (!canAct() || !el.getBoundingClientRect().height) return;
  TALK.hold = clock + 0.55;
  const L = [];
  for (const [x, y, z, s] of pane(el, 500)) {
    const t = clock + Math.random() * 0.12;
    L.push([x, y, z, s, t, t + 0.26 + Math.random() * 0.1, clock + 0.5 + Math.random() * 0.15, 1]);
  }
  emit(L);
}

// ---------- his chest beam breaks things, and his palms write the letter ----------
function chestShot(r, hit) {
  if (!canAct()) return hit();
  const b = { left: r[0], top: r[1], right: r[2], bottom: r[3] },
    c = [(r[0] + r[2]) / 2, Math.max(60, Math.min(h - 40, (r[1] + r[3]) / 2))],
    at = beside(b, c[1]);
  let done = 0;
  play({
    step(t, dt, now, T) {
      const p = pet;
      if (t > 1.35) return null;
      p.dim = toward(p.dim || 0, t < 0.62 ? 0.45 : 0, dt * 5);
      p.charge = t < 0.62 ? Math.min(1, t / 0.5) : toward(p.charge, 0, dt * 20);
      p.blast = t > 0.62 && t < 1.05 ? toward(p.blast, 1, dt * 28) : toward(p.blast, 0, dt * 10);
      if (t > 0.72 && !done) {
        done = 1;
        p.rings = [[-1, T, 0.45, 40], [1, T, 0.8, 120]];
        hit();
      }
      return { at, aim: c };
    },
    end() {
      pet.charge = pet.blast = pet.dim = 0;
      if (!done) {
        done = 1;
        hit();
      }
    },
  });
}
function pointAt(el, s) {
  if (!canAct()) return;
  play({
    step: (t) => {
      const b = el.getBoundingClientRect();
      return t < s ? { at: beside(b, mid(b)[1]), aim: mid(b) } : null;
    },
  });
}

// ---------- light and dark ----------
const sheet = $('lite'),
  lamp = $('lamp'),
  canLight = CSS.supports('backdrop-filter', 'invert(1)') || CSS.supports('-webkit-backdrop-filter', 'invert(1)'),
  reachOf = (x, y) => Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 60;
// the sheet turns every colour under it over, so the whole site has a light side without a second set of colours.
// Photos are turned over once more, so they still look like themselves
function setLight(r) {
  LITE.r = r;
  const full = r >= 1e4;
  sheet.style.display = r > 0 ? 'block' : 'none';
  const cp = full ? 'none' : `circle(${Math.max(0, r)}px at ${LITE.x}px ${LITE.y}px)`;
  sheet.style.clipPath = cp;
  html.classList.toggle('light', full);
  document.querySelectorAll('.shot').forEach((e) => {
    const b = e.getBoundingClientRect(),
      c = mid(b);
    e.classList.toggle('neg', full || (r > 0 && Math.hypot(c[0] - LITE.x, c[1] - LITE.y) < r));
  });
}
function lampSays() {
  lamp.setAttribute('aria-pressed', !!LITE.on);
  lamp.title = LITE.on ? 'Back to dark' : 'Light theme';
  document.querySelector('meta[name=theme-color]').content = LITE.on ? '#f5f6f8' : '#07080a';
}
function lights(on = !LITE.on) {
  on = on ? 1 : 0;
  if (!canLight || on === LITE.on) return;
  if (TR) endTour();
  closeAsk();
  closeCard();
  LITE.on = on;
  lampSays();
  try {
    localStorage.setItem('theme', on ? 'light' : 'dark');
  } catch (e) {}
  if (!canAct()) return setLight(on ? 1e5 : 0);
  const z1 = GUIDE.size[big ? 0 : 1] * (big ? 1.5 : 1.3),
    at = [w / 2, Math.min(h - 40, h * 0.5 + 30 * z1)];
  let ph = 0,
    t1 = 0,
    em = 0,
    reach = 0;
  // where the light starts or ends: his chest, followed as he moves
  const centre = () => {
      [LITE.x, LITE.y] = srcAt(2);
      reach = reachOf(LITE.x, LITE.y);
    },
    // light from every edge of the window runs into him
    gather = (now) => {
      if (now - em < 40) return;
      em = now;
      const L = [];
      for (let i = 0; i < (big ? 34 : 18); i++) {
        const a = Math.random() * 6.283,
          R = 0.35 + Math.random() * 0.35,
          e = clock + 0.5 + Math.random() * 0.35;
        L.push([w / 2 + Math.cos(a) * w * R, h / 2 + Math.sin(a) * h * R, 1.7, 1, clock, e, e, 1, 3]);
      }
      emit(L);
    };
  play({
    step(t, dt, now, T) {
      const p = pet,
        next = () => {
          ph++;
          t1 = 0;
        };
      t1 += dt;
      p.zoom = ph < 3 ? z1 / GUIDE.size[big ? 0 : 1] : 1;
      if (ph === 0) {
        // he flies to the middle and turns his back on us, to face the page
        const d = Math.hypot(p.x - at[0], p.y - at[1]);
        p.back = Math.min(1, Math.max(0, (p.back || 0) + (d < 190 || t1 > 0.9 ? dt * 2.6 : 0)));
        if (p.back >= 1 && (d < 24 || t1 > 1.7)) next();
      } else if (ph === 1) {
        p.charge = Math.min(1, t1 / 0.85);
        p.dim = toward(p.dim || 0, on ? 0.5 : 0.18, dt * 3.5);
        gather(now);
        if (t1 > 1) {
          centre();
          next();
          if (on) p.rings = [[-1, T, 0.7, 120], [-1, T + 0.12, 1, 220]];
        }
      } else if (ph === 2) {
        const len = on ? 1.25 : 1.05,
          k = Math.min(1, t1 / len);
        centre();
        if (on) {
          p.charge = toward(p.charge, 0, dt * 18);
          p.blast = toward(p.blast, k < 0.86 ? 1 : 0, dt * 22);
          LITE.k = k < 0.7 ? toward(LITE.k, 1, dt * 20) : toward(LITE.k, 0, dt * 7);
          LITE.e = 1 - soft((k - 0.75) / 0.25);
          setLight(Math.max(1, reach * Math.pow(k, 1.7)));
          p.dim = toward(p.dim || 0, 0, dt * 5);
        } else {
          // the light runs back into the reactor it came from
          p.charge = 1;
          gather(now);
          LITE.e = Math.min(1, k * 6);
          setLight(Math.max(1, reach * (1 - Math.pow(k, 1.6))));
          p.dim = toward(p.dim || 0, 0, dt * 3);
        }
        if (k >= 1) {
          setLight(on ? 1e5 : 0);
          LITE.e = LITE.k = 0;
          if (!on) p.rings = [[-1, T, 0.6, 90]];
          next();
        }
      } else {
        p.charge = toward(p.charge, 0, dt * 12);
        p.blast = toward(p.blast, 0, dt * 12);
        p.back = Math.max(0, p.back - dt * 2.4);
        if (!p.back) return null;
      }
      return { at, aim: null };
    },
    end() {
      Object.assign(pet, { zoom: 1, back: 0, charge: 0, blast: 0, dim: 0 });
      LITE.k = LITE.e = 0;
      setLight(LITE.on ? 1e5 : 0);
    },
  });
}
lamp.onclick = () => lights();
if (!canLight) lamp.remove();
else {
  let was = '';
  try {
    was = localStorage.getItem('theme');
  } catch (e) {}
  if (was === 'light') {
    LITE.on = 1;
    setLight(1e5);
  }
  lampSays();
}
