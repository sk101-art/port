// ---------- every frame: give each grain a target, let its spring carry it ----------
function swarm(T, dt, ds) {
  // the grains leave and return through both hands
  const hands = [srcAt(0), srcAt(1)],
    fr = form && form.el.getBoundingClientRect(),
    W2 = who > 0,
    bh = W2 ? $('cast').getBoundingClientRect() : null,
    H2 = W2 ? bh.height * 1.02 : 0,
    // power runs out from his chest. Until it reaches a plate, that plate is dull grey
    heart = srcAt(2),
    reach = WK.k * 64 * pet.z,
    lit = (q) => WK.k >= 1 || Math.hypot(pet.x + q[0] - heart[0], pet.y + q[1] - heart[1]) < reach;
  for (let i = 0; i < N; i++) {
    const o = i * 8,
      R1 = r1[i],
      R2 = r2[i],
      rl = role[i];
    const [ax, ay] = hands[i & 1];
    let tx_,
      ty_,
      ts,
      ta = 1,
      tm = 1,
      tan = 0,
      tsh,
      tac = 0,
      W = 6,
      D = 1;
    const bi = GO + (INK[ink[i]][0] / 1728) * 1.3 + R1 * 0.9,
      // the cloud closes into him from the feet up
      ai = FOLD + (1 - hy[i]) * 0.55 + R1 * 0.1;
    if (T < bi) {
      const q = INK[ink[i]],
        k = q[2] > 3 ? 1 : 0;
      X[i] = G[0] + (q[0] + k * KO[0]) * G[2];
      Y[i] = G[1] + (q[1] + k * KO[1]) * G[3];
      VX[i] = (R1 - 0.5) * 60;
      VY[i] = (R2 - 0.5) * 60 - 30;
      AL[i] = 0;
      SZ[i] = 2;
      MO[i] = 0;
      OUT[o + 7] = 0;
      continue;
    }
    if (T < ai) {
      const g0 = (R1 * 5) | 0,
        q = T * (0.7 + 0.13 * g0) + g0 * 1.9 - R1 * 1.1 - R2 * 0.5;
      tx_ = w / 2 + Math.cos(q) * w * (0.32 + 0.05 * g0) + Math.sin(R1 * 91 + T * 1.3) * h * (0.05 + 0.13 * R2);
      ty_ = h / 2 + Math.sin(q * 1.35 + g0) * h * 0.36 + Math.cos(R2 * 77 + T * 1.1) * h * (0.05 + 0.1 * R2);
      ts = big ? 4.6 : 3.4;
      tm = 0;
      tsh = 0.35 + 0.6 * R2;
      // slow to leave the ink, then caught by the current
      W = Math.min(3, 0.5 + (T - bi) * 1.7);
      D = 0.8;
      tan = Math.atan2(VX[i], -VY[i]);
    } else if (W2 && rl !== 2) {
      const b0 = w / 2,
        b1 = bh.top,
        b2 = H2;
      tx_ = b0 + hx[i] * b2;
      ty_ = b1 + hy[i] * b2;
      const p = b2 / ROWS,
        t = tone[i];
      ts = p * (0.09 + 0.43 * Math.pow(t, 0.72));
      tsh = 0.26 + 0.78 * t;
      W = 5.6;
      if (want) {
        const dx = X[i] - mx,
          dy = Y[i] - my,
          m = Math.exp(-(dx * dx + dy * dy) / (p * p * 42));
        ts *= 1 + m * 1.5;
        tsh += m * 0.2;
      }
    } else if (T < SOLID && birth[i] >= 0) {
      const q = petPts[birth[i]];
      if (q) {
        tx_ = pet.x + q[0];
        ty_ = pet.y + q[1];
        ts = q[2];
        const on = lit(q);
        tsh = on ? q[3] : q[3] * 0.5;
        tac = q[4] && on ? 1 : 0;
      } else {
        tx_ = X[i];
        ty_ = Y[i];
        ts = 0;
        tsh = 0.5;
      }
      W = T < FOLD + 1.7 ? 3.7 : 9;
    } else if (rl === 3 && T < SOLID) {
      tx_ = B[0] + hx[i] * B[2];
      ty_ = B[1] + hy[i] * B[2] + 14;
      ts = 0.2;
      tsh = tone[i] * 0.4;
      ta = 0;
      W = 3;
    } else if (rl === 2 && pet.up) {
      const q = petPts[slotOf[i]];
      if (q) {
        tx_ = pet.x + q[0];
        ty_ = pet.y + q[1];
        ts = q[2];
        tsh = Math.min(1.25, q[3]);
        tac = q[4] ? 1 : 0;
        W = T < SOLID + 0.6 ? 8 + (T - SOLID) * 30 : 28;
        D = 1;
      } else {
        tx_ = pet.x;
        ty_ = pet.y - 20;
        ts = 0.5;
        ta = 0;
        tsh = 0.5;
      }
    } else if (rl === 1 && form) {
      const q = form.pts[slotOf[i]];
      if (q) {
        tx_ = fr.left + q[0];
        ty_ = fr.top + q[1];
        ts = q[2];
        tsh = q[3];
        W = 4.2 + R1 * 2.2;
        if (AL[i] < 0.03) {
          X[i] = ax + (R1 - 0.5) * 12;
          Y[i] = ay + (R2 - 0.5) * 12;
          VX[i] = (R1 - 0.5) * 1100;
          VY[i] = (R2 - 0.5) * 1100;
        }
        if (want) {
          const dx = tx_ - mx,
            dy = ty_ - my,
            m = Math.exp(-(dx * dx + dy * dy) / 1500);
          tx_ += dx * m * 0.5;
          ty_ += dy * m * 0.5;
        }
      } else {
        tx_ = ax;
        ty_ = ay;
        ts = 0.6;
        tsh = 0.6;
        ta = 0;
        W = 4;
      }
    } else {
      tx_ = ax;
      ty_ = ay;
      ts = 0.4;
      tsh = 0.6;
      W = 4.5;
      const d = Math.hypot(X[i] - tx_, Y[i] - ty_);
      ta = T < SOLID + 1 || d < 60 ? 0 : AL[i];
    }
    if (ds) {
      if (rl === 1 && form && form.el.dataset.form != null) Y[i] += ds * 0.88;
      if (rl === 2 && !pet.pin) Y[i] += ds;
    }
    const c = 1 + 2 * W * D * dt + W * W * dt * dt;
    VX[i] = (VX[i] + (tx_ - X[i]) * W * W * dt) / c;
    VY[i] = (VY[i] + (ty_ - Y[i]) * W * W * dt) / c;
    X[i] += VX[i] * dt;
    Y[i] += VY[i] * dt;
    // his grains never trail behind him: after he has formed they are locked to the pose
    if (rl === 2 && T > SOLID + 1.2) {
      X[i] = tx_;
      Y[i] = ty_;
      VX[i] = VY[i] = 0;
    }
    const e = Math.min(1, dt * 5.5);
    SZ[i] += (ts - SZ[i]) * (rl === 2 && T > SOLID + 1.2 ? 1 : e);
    AL[i] += (ta - AL[i]) * Math.min(1, dt * (ta ? 9 : 7));
    MO[i] += (tm - MO[i]) * e;
    SH[i] += (tsh - SH[i]) * (rl === 2 ? Math.min(1, dt * 26) : e);
    const v = Math.abs(VX[i]) + Math.abs(VY[i]);
    let an = T < ai ? tan : v > 260 && T > SOLID + 0.5 && rl !== 2 ? Math.atan2(VX[i], -VY[i]) : 0;
    if (T >= ai && T > SOLID + 0.5 && rl !== 2) {
      MO[i] = Math.min(MO[i], 1 - Math.min(1, Math.max(0, (v - 200) / 700)));
    }
    if (T < ai) AN[i] = an;
    else {
      const d = Math.atan2(Math.sin(an - AN[i]), Math.cos(an - AN[i]));
      AN[i] += d * Math.min(1, dt * 10);
    }
    OUT[o] = X[i];
    OUT[o + 1] = Y[i];
    OUT[o + 2] = SZ[i] * (1 + (1 - MO[i]) * 0.35 * (T < ai ? 1 : 0));
    OUT[o + 3] = AN[i];
    OUT[o + 4] = SH[i];
    OUT[o + 5] = MO[i];
    OUT[o + 6] = (i % 128) + (tac ? 128 : 0) + (rl === 2 ? 256 : 0);
    OUT[o + 7] = AL[i];
  }
}
// his repulsors. Behind the body: jets and palm beams. In front of it: the chest beam and the light in each palm
function thrust(T, front) {
  const p = pet,
    z = p.z,
    t = T % 60,
    rear = (p.back || 0) > 0.5,
    beam = (a, b, w0, w1, k, e, j = 1) => {
      gl.uniform1f(U.J, j);
      gl.uniform2f(U.A, a[0], a[1]);
      gl.uniform2f(U.B, b[0], b[1]);
      gl.uniform2f(U.W, w0, w1);
      gl.uniform1f(U.K, k);
      gl.uniform1f(U.E, e);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    },
    // toward the work, stopping short of it so the end can turn into arrows
    to = (a, k) => [a[0] + (p.focus[0] - a[0]) * k, a[1] + (p.focus[1] - a[1]) * k];
  let U;
  if (!front && (LITE.k > 0.01 || LITE.e > 0.01)) {
    const c = srcAt(2);
    U = use('w', [bQ]);
    gl.uniform2f(U.O, c[0] * dpr, (h - c[1]) * dpr);
    gl.uniform1f(U.K, LITE.k);
    gl.uniform1f(U.E, LITE.e);
    gl.uniform1f(U.T, t);
    gl.uniform1f(U.D, dpr);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }
  U = use('r', [bQ]);
  gl.uniform2f(U.R, w, h);
  gl.uniform1f(U.T, t);
  if (!front) {
    for (const j of p.jets || [])
      if (j[6] > 0.03) {
        const a = [p.x + j[0], p.y + j[1]];
        beam(a, [a[0] + j[2] * j[4], a[1] + j[3] * j[4]], j[5] * 2.1, j[5] * 0.62, j[6], 0.42);
      }
    if (p.src && p.focus && p.fire > 0.03)
      for (const k of [0, 1]) {
        // a short beam: the swarm carries the rest of the way
        const a = srcAt(k),
          L = Math.hypot(p.focus[0] - a[0], p.focus[1] - a[1]) || 1;
        beam(a, to(a, Math.min(0.72, (z * 88) / L)), z * 3.7, z * 1.7, p.fire, 0.4);
      }
  } else if (p.focus && p.blast > 0.03 && !rear) beam(srcAt(2), to(srcAt(2), 1.22), z * (2.6 + p.blast), z * (3.4 + p.blast * 3.2), Math.min(1, p.blast * 1.6), 0.95, 2);
  U = use('g', [bQ]);
  gl.uniform2f(U.R, w, h);
  gl.uniform1f(U.T, t);
  const glow = (a, s, k, c = 0, q = 0, x = 0) => {
    if (k < 0.03) return;
    gl.uniform2f(U.P, a[0], a[1]);
    gl.uniform1f(U.Z, s);
    gl.uniform1f(U.K, k);
    gl.uniform1f(U.H, c);
    gl.uniform1f(U.Q, q);
    gl.uniform1f(U.X, x);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  };
  // with his back to us his chest is on the far side, so its light shows round him and not over him
  if (!front) {
    if (rear) glow(srcAt(2), z * (16 + 22 * p.charge), p.charge, p.charge);
    return;
  }
  if (!p.src) return glow(srcAt(0), 34, p.beamOn);
  for (const j of p.jets || []) glow([p.x + j[0], p.y + j[1]], z * j[5] * 4.6, j[6] * 0.75);
  for (const k of [0, 1]) glow(srcAt(k), z * 10, p.fire * 0.7);
  // speaking aloud: his chest beats with the words
  if (p.beat > 0.03 && !rear) glow(srcAt(2), z * (11 + 9 * p.beat), p.beat);
  if (!rear) glow(srcAt(2), z * (13 + 15 * p.charge), p.charge, p.charge);
  if (p.blast > 0.03 && !rear) {
    glow(srcAt(2), z * 23, p.blast * 0.9);
    glow(srcAt(2), z * 120, p.blast * 0.8, 0, 0, p.blast);
    glow(p.focus, z * (50 + 6 * Math.sin(T * 31)), p.blast);
    glow(p.focus, z * 190, p.blast * 0.8, 0, 0, p.blast);
  }
  // shock rings: one from his chest as it lets go, three from the crossing as it takes the power
  for (const [at, born, life, size] of p.rings || []) {
    const q = (T - born) / life;
    if (q > 0 && q < 1) glow(at < 0 ? srcAt(2) : p.focus, size * z, 1.5, 0, 0.04 + 0.95 * (1 - Math.pow(1 - q, 2.4)));
  }
}
// the page goes dim while he draws the power in, so his light is the brightest thing on it. It lies under every grain
function dusk() {
  if (!((pet.dim || 0) > 0.01)) return;
  const U = use('b', [bQ]);
  gl.uniform2f(U.R, w, h);
  gl.uniform3f(U.B, w / 2, h / 2, Math.max(w, h));
  gl.uniform1f(U.K, pet.dim);
  gl.drawArrays(gl.TRIANGLES, 0, 6);
}
function pickForm() {
  if ($('stage').classList.contains('up')) return;
  if (html.classList.contains('pv')) {
    const c = $('emblem');
    if (c && c.classList.contains('on') && (!form || form.el !== c))
      setForm({ el: c, pts: sample(c.clientWidth, c.clientHeight, ICON[view.id]) });
    return;
  }
  const he = document.querySelector('footer .hey'),
    hr = he.getBoundingClientRect();
  if (hr.top < h * 0.86 && hr.bottom > 70) {
    if (!form || form.el !== he) setForm(numForm(he));
    return;
  }
  if (form && form.el === he) setForm(null);
  const now = performance.now();
  if (form && form.el.dataset.form != null) {
    const age = now - poolT;
    if (age > 1500) form.el.classList.add('done');
    if (age < 2000) return;
  }
  let best = null,
    bd = h * 0.6;
  for (const e of document.querySelectorAll('.txt.on .num:not(.done)')) {
    const q = e.getBoundingClientRect(),
      d = Math.abs(q.top + q.height / 2 - h * 0.5);
    if (d < bd) {
      bd = d;
      best = e;
    }
  }
  if (best) setForm(numForm(best));
  else if (form) setForm(null);
}
function frame(now) {
  requestAnimationFrame(frame);
  const c0 = performance.now(),
    dt = Math.min(0.034, Math.max(0.001, (now - last) / 1000)),
    T = still ? 99 : WK.on && (now - t0) / 1000 >= SOLID - 0.02 ? stepWake(now) : (now - t0) / 1000;
  last = now;
  const ds = scr - scrollY;
  scr = scrollY;
  tx += ((want ? mx / w - 0.5 : 0) * 0.5 - tx) * 0.05;
  ty += ((want ? my / h - 0.5 : 0) * 0.3 - ty) * 0.05;
  html.style.setProperty('--a', (172 + tx * 110 + scrollY * 0.05).toFixed(1) + 'deg');
  html.style.setProperty('--g', (35 + tx * 150 + ((scrollY * 0.06) % 60)).toFixed(1) + '%');
  if (!live && T > SOLID) {
    live = true;
    if (LITE.back) {
      LITE.back = 0;
      setTimeout(() => lights(1), 7000);
    }
    html.classList.remove('intro');
    tipsFirst();
    watch();
    try {
      localStorage.setItem('opened2', 1);
    } catch (e) {}
  }
  $('nav').classList.toggle('solid', scrollY > 40);
  if (!ext) return;
  if (!still) {
    stepIso(dt, now);
    agents(T, dt, now, ds);
    tickPet(T, dt, now, ds);
    tickPower(dt, now);
    stepShards(dt, now);
    drawScale(dt);
    drawUni(dt);
    if (live) pickForm();
    swarm(T, dt, ds);
    // time spent here, not time between frames: a battery saver slows frames down without the machine being slow
    LOW.ms = (LOW.ms || 6) * 0.98 + (performance.now() - c0) * 0.02;
    LOW.slow = LOW.ms > (LOW.slow ? 9 : 15) ? 1 : 0;
  }
  const u = soft((T - FOLD - 0.1) / 1.8),
    S1 = slot();
  for (let i = 0; i < 4; i++) G[i] = G0[i] + (S1[i] - G0[i]) * u;
  KO = [KO0[0] * (1 - u), KO0[1] * (1 - u)];
  gl.viewport(0, 0, cv.width, cv.height);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  // written once by the pencil, dissolved to make him, and written again in its place once he is awake
  const F = still ? 1 : T < SOLID ? Math.max(0, Math.min(1, (T - WRITE) / LONG)) : Math.min(1, Math.max(0, (T - WK.sig) / 1.7)),
    com = (U) => {
      gl.uniform2f(U.R, w, h);
      if (U.T) {
        gl.uniform1f(U.T, Math.min(T, 1e4));
        gl.uniform2f(U.TI, tx, ty);
      }
    },
    stageUp = $('stage').classList.contains('up') || (G[1] + 740 * G[3] > 90 && !!panes());
  if (F > 0 && !stageUp && (T < GO + 2.3 || T >= SOLID) && G[1] + 740 * G[3] > 0) {
    const U = use('t', [bT]);
    com(U);
    gl.uniform4f(U.G, ...G);
    gl.uniform2f(U.KO, ...KO);
    gl.uniform1f(U.F, F);
    gl.uniform1f(U.DS, !still && T > GO && T < SOLID ? T - GO : 0);
    gl.drawArrays(gl.TRIANGLES, 0, TUBE.length / 6);
  }
  if (!still) {
    if (live) {
      dusk();
      const f = pet.focus || srcAt(0),
        U = use('c', [bN, bC]);
      gl.uniform2f(U.R, w, h);
      for (let k = 0; k < 3; k++) gl.uniform2f(U['P' + k], ...srcAt(k));
      gl.uniform2f(U.F, ...f);
      gl.uniform1f(U.C, clock);
      gl.uniform1f(U.S, scrollY);
      ext.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, NC);
      thrust(T, 0);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, bO);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, OUT);
    let U = use('n', [bN, bO]);
    com(U);
    gl.uniform1f(U.RED, pet.red || 0);
    ext.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, N);
    if (live || WK.go) thrust(T, 1);
    U = use('a', [bQ]);
    com(U);
    const spr = (x, y, an, s, k, j) => {
      gl.uniform4f(U.q, x, y, an, s);
      gl.uniform1f(U.K, k);
      gl.uniform1f(U.J, j);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    if (T > 0.15 && F < 1 && (T < GO || F > 0)) {
      const s = big ? 8 : 6;
      let px, py;
      if (F <= 0) {
        const k = soft((T - 0.15) / (WRITE - 0.15)),
          q = PEN[0];
        px = -14 + (G[0] + q[0] * G[2] + 14) * k;
        py = -14 + (G[1] + q[1] * G[3] + 14) * k;
      } else {
        const i = PEN.findIndex((q) => q[3] > F),
          q = PEN[i],
          l = PEN[i - 1] || q,
          k = q === l ? 0 : (F - l[3]) / (q[3] - l[3]),
          o = (a) => (a[0] > 1190 ? KO : [0, 0]);
        px = G[0] + ((l[0] + o(l)[0]) * (1 - k) + (q[0] + o(q)[0]) * k) * G[2];
        py = G[1] + ((l[1] + o(l)[1]) * (1 - k) + (q[1] + o(q)[1]) * k) * G[3];
      }
      spr(px + 0.48 * s * 1.1, py + 0.88 * s * 1.1, -0.5, s, 1, 0.3);
    }
    const k = T >= SOLID ? 1 : 0,
      tip = 1;
    if (k > 0)
      for (const g of AG)
        if (g.k > 0.01)
          spr(g.x - Math.sin(g.a) * g.s * 1.1 * tip, g.y + Math.cos(g.a) * g.s * 1.1 * tip, g.a, g.s * (0.35 + 0.65 * g.k), k * g.k, g.i);
  }
}
