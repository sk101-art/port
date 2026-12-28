// 1. paint every part once
function paintGuide({ part, lit, c, g }) {
  const fill = (v, pts) => {
    c.fillStyle = typeof v === 'number' ? g(v) : v;
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
    c.fill();
  };
  const oval = (v, x, y, a, b) => {
    c.fillStyle = typeof v === 'number' ? g(v) : v;
    c.beginPath();
    c.ellipse(x, y, a, b, 0, 0, 7);
    c.fill();
  };
  part('head', 24, 25, 12, 23, () => {
    // swept-back hair, the front lock shaped like the site's arrow
    const hair = lit(3, 21, 0.2, 0.46);
    fill(hair, [
      [3.4, 15],
      [2, 9],
      [4.6, 8.6],
      [3.4, 4.4],
      [7.6, 5.6],
      [8, 1.6],
      [12, 4.4],
      [15, 1],
      [16, 4.6],
      [21, 3],
      [19.6, 7.4],
      [22.6, 8.6],
      [20.6, 15],
    ]);
    fill(0.98, [
      [12.6, 9.6],
      [18.4, 1.4],
      [17.4, 8.4],
      [15, 7.2],
    ]);
    // a strong jaw
    fill(lit(4, 20, 1, 0.7), [
      [4.6, 9.6],
      [19.4, 9.6],
      [19.4, 16.6],
      [17, 21],
      [14, 23],
      [10, 23],
      [7, 21],
      [4.6, 16.6],
    ]);
    fill(hair, [
      [4, 13.6],
      [4, 8],
      [20, 8],
      [20, 13.6],
      [18.4, 10.6],
      [14, 10],
      [11, 11.4],
      [6, 10.4],
    ]);
    // goggles pushed up
    c.fillStyle = g(0.08);
    c.fillRect(3.4, 6.4, 17.2, 1.8);
    for (const x of [8.4, 15.6]) {
      oval(0.1, x, 7.4, 3, 2.3);
      oval(0.8, x, 7.4, 2, 1.4);
    }
    // hard brows, narrowed eyes, half a smile
    fill(0.06, [
      [5.6, 12],
      [11, 14],
      [11, 15.4],
      [5.6, 13.4],
    ]);
    fill(0.06, [
      [18.4, 12],
      [13, 14],
      [13, 15.4],
      [18.4, 13.4],
    ]);
    c.fillStyle = g(0.04);
    c.fillRect(7, 15, 3, 2);
    c.fillRect(14, 15, 3, 2);
    c.fillStyle = g(1);
    c.fillRect(8, 15, 1, 1);
    c.fillRect(15, 15, 1, 1);
    c.fillStyle = g(0.28);
    c.fillRect(10, 20, 5, 1);
    c.fillRect(15, 19, 1, 1);
    c.fillStyle = g(0.5);
    c.fillRect(11.6, 16.4, 1, 2);
  });
  part('body', 30, 27, 15, 26, () => {
    // a long storm coat: wide shoulders, high collar, open front, split tails
    fill(lit(2, 28, 0.42, 0.2), [
      [8, 2],
      [22, 2],
      [28, 5],
      [27.4, 9],
      [22, 14],
      [24.4, 25],
      [17, 26],
      [15, 19],
      [13, 26],
      [5.6, 25],
      [8, 14],
      [2.6, 9],
      [2, 5],
    ]);
    fill(0.72, [
      [11, 3],
      [19, 3],
      [17.4, 17],
      [12.6, 17],
    ]);
    fill(0.98, [
      [8, 2],
      [11.4, 2],
      [14, 17],
      [12.2, 17],
      [7.4, 7],
    ]);
    fill(0.86, [
      [22, 2],
      [18.6, 2],
      [16, 17],
      [17.8, 17],
      [22.6, 7],
    ]);
    fill(0.96, [
      [2, 5],
      [8, 2],
      [8.6, 3.6],
      [3, 6.6],
    ]);
    fill(0.82, [
      [28, 5],
      [22, 2],
      [21.4, 3.6],
      [27, 6.6],
    ]);
    c.fillStyle = g(0.08);
    c.fillRect(8.6, 14, 12.8, 2);
    fill(1, [
      [13, 13.2],
      [17.6, 15],
      [15.4, 15.4],
      [14.2, 17.4],
    ]);
    c.fillStyle = g(0.92);
    c.fillRect(5.6, 24, 7.6, 1.2);
    c.fillRect(17, 24, 7.6, 1.2);
  });
  part('arm', 14, 8, 1, 4, () => {
    fill(lit(0, 12, 0.36, 0.5), [
      [0, 0.6],
      [6, 1.2],
      [9, 1.6],
      [9, 6.6],
      [5, 7],
      [0, 7],
    ]);
    c.fillStyle = g(0.96);
    c.fillRect(8, 1, 1.4, 6);
    oval(0.88, 11, 4, 2, 2.3);
  });
  part('shoe', 10, 13, 4, 12, () => {
    // straight legs and heavy boots
    c.fillStyle = g(0.24);
    c.fillRect(1.6, 0, 5, 7);
    fill(lit(1, 9, 0.5, 0.74), [
      [1, 5],
      [7, 5],
      [7.4, 8.6],
      [9.4, 9.6],
      [9.4, 11],
      [1, 11],
    ]);
    c.fillStyle = g(1);
    c.fillRect(1, 5, 6.2, 1);
    c.fillRect(0.8, 11, 8.8, 1.2);
  });
  part('tank', 6, 13, 3, 12, () => {
    // the ink tank on his back
    oval(lit(0, 6, 0.36, 0.92), 3, 6.8, 2.6, 5.6);
    c.fillStyle = g(0.12);
    c.fillRect(1.6, 5, 2.8, 5);
    c.fillStyle = g(0.95);
    c.fillRect(1.6, 0, 2.8, 1.6);
  });
}
// 2. put the parts together, every frame
// Nib is an inventor in a storm coat who carries the pen that wrote the signature like a lance.
// He points the pen to command the swarm, and rides it to get around.
function drawPet(T, dt) {
  const p = pet,
    z = p.z,
    S0 = FIG[p.hi ? 'hi' : 'lo'],
    out = [],
    st = p.hi ? 0.5 : 1,
    ease = (k) => Math.min(1, dt * k),
    mix = (a, b, k) => a + (b - a) * k,
    cmd = p.aim && !p.sleep,
    dn = p.dance > T,
    up = p.cast === 'up' || (typeof PW !== 'undefined' && PW.on && !cmd && !p.drag),
    fast = Math.min(1, Math.max(0, (p.sp || 0) - 40) / 120);
  const mv = Math.max(-1, Math.min(1, (p.vx || 0) / 8));
  p.ln = (p.ln || 0) + (mv - (p.ln || 0)) * ease(5);
  p.beamOn += ((cmd ? 1 : 0) - p.beamOn) * ease(4);
  // ride: 1 when he surfs on the pen
  p.rd = (p.rd || 0) + ((cmd || up || p.drag ? 0 : fast) - (p.rd || 0)) * ease(6);
  p.pw = (p.pw || 0) + ((typeof PW !== 'undefined' && PW.on ? 1 : 0) - (p.pw || 0)) * ease(4);
  const roll = p.ln * 0.26 + (dn ? Math.sin(T * 5) * 0.16 : 0),
    cr = Math.cos(roll),
    sr = Math.sin(roll),
    float = Math.max(p.rd, p.beamOn * fast, up ? 0.6 : 0),
    bob = -float * (4 + Math.sin(T * 4) * 1) - (dn ? Math.abs(Math.sin(T * 5)) * 3 : 0),
    br = Math.sin(T * 2) * 0.3;
  const push = (x, y, s1, v) => {
    y += bob + 20;
    out.push([(x * cr - y * sr) * z, (x * sr + y * cr - 20) * z, s1 * z, v]);
  };
  const side = cmd && p.aim[0] < p.x ? 1 : 0;
  p.hand += (side - p.hand) * ease(6);
  const sd = p.hand > 0.5 ? -1 : 1,
    a0 = cmd ? Math.atan2(p.aim[1] - (p.y - 26 * z), p.aim[0] - p.x) : 0;
  // arms
  let R = 1.15,
    L = 1.95;
  if (up) R = -1.1;
  else if (p.drag) {
    R = -0.7;
    L = 3.8;
  } else if (dn) {
    R = -0.6 + Math.sin(T * 5) * 0.5;
    L = 3.7 - Math.sin(T * 5) * 0.5;
  } else if (cmd) {
    if (sd > 0) R = a0;
    else L = a0;
  } else if (p.rd > 0.4) {
    R = -0.15 + Math.sin(T * 5) * 0.12;
    L = 3.3 - Math.sin(T * 5) * 0.12;
  } else if (p.wave > T) L = 3.9 + Math.sin(T * 9) * 0.3;
  p.aR = near(p.aR, R, ease(7));
  p.aL = near(p.aL, L, ease(7));
  const HX = (k) => (k > 0 ? 11 + Math.cos(p.aR) * 10.5 : -11 + Math.cos(p.aL) * 10.5),
    HY = (k) => -26 + Math.sin(k > 0 ? p.aR : p.aL) * 10.5;
  // the pen: upright at his side, aimed, or flat under his feet
  p.sR = near(p.sR, up ? -1.57 : cmd ? a0 : p.rd > 0.3 ? (mv < 0 ? 3.14 : 0) : -1.45, ease(7));
  const hx = mix(HX(1), HX(-1), p.hand),
    hy = mix(HY(1), HY(-1), p.hand),
    ca = Math.cos(p.sR),
    sa = Math.sin(p.sR),
    f = mix(cmd || up ? 8 : 6, 0, p.rd),
    px = mix(hx, 0, p.rd) + ca * f,
    py = mix(hy, 2.4, p.rd) + sa * f;
  const pen = (a, b, s1, v) => push(px + ca * a - sa * b, py + sa * a + ca * b, s1, v);
  for (let a = -21.5; a < 16; a += st)
    for (let b = -1.5; b <= 1.5; b += st) {
      const m = Math.abs(b);
      if (a > 9 && m > (16.5 - a) * 0.28) continue;
      if (a > 14.4 && m < 0.6) p.tipK = out.length;
      pen(
        a,
        b,
        st * 0.54,
        a > 9
          ? m < 0.3 && a < 13
            ? 0.3
            : 1
          : a > 7.4
            ? 0.98
            : a < -12
              ? 0.9
              : 0.34 + (b < 0 ? 0.24 : 0) + 0.3 * Math.max(0, Math.sin(a * 0.3 - T * 2.4)) ** 6,
      );
    }
  {
    const x = px + ca * 16,
      y = py + sa * 16 + bob + 20;
    p.tip = [(x * cr - y * sr) * z, (x * sr + y * cr - 20) * z];
  }
  for (const [x, y, s1, v] of S0.tank) push(x - 10, -16 + y, s1, v);
  for (const [k, w1] of [
    [-1, 0],
    [1, 1],
  ])
    for (const [x, y, s1, v] of S0.shoe)
      push(k * mix(4.6, 6.6, p.rd) + x * k, y - 0.4 + (float > 0.2 && p.rd < 0.4 ? Math.sin(T * 5 + w1 * 2) * 0.8 * float : 0), s1, v);
  for (const [x, y, s1, v] of S0.body) push(x * (1 + br * 0.02), -5 + y, s1, v);
  const arm = (x0, a, m) => {
    const C = Math.cos(a),
      D = Math.sin(a);
    for (const [x, y, s1, v] of S0.arm) push(x0 + C * x - D * y, -26 + D * x + C * y, s1, v * m);
  };
  arm(-11, p.aL, 0.8);
  arm(11, p.aR, 1);
  const shut = p.sleep || T % 4.3 < 0.13,
    look = p.look * 1.3,
    nod = p.sleep ? 1.6 + Math.sin(T * 1.6) * 0.5 : br;
  for (const [x, y, s1, v] of S0.head) {
    const eye = Math.abs(Math.abs(x) - 3.5) < 1.7 && y > -8.2 && y < -5.8,
      hair = y < -16 ? (-16 - y) * 0.2 : 0;
    push(
      x + look * (Math.abs(x) < 7 && y > -13 ? 1 : 0.35) + Math.sin(T * 2.6) * hair * 0.6 - p.ln * hair * 3,
      -28 + y + nod - hair * p.pw * 2,
      s1,
      eye && shut ? (y > -6.9 ? 0.1 : 0.9) : v,
    );
  }
  // the scarf streams behind him and never quite settles
  const wind = p.ln < -0.15 ? 1 : -1,
    gust = 0.45 + Math.min(1, Math.abs(p.ln) + float * 0.6 + p.pw * 0.6);
  for (let k = 0; k < 24; k += st) {
    const wave = Math.sin(k * 0.42 - T * 5) * (0.3 + k * 0.09) * gust;
    for (let j = 0; j < 3; j += st)
      push(
        wind * (4 + k * (0.55 + gust * 0.35)),
        -28 + j + k * (0.75 - gust * 0.62) + wave,
        st * 0.56,
        j < 1 ? 1 : 0.7 + 0.2 * Math.sin(k * 0.42 - T * 5),
      );
  }
  for (let x = -6; x <= 6; x += st) for (let j = 0; j < 3; j += st) push(x, -29.4 + j + Math.abs(x) * -0.12, st * 0.56, j < 1 ? 1 : 0.76);
  return out;
}
