// ---------- the guide: shared helpers and movement. What he looks like lives in src/guides/ ----------
const pet = {
    x: 0,
    y: 0,
    z: 2,
    up: 0,
    air: 0,
    look: 0,
    wave: 0,
    dance: 0,
    sleep: 0,
    said: 0,
    aR: 1.35,
    aL: 1.8,
    sR: -1.57,
    drag: 0,
    pin: 0,
    dropped: 0,
    far: 0,
    tip: [0, 0],
    aim: null,
    hand: 0,
    tail: 22,
    beamOn: 0,
    red: 0,
    land: 0,
    fire: 0,
    charge: 0,
    blast: 0,
    focus: null,
  },
  FIG = {};
// where his light leaves him, in window pixels: 0 and 1 are his hands, 2 is his chest. A guide without p.src uses p.tip for all three
const srcAt = (k) => {
  const q = (pet.src && pet.src[k]) || pet.tip;
  return [pet.x + q[0], pet.y + q[1]];
};
// how big he is, chosen in the guide window. A phone starts one step down
const SIZE = { smaller: 0.62, small: 0.8, medium: 1 };
let sized = innerWidth > 860 ? 'medium' : 'small';
try {
  const v = localStorage.getItem('size');
  if (Object.hasOwn(SIZE, v)) sized = v;
} catch (e) {}
let petPts = [],
  lastMouse = 0;
const near = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
{
  const U = 20,
    cv2 = document.createElement('canvas'),
    c = cv2.getContext('2d', { willReadFrequently: true }),
    g = (v) => `rgb(${(v * 255) | 0},${(v * 255) | 0},${(v * 255) | 0})`;
  const part = (name, W, H, ox, oy, paint) => {
    cv2.width = W * U;
    cv2.height = H * U;
    c.setTransform(U, 0, 0, U, 0, 0);
    paint();
    const d = c.getImageData(0, 0, W * U, H * U).data;
    for (const [key, q] of [
      ['lo', GUIDE.detail[0]],
      ['hi', GUIDE.detail[1]],
    ]) {
      const st = (key === 'lo' ? (name === 'head' ? GUIDE.headDetail : (GUIDE.fine || {})[name]) || q : q) * U,
        o = [];
      for (let y = 0; y < H * U; y += st)
        for (let x = 0; x < W * U; x += st) {
          let a = 0,
            l = 0,
            col = 0,
            n = 0;
          for (let b = y + 1; b < Math.min(y + st, H * U); b += 2)
            for (let e = x + 1; e < Math.min(x + st, W * U); e += 2) {
              const p = ((b | 0) * W * U + (e | 0)) * 4;
              const pa = d[p + 3];
              a += pa;
              l += (Math.max(d[p], d[p + 1], d[p + 2]) * pa) / 255;
              col += ((d[p + 2] - d[p]) * pa) / 255;
              n++;
            }
          if (a / n > 95)
            o.push([(x + st / 2) / U - ox, (y + st / 2) / U - oy, (st / U) * 0.55, ((l / a) * 255) / 255, col / (a / 255) > 40 ? 1 : 0]);
        }
      (FIG[key] || (FIG[key] = {}))[name] = o;
    }
  };
  const lit = (x0, x1, a, b) => {
    const q = c.createLinearGradient(x0, 0, x1, 0);
    q.addColorStop(0, g(a));
    q.addColorStop(1, g(b));
    return q;
  };
  paintGuide({ part, lit, c, g });
}
function perch() {
  // what he stands on when nobody has placed him
  const p = pet;
  if (TR && PW.r) {
    const r = PW.r,
      m = p.z * 22,
      x = r[2] + m < w - 10 ? r[2] + m : r[0] - m > 10 ? r[0] - m : Math.min(w - p.z * 17, r[2] - p.z * 14);
    return [x, Math.max(190, Math.min(h - (big ? 120 : 200), (Math.max(90, r[1]) + Math.min(h - 160, r[3])) / 2 + p.z * 26))];
  }
  if (PW.on && card.classList.contains('up')) {
    const q = card.getBoundingClientRect();
    return [q.left + p.z * 17, q.top + 1, 1];
  }
  const pn = document.querySelector('.pane.up');
  if (pn) {
    const q = pn.getBoundingClientRect(),
      m = p.z * 17;
    if (q.right + m * 1.9 < w) return [p.x < w / 2 && q.left - m * 1.9 > 0 ? q.left - m : q.right + m, Math.min(h - 12, q.bottom), 1];
    return [q.left + m, q.top + 1, 1];
  }
  if ($('ask').classList.contains('up')) {
    const q = $('ask').getBoundingClientRect();
    // an answer fills the screen, so he waits on the floor beside the window and covers none of it
    if ($('stage').classList.contains('up') && q.right + p.z * 32 < w) return [p.x > w / 2 ? q.right + p.z * 17 : q.left - p.z * 17, h - 12, 1];
    return [p.x > w / 2 ? q.right - p.z * 17 : q.left + p.z * 17, q.top + 1, 1];
  }
  const st = html.classList.contains('pv') ? [...document.querySelectorAll('#pv .flow li.on')] : [];
  const sb = SC.box;
  if (!html.classList.contains('pv') && sb && $('rail').classList.contains('on') && sb[1] > 210 && sb[1] < h - 60) return [sb[0], sb[1], 1];
  if (st.length > 2) {
    const r0 = st[0].getBoundingClientRect(),
      row = st.filter((e) => Math.abs(e.getBoundingClientRect().top - r0.top) < 30);
    if (r0.top > 190 && r0.top < h - 20) {
      const n = st.length,
        c = (performance.now() / 2600) | 0,
        i = html.classList.contains('pv') ? c % n : c % (2 * n - 2) < n ? c % (2 * n - 2) : 2 * n - 2 - (c % (2 * n - 2)),
        q = st[i].getBoundingClientRect();
      st.forEach((e, j) => e.classList.toggle('now', j === i));
      if (row.length === n)
        return [html.classList.contains('pv') ? q.left + q.width / 2 : q.left + 13, html.classList.contains('pv') ? q.top + 1 : q.top - 44];
    }
  }
  const wn = document.querySelector('#pv .iso.on .win.on .face');
  if (wn) {
    const q = wn.getBoundingClientRect();
    if (q.top > 150 && q.top < h - 40) return [q.left + p.z * 13, q.top + p.z * 6.5, 1];
  }
  let best = null,
    bd = 1e9;
  for (const e of document.querySelectorAll('.txt.on,.tags li.on,footer .m.on')) {
    const q = e.getBoundingClientRect();
    if (!q.width || q.top < 200 || q.top > h - 30) continue;
    const d = Math.abs(q.top - h * 0.55);
    if (d < bd) {
      bd = d;
      best = q;
    }
  }
  return best ? [Math.min(w - p.z * 25, best.right - p.z * 17), best.top + 1] : [w - p.z * 25, h - 12];
}
function tickPet(T, dt, now, ds) {
  const p = pet,
    zz = GUIDE.size[big ? 0 : 1] * SIZE[sized],
    Z = Math.min((h * 0.4) / 50, w * 0.017);
  if (T < FOLD) {
    p.up = 0;
    return;
  }
  if (!p.up) {
    p.up = 1;
    p.hi = 1;
    p.z = Z * (WK.on ? SIZE[sized] : 1);
    p.x = w / 2;
    p.y = h / 2 + (p.z * GUIDE.height) / 2;
    p.t0 = T;
    p.pin = 0;
    p.dropped = 0;
    p.aim = null;
    p.aR = 1.36;
    p.aL = 1.78;
    p.sR = -1.57;
    p.hand = 0;
    p.vx = 0;
    petPts = drawPet(T, 0.001);
    match();
  }
  if (T < SOLID) {
    // asleep, head down, until the power reaches his head
    p.cast = (WK.on ? WK.k > 0.75 : T > SOLID - 0.75) ? 'up' : '';
    p.sleep = WK.on && WK.k < 0.45 ? 1 : 0;
    // he stands in the middle of the screen and grows or shrinks around his own centre as a size is picked
    if (WK.on) {
      p.z += (Z * SIZE[sized] - p.z) * Math.min(1, dt * 7);
      p.x = w / 2;
      p.y = h / 2 + (p.z * GUIDE.height) / 2;
    }
    petPts = drawPet(T, dt);
    return;
  }
  p.cast = '';
  if (p.hi) p.dim = 0;
  if (p.hi) p.air = p.charge = p.blast = 0;
  p.hi = 0;
  p.z += (zz * (p.zoom || 1) - p.z) * Math.min(1, dt * 2.6);
  if (!p.ready && T > SOLID + 3.2 && T > WK.sig + 2.8) {
    p.ready = 1;
    $('mini').classList.add('up');
    if (!p.said)
      hint('' + (myn ? 'Welcome back, ' + myn + '. ' : 'I’m Asta. ') + (tipsNew() ? 'Press me to ask anything. The glowing button shows what else I can do.' : 'Click me, then click anything you want explained.'), 9000);
  }
  const all = AG.filter((g) => g.job);
  let site = null;
  if (all.length || queue.length) {
    let a = 1e9,
      b = 1e9,
      c = -1e9,
      d = -1e9,
      k = 0;
    for (const g of all) {
      const q = g.job.rect && (g.job.el.closest('.plate,.map,.two,.blk,.scale,.tags') || g.job.el).getBoundingClientRect();
      if (!q) continue;
      a = Math.min(a, q.left);
      b = Math.min(b, g.job.rect.top);
      c = Math.max(c, q.right);
      d = Math.max(d, g.job.rect.bottom);
      k++;
    }
    if (k) site = [a, Math.max(0, b), c, Math.min(h, d)];
    p.busy = now;
  }
  if (all.length) {
    let x = 0,
      y = 0;
    for (const g of all) {
      const q = g.job.rect;
      x += q ? (q.left + q.right) / 2 : p.x - 200;
      y += q ? Math.max(0, Math.min(h, (q.top + q.bottom) / 2)) : p.y;
    }
    const t = [x / all.length, y / all.length];
    p.aim = p.aim ? [p.aim[0] + (t[0] - p.aim[0]) * Math.min(1, dt * 4), p.aim[1] + (t[1] - p.aim[1]) * Math.min(1, dt * 4)] : t;
  } else if (now - (p.busy || 0) > 350) {
    // a click on him changes only his colour. He raises his hands again when something is picked, or while he reads it
    const r = PW.on && PW.r && (TR || now - (PW.flash || 0) < 1100) && PW.r,
      f = form && now - poolT < 1000 && form.el.getBoundingClientRect();
    p.aim = r
      ? [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2]
      : f && f.bottom > 0 && f.top < h
        ? [(f.left + f.right) / 2, (f.top + f.bottom) / 2]
        : calling > now && want
          ? [mx, my]
          : null;
  }
  const show = actShow(dt, now, T);
  if (show) p.aim = show.aim || null;
  // his speech bubble waits while a scene plays
  $('hint').style.visibility = show ? 'hidden' : '';
  if (p.aim) p.focus = p.aim;
  const ox = p.x,
    oy = p.y;
  if (p.drag) {
    p.x = mx - p.ox;
    p.y = my - p.oy;
  } else {
    const asking = $('ask').classList.contains('up') || (PW.on && card.classList.contains('up'));
    if (!p.dropped) {
      p.far += Math.abs(ds);
      if (p.far > 240) {
        p.pin = 0;
        p.far = 0;
      }
    }
    if (
      want &&
      !asking &&
      !PW.on &&
      !p.aim &&
      now - lastMouse > 1800 &&
      now - lastMouse < 24000 &&
      Math.hypot(mx - p.x, my - (p.y - 25 * p.z)) > 130 &&
      lastMouse !== p.saw
    ) {
      p.saw = lastMouse;
      const ctl = (a, b) => {
          const e = document.elementFromPoint(a, b);
          return e && e.closest('a,button,input,textarea,.sw,#nav,#uni,.sbed');
        },
        sd = p.x > mx ? 1 : -1;
      for (const k of [sd, -sd]) {
        const X1 = mx + k * (p.z * 14 + 34),
          Y1 = Math.max(200, Math.min(h - 8, my + p.z * 24));
        if (
          X1 < 44 ||
          X1 > w - 44 ||
          ctl(mx, my) ||
          ctl(X1, Y1 - 6) ||
          ctl(X1, Y1 - 40) ||
          ctl(X1, Y1 - 90) ||
          ctl(X1 - 24, Y1 - 40) ||
          ctl(X1 + 24, Y1 - 40)
        )
          continue;
        p.pin = [X1, Y1];
        p.far = 0;
        p.visit = 1;
        break;
      }
    }
    if (site && !asking && !p.dropped) {
      const m = p.z * 15,
        right = site[2] + m * 2.6 < w,
        left = site[0] - m * 2.6 > 0;
      p.sx = Math.max(p.z * 24, Math.min(w - p.z * 24, right ? site[2] + m * 1.9 : left ? site[0] - m * 1.9 : w));
      p.sy = Math.max(210, Math.min(h - 14, (site[1] + site[3]) / 2 + p.z * 26));
      p.fly = 1;
      p.pin = 0;
    } else if (p.fly && now - p.busy > 700) p.fly = 0;
    const [gx, gy] = show && show.at
      ? show.at
      : p.fly
      ? [p.sx, p.sy]
      : p.pin && !asking
        ? [Math.max(30, Math.min(w - 30, p.pin[0])), Math.max(110, Math.min(h - 6, p.pin[1]))]
        : asking || TR || panes()
          ? perch()
          : roomy(perch());
    // steady flight: while the page scrolls he holds his height, then flies to the new spot and lands
    if (Math.abs(ds) > 0.5) p.scrolled = now;
    const scrolling = now - (p.scrolled || -1e9) < 260,
      hold = scrolling && !(show && show.at) && !p.fly && !(p.pin && !p.dropped),
      tx = hold ? p.x : gx,
      ty = hold ? Math.max(p.z * GUIDE.height + 70, Math.min(h - 70, p.y)) : gy,
      dx = tx - p.x,
      dy = ty - p.y,
      L = Math.hypot(dx, dy),
      top = big ? 760 : 520,
      // fast in the open, and slowing in time to touch down softly
      sp = Math.min(top, Math.sqrt(2 * 1500 * L), L * 5),
      ux = L > 0.01 ? (dx / L) * sp : 0,
      uy = L > 0.01 ? (dy / L) * sp : 0,
      // a limit on how quickly speed may change, so he never twitches when the target moves
      step = 2600 * Math.min(dt, 0.05),
      ax = ux - (p.fx || 0),
      ay = uy - (p.fy || 0),
      A = Math.hypot(ax, ay),
      k = A > step ? step / A : 1;
    p.fx = (p.fx || 0) + ax * k;
    p.fy = (p.fy || 0) + ay * k;
    p.x += p.fx * dt;
    p.y += p.fy * dt;
    if (L < 1.2 && Math.hypot(p.fx, p.fy) < 40) {
      p.x = tx;
      p.y = ty;
      p.fx = p.fy = 0;
    }
    p.sp = Math.hypot(p.fx, p.fy);
    p.gap = L;
    p.held = hold ? 1 : 0;
  }
  // scrolling comes in bursts, so its speed is smoothed before he answers to it
  p.roll = (p.roll || 0) + (-ds / Math.max(dt, 0.004) - (p.roll || 0)) * Math.min(1, dt * 9);
  // what a guide needs to fly well: air 0 to 1, steer -1 (left) to 1 (right), climb -1 (up) to 1 (down)
  {
    const inAir = p.drag || show || p.held || p.fly || p.sp > 60 || (p.air > 0.5 && p.gap > 26) ? 1 : 0,
      vx = p.drag ? (p.x - ox) / Math.max(dt, 0.004) : p.fx || 0,
      // scrolling moves the page past him, so he climbs or drops through it
      vy = (p.drag ? (p.y - oy) / Math.max(dt, 0.004) : p.fy || 0) + (p.drag ? 0 : p.roll * 0.5),
      to = (v) => Math.max(-1, Math.min(1, v / 420)),
      was = p.air || 0;
    p.air = was + (inAir - was) * Math.min(1, dt * (inAir ? 7 : 4.5));
    p.steer = (p.steer || 0) + (to(vx) - (p.steer || 0)) * Math.min(1, dt * 5);
    p.climb = (p.climb || 0) + (to(vy) - (p.climb || 0)) * Math.min(1, dt * 5);
    if (inAir) p.flown = 1;
    else if (p.flown && p.air < 0.55) {
      p.flown = 0;
      p.landed = T + 0.45;
    }
  }
  p.vx = ((p.x - ox) / Math.max(dt, 0.004)) * 0.03;
  const lk = p.aim
    ? Math.max(-1, Math.min(1, (p.aim[0] - p.x) / 200))
    : want
      ? Math.max(-1, Math.min(1, (mx - p.x) / 220))
      : Math.sin(T * 0.7);
  p.look += (lk - p.look) * Math.min(1, dt * 5);
  p.sleep = now - lastMove > 40000 && !$('ask').classList.contains('up') && !p.aim ? 1 : 0;
  petPts = drawPet(T, dt);
  // red means one thing only: he was clicked. It stays until he is clicked again
  p.red = (p.lit || 0) + ((PW.on ? 1 : 0) - (p.lit || 0)) * Math.min(1, dt * 9);
  p.lit = p.red;
  // his button is as big as he is, and never too small for a thumb
  const bw = Math.round(Math.max(52, p.z * 32.6)),
    bh = Math.round(Math.max(64, p.z * 53));
  if (p.bh !== bh) {
    p.bh = bh;
    $('mini').style.width = bw + 'px';
    $('mini').style.height = bh + 'px';
  }
  $('mini').style.transform = `translate(${p.x - bw / 2}px,${p.y - bh + 4}px)`;
  $('hint').style.transform = `translate(${Math.max(8, Math.min(w - 248, p.x - 215))}px,${Math.max(80, p.y - p.z * GUIDE.height - 62)}px)`;
}
// pair portrait grains with body grains row by row, so the change is one ordered move
const birth = new Int32Array(N).fill(-1);
function match() {
  const key = (a, b) => Math.round(a * 46) * 1000 + b,
    G1 = [];
  for (let i = 0; i < N; i++) if (role[i] !== 3) G1.push(i);
  for (let i = 0, k = petPts.length - G1.length + 160; i < N && k > 0; i++)
    if (role[i] === 3 && r1[i] < 0.75) {
      G1.push(i);
      k--;
    }
  G1.sort((a, b) => key(hy[a], hx[a] * 400) - key(hy[b], hx[b] * 400));
  const P1 = petPts
    .map((q, i) => [i, q])
    .sort((a, b) => Math.round(a[1][1] / pet.z) * 1e5 + a[1][0] - Math.round(b[1][1] / pet.z) * 1e5 - b[1][0]);
  birth.fill(-1);
  const n = P1.length,
    m = G1.length;
  for (let k = 0; k < m; k++) birth[G1[k]] = P1[Math.min(n - 1, ((k * n) / m) | 0)][0];
}
let hintT = 0;
const hint = (s, ms) => {
  $('hint').textContent = s;
  $('hint').style.opacity = 1;
  clearTimeout(hintT);
  hintT = setTimeout(() => ($('hint').style.opacity = 0), ms);
};
