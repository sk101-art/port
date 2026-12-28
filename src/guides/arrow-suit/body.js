// 1. paint every part once
function paintGuide({ part, lit, c, g }) {
  // the suit: rows of arrow plates laid over each other like scales, dark in the middle and bright at the edge
  const scales = (outline, W, H, dir) => {
    c.save();
    outline();
    c.clip();
    c.fillStyle = g(0.2);
    c.fillRect(0, 0, W, H);
    const S = dir ? 3.4 : 3.9,
      mid = (dir ? H : W) / 2,
      far = dir ? W : H,
      drop = dir ? 2.6 : 5;
    for (let r = Math.ceil(far / S) + 1; r >= -3; r--) {
      // each band is one wide arrow; the one above always overlaps the one below
      const y = r * S,
        at = (a, b) => (dir ? [b, a] : [a, b]),
        q = c.createLinearGradient(...at(0, y - S), ...at(0, y + drop + 1));
      q.addColorStop(0, g(0.12));
      q.addColorStop(1, g(0.34));
      fill(q, [at(0, y - S - 4), at(mid * 2, y - S - 4), at(mid * 2, y), at(mid, y + drop), at(0, y)]);
      c.strokeStyle = g(0.74);
      c.lineWidth = 0.75;
      c.beginPath();
      c.moveTo(...at(0, y));
      c.lineTo(...at(mid, y + drop));
      c.lineTo(...at(mid * 2, y));
      c.stroke();
    }
    c.restore();
    c.strokeStyle = g(0.8);
    c.lineWidth = 0.7;
    outline();
    c.stroke();
  };
  const shape = (pts) => () => {
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
  };
  const oval = (v, x, y, a, b) => {
    c.fillStyle = typeof v === 'number' ? g(v) : v;
    c.beginPath();
    c.ellipse(x, y, a, b, 0, 0, 7);
    c.fill();
  };
  const fill = (v, pts) => {
    c.fillStyle = typeof v === 'number' ? g(v) : v;
    shape(pts)();
    c.fill();
  };
  // the pen line from the signature is the only pure white on him, so it can be lit on its own
  const line = (draw) => {
    c.strokeStyle = g(0.05);
    c.lineWidth = 2.2;
    draw();
    c.strokeStyle = g(1);
    c.lineWidth = 1.05;
    draw();
  };
  part('head', 14, 17, 7, 16.4, () => {
    c.fillStyle = lit(3, 11, 0.5, 0.3);
    c.fillRect(4.8, 12.4, 4.4, 4.4);
    oval(0.5, 2.5, 8.4, 0.9, 1.4);
    oval(0.44, 11.5, 8.4, 0.9, 1.4);
    // face
    fill(lit(2.6, 11.4, 0.8, 0.54), [
      [2.8, 4],
      [11.2, 4],
      [11.4, 9],
      [10.4, 12.6],
      [8.4, 14.4],
      [5.6, 14.4],
      [3.6, 12.6],
      [2.6, 9],
    ]);
    // short trimmed beard and moustache
    fill(0.2, [
      [2.6, 9.8],
      [3.2, 10.2],
      [4.4, 12.6],
      [9.6, 12.6],
      [10.8, 10.2],
      [11.4, 9.8],
      [10.6, 12.8],
      [8.4, 14.8],
      [5.6, 14.8],
      [3.4, 12.8],
    ]);
    fill(0.24, [
      [4.8, 10.9],
      [7, 10.3],
      [9.2, 10.9],
      [9.2, 11.4],
      [4.8, 11.4],
    ]);
    c.fillStyle = g(0.6);
    c.fillRect(5.6, 11.7, 2.8, 0.75);
    // full dark hair, swept up
    fill(lit(2, 12, 0.24, 0.12), [
      [2.2, 8],
      [1.7, 4.4],
      [2.6, 1.8],
      [4.6, 1],
      [6.4, 0.2],
      [9, 0.4],
      [11, 1.6],
      [12.2, 4.2],
      [11.8, 8],
      [11.2, 7.4],
      [10.9, 5],
      [9, 3.9],
      [6.4, 4.5],
      [3.6, 4.2],
      [3, 7.4],
    ]);
    c.strokeStyle = g(0.46);
    c.lineWidth = 0.4;
    for (const x of [4, 6.4, 8.8]) {
      c.beginPath();
      c.moveTo(x, 3.6);
      c.quadraticCurveTo(x + 0.2, 1.8, x + 1.8, 1.1);
      c.stroke();
    }
    // brows, eyes, clear glasses
    c.fillStyle = g(0.1);
    c.fillRect(3.5, 5.5, 2.7, 0.6);
    c.fillRect(7.8, 5.5, 2.7, 0.6);
    c.fillRect(4.6, 7.2, 1.2, 1.2);
    c.fillRect(8.2, 7.2, 1.2, 1.2);
    c.strokeStyle = g(0.96);
    c.lineWidth = 0.55;
    c.strokeRect(3.2, 6.3, 3.2, 2.9);
    c.strokeRect(7.6, 6.3, 3.2, 2.9);
    c.beginPath();
    c.moveTo(6.4, 7);
    c.lineTo(7.6, 7);
    c.stroke();
  });
  part('torso', 28, 20, 14, 19, () => {
    scales(
      shape([
        [10, 1.2],
        [18, 1.2],
        [24.4, 2.4],
        [25, 6.4],
        [21, 10.6],
        [18.6, 14.6],
        [18.8, 18.6],
        [9.2, 18.6],
        [9.4, 14.6],
        [7, 10.6],
        [3, 6.4],
        [3.6, 2.4],
      ]),
      28,
      20,
    );
    // high split collar
    fill(0.86, [
      [8.6, 0.2],
      [10.8, 0],
      [13.6, 4],
      [12.4, 4.6],
    ]);
    fill(0.7, [
      [19.4, 0.2],
      [17.2, 0],
      [14.4, 4],
      [15.6, 4.6],
    ]);
    line(() => {
      c.beginPath();
      c.moveTo(10.4, 18);
      c.bezierCurveTo(9, 13.6, 12.4, 12.6, 15.4, 11.6);
      c.bezierCurveTo(18.8, 10.4, 17.4, 6.4, 25.6, 4);
      c.stroke();
    });
  });
  const limb = (name, L, a, b, lit_) =>
    part(name, L + 2, 8, 1, 4, () => {
      scales(
        shape([
          [0.4, 4 - a],
          [L * 0.45, 4 - a * 1.08],
          [L + 1, 4 - b],
          [L + 1, 4 + b],
          [L * 0.45, 4 + a * 1.08],
          [0.4, 4 + a],
        ]),
        L + 2,
        8,
        1,
      );
      if (lit_)
        line(() => {
          c.beginPath();
          c.moveTo(0, 4);
          c.bezierCurveTo(L * 0.3, 1.6, L * 0.6, 6.2, L + 2, 4);
          c.stroke();
        });
    });
  limb('upR', 8, 3, 2.2, 1);
  limb('foR', 8, 2.3, 1.6, 1);
  limb('up', 8, 3, 2.2);
  limb('fo', 8, 2.3, 1.6);
  limb('thigh', 11, 3.5, 2.5);
  limb('shin', 9, 2.4, 1.8);
  part('pad', 13, 10, 5, 5, () => {
    for (const [y, v] of [
      [3.6, 0.2],
      [1.8, 0.28],
      [0, 0.4],
    ]) {
      fill(v, [
        [0.6, 3.4 + y],
        [5, 0.8 + y],
        [12.6, 4 + y],
        [6, 5.6 + y],
      ]);
      c.strokeStyle = g(0.88);
      c.lineWidth = 0.6;
      c.beginPath();
      c.moveTo(0.6, 3.4 + y);
      c.lineTo(5, 0.8 + y);
      c.lineTo(12.6, 4 + y);
      c.stroke();
    }
  });
  part('hand', 5, 5, 0.6, 2.5, () => {
    fill(0.5, [
      [0, 0.8],
      [3, 0.5],
      [4.4, 1.4],
      [4.4, 3.6],
      [3, 4.5],
      [0, 4.2],
    ]);
    c.fillStyle = g(0.86);
    c.fillRect(0, 0.6, 0.9, 3.8);
    c.fillStyle = g(0.2);
    c.fillRect(2.6, 1.8, 1.8, 0.4);
    c.fillRect(2.6, 3, 1.8, 0.4);
  });
  part('boot', 9, 5, 2.6, 4.4, () => {
    fill(lit(0, 9, 0.3, 0.5), [
      [0.6, 0.4],
      [4.8, 0.4],
      [8.6, 3],
      [8.6, 4.2],
      [0.4, 4.2],
    ]);
    c.fillStyle = g(0.9);
    c.fillRect(0.4, 3.9, 8.3, 0.8);
  });
}
// 2. put the parts together, every frame
// Asta is Sujay in a suit made from the swarm: dark arrow plates and one white line, the stroke of his signature.
// He has no tools. A lead arrow flies ahead of his hand, plates peel off his arm to follow it, and the arrows carry him.
function drawPet(T, dt) {
  const p = pet,
    z = p.z,
    S0 = FIG[p.hi ? 'hi' : 'lo'],
    out = [],
    q0 = p.hi ? 0.4 : 0.7,
    ease = (k) => Math.min(1, dt * k),
    cmd = p.aim && !p.sleep,
    dn = p.dance > T,
    pw = typeof PW !== 'undefined' && PW.on,
    up = p.cast === 'up' || (pw && !cmd && !p.drag),
    slam = p.slam > T ? 1 - (p.slam - T) : -1,
    fast = Math.min(1, Math.max(0, (p.sp || 0) - 40) / 120),
    mv = Math.max(-1, Math.min(1, (p.vx || 0) / 8));
  p.ln = (p.ln || 0) + (mv - (p.ln || 0)) * ease(5);
  p.beamOn += ((cmd ? 1 : 0) - p.beamOn) * ease(4);
  p.rd = (p.rd || 0) + ((p.drag ? 0 : Math.max(fast, p.cast === 'up' ? 1 : 0)) - (p.rd || 0)) * ease(6);
  p.pw = (p.pw || 0) + ((pw ? 1 : 0) - (p.pw || 0)) * ease(2.4);
  // he faces what he works on; the lit arm always leads
  const to = cmd ? (p.aim[0] < p.x ? -1 : 1) : p.rd > 0.4 && Math.abs(mv) > 0.15 ? Math.sign(mv) : p.fc || 1;
  p.fc = to;
  p.fl = (p.fl || 1) + (to - (p.fl || 1)) * ease(10);
  const F = Math.abs(p.fl) < 0.15 ? 0.15 * to : p.fl,
    a0 = cmd ? Math.atan2(p.aim[1] - (p.y - 34 * z), Math.abs(p.aim[0] - p.x)) : 0;
  // joints: upper arm, forearm, thigh, shin for the lit side, then the other side
  let J = [1.2, 1.5, 1.95, 1.68, 1.42, 1.55, 1.74, 1.6];
  if (slam >= 0) J = slam < 0.35 ? [-1.2, -1.5, 4.2, 4.6, 0.7, 2.0, 1.7, 1.6] : [1.1, 1.3, 2.1, 1.9, 1.0, 1.8, 2.15, 1.5];
  else if (p.drag) J = [-0.6 + Math.sin(T * 9) * 0.2, -1, 3.7 - Math.sin(T * 9) * 0.2, 4.1, 1.2, 1.9, 1.9, 2.1];
  else if (cmd) J = [a0, a0, 2.5, 0.7, 1.12, 1.75, 1.98, 1.75];
  else if (up) J = [-1.05, -1.5, 2.55, 0.75, 1.3, 1.6, 1.84, 1.6];
  else if (dn) J = [-0.5 + Math.sin(T * 5) * 0.4, -1.3, 3.6 + Math.sin(T * 5) * 0.4, 4.4, 1.2, 1.7, 1.9, 1.5];
  else if (p.rd > 0.35) J = [0.35, 0.05, 2.75, 3.1, 0.95, 1.95, 2.0, 1.5];
  else if (p.wave > T) J = [1.2, 1.5, 3.9, 4.6 + Math.sin(T * 9) * 0.35, 1.42, 1.55, 1.74, 1.6];
  else if (p.sleep) J = [1.05, 2.9, 2.1, 0.22, 1.42, 1.55, 1.74, 1.6];
  p.J = p.J || J.slice();
  for (let i = 0; i < 8; i++) p.J[i] += (J[i] - p.J[i]) * ease(slam >= 0 ? 16 : 8);
  const j = p.J,
    hipY = -Math.max(Math.sin(j[4]) * 11 + Math.sin(j[5]) * 9, Math.sin(j[6]) * 11 + Math.sin(j[7]) * 9) - 3.4,
    lift = p.rd * 5 + p.pw * 1.5 + (dn ? Math.abs(Math.sin(T * 5)) * 3 : 0),
    bob = -lift - p.rd * Math.sin(T * 3.4) * 0.8,
    roll = p.ln * 0.2 * Math.sign(F),
    cr = Math.cos(roll),
    sr = Math.sin(roll),
    br = Math.sin(T * 1.8) * 0.18;
  // powering up: a wave climbs from his boots to his collar, lifting each plate and locking it again
  const wave = p.pw > 0.01 && p.pw < 0.985 ? p.pw * 62 - 4 : -99;
  const push = (x, y, s1, v) => {
    y += bob;
    if (v > 0.93 && s1 < 0.4) v = 0.78 + 0.22 * Math.sin(T * 2 - y * 0.2 + x * 0.1) + p.beamOn * 0.12 + p.pw * 0.2;
    if (y > -39) {
      const d = 1 - Math.abs(-y - wave) / 7;
      if (d > 0) {
        x += Math.sign(x || 1) * d * (2 + ((Math.abs(x * 7.3 + y * 3.1) | 0) % 4));
        y -= d * 2;
        v += d * 0.5;
      } else if (v < 0.9) v += 0.1 * Math.max(0, Math.sin(x * 0.22 + y * 0.16 - T * 1.6)) ** 5 + p.rd * 0.04;
    }
    const X = x * F,
      Y = y + 24;
    out.push([(X * cr - Y * sr * Math.sign(F)) * z, (X * sr * Math.sign(F) + Y * cr - 24) * z, s1 * z, v]);
  };
  const put = (name, x0, y0, a, m = 1) => {
    const C = Math.cos(a),
      D = Math.sin(a);
    for (const [x, y, s1, v] of S0[name]) push(x0 + C * x - D * y, y0 + D * x + C * y, s1, v > 0.93 && m < 1 ? v * 0.7 : v * m);
  };
  const joint = (x, y, a, L) => [x + Math.cos(a) * L, y + Math.sin(a) * L];
  const top = hipY - 16.6 + br,
    shR = [10.6, top + 2.6],
    shL = [-10.6, top + 2.6],
    elR = joint(...shR, j[0], 8),
    haR = joint(...elR, j[1], 8.6),
    elL = joint(...shL, j[2], 8),
    haL = joint(...elL, j[3], 8.6);
  // the lead arrow rests at his shoulder, and flies ahead of the hand when he commands. All the light starts at it.
  const g0 = p.beamOn,
    rest = up ? [haR[0] + 1, haR[1] - 7] : [17, top - 6 + Math.sin(T * 2.2) * 0.8],
    lead = [haR[0] + Math.cos(j[1]) * 11, haR[1] + Math.sin(j[1]) * 11],
    lx_ = rest[0] + (lead[0] - rest[0]) * g0,
    ly_ = rest[1] + (lead[1] - rest[1]) * g0,
    la = -1.57 + (j[1] + 1.57) * g0;
  p.tipK = 0;
  for (let a = 3; a >= -3; a -= q0)
    for (let b = -2.4; b <= 2.4; b += q0) {
      const m = Math.abs(b);
      if (m > (3.3 - a) * 0.42 || a < -3 + (2.4 - m) * 0.62) continue;
      push(lx_ + Math.cos(la) * a - Math.sin(la) * b, ly_ + Math.sin(la) * a + Math.cos(la) * b, q0 * 0.62 + 0.1, 1);
    }
  {
    const X = (lx_ + Math.cos(la) * 3) * F,
      Y = ly_ + Math.sin(la) * 3 + bob + 24,
      r = Math.sign(F) * sr;
    p.tip = [(X * cr - Y * r) * z, (X * r + Y * cr - 24) * z];
  }
  // arrows lock into a deck under his boots when he travels
  if (!p.hi || p.rd > 0.05)
    for (let k = 0; k < 5; k++) {
      const X = (k - 2) * 5.4,
        r = p.rd;
      for (let a = -2.6; a <= 2.6; a += 0.9)
        for (let b = -1.2; b <= 1.2; b += 0.8)
          if (Math.abs(b) <= (2.9 - a) * 0.32)
            push((X + a) * (0.3 + 0.7 * r), 1.2 + b * r + Math.sin(T * 6 + k) * 0.3 * r, 0.44 * r, k % 2 ? 0.7 : 0.95);
    }
  put('up', ...shL, j[2], 0.72);
  put('fo', ...elL, j[3], 0.72);
  put('hand', ...haL, j[3], 0.72);
  for (const [sd, a, b, m] of [
    [-1, j[6], j[7], 0.76],
    [1, j[4], j[5], 1],
  ]) {
    const h0 = [sd * 2.9, hipY],
      k = joint(...h0, a, 11),
      f = joint(...k, b, 9);
    put('thigh', ...h0, a, m);
    put('shin', ...k, b, m);
    for (const [x, y, s1, v] of S0.boot) push(f[0] + x * sd, f[1] + 3.4 + y - 0.3, s1, v * m);
  }
  for (const [x, y, s1, v] of S0.torso) push(x, top + 18 + y, s1, v);
  const pad = (sd, a, m) => {
    const t = Math.max(-0.5, Math.min(0.5, (a - 1.2) * 0.35)),
      C = Math.cos(t),
      D = Math.sin(t);
    for (const [x, y, s1, v] of S0.pad) push(sd * (9.6 + C * x - D * y), top + 1.6 + D * x + C * y, s1, v * m);
  };
  pad(-1, 3.14 - j[2], 0.8);
  const shut = p.sleep || T % 4.6 < 0.12,
    look = p.look * Math.sign(F) * 0.7,
    nod = p.sleep ? 1.1 : 0;
  for (const [x, y, s1, v] of S0.head) {
    const face = Math.abs(x) < 4 && y > -12 && y < -2,
      eye = shut && v < 0.3 && Math.abs(Math.abs(x) - 1.8) < 0.9 && y > -9.4 && y < -7.8;
    push(x + look * (face ? 1 : 0.4), top + 1.6 + y + nod, s1, eye ? 0.6 : Math.min(0.92, v) + (v > 0.93 ? 0.08 : 0));
  }
  put('upR', ...shR, j[0]);
  // plates stream off the forearm toward the lead arrow while he commands, then come home
  {
    const C = Math.cos(j[1]),
      D = Math.sin(j[1]);
    let n = 0;
    for (const [x, y, s1, v] of S0.foR) {
      let X = x,
        Y = y;
      if (++n % 4 === 0 && g0 > 0.05) {
        const t = (T * 1.1 + n * 0.618) % 1;
        X = x + (9 + 11 - x) * t * g0;
        Y = y * (1 - 0.8 * t * g0) + Math.sin(t * 9 + n) * 1.6 * g0 * (1 - t);
      }
      push(elR[0] + C * X - D * Y, elR[1] + D * X + C * Y, s1, X === x ? v : Math.min(0.92, v + 0.35));
    }
  }
  put('hand', ...haR, j[1]);
  pad(1, j[0], 1);
  return out;
}
