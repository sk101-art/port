// 1. paint every part once — Cyan-eyed armored hero (no props, no companion)
function paintGuide({ part, lit, c, g }) {
  const CYAN = '#1ce8ff';
  const CYAN_CORE = '#a8f8ff';
  const shape = (pts) => () => {
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
  };
  const oval = (v, x, y, a, b) => {
    c.fillStyle = typeof v === 'number' ? g(v) : v;
    c.beginPath();
    c.ellipse(x, y, a, b, 0, 0, Math.PI * 2);
    c.fill();
  };
  const fill = (v, pts) => {
    c.fillStyle = typeof v === 'number' ? g(v) : v;
    shape(pts)();
    c.fill();
  };
  const stroke = (v, w, pts) => {
    c.strokeStyle = typeof v === 'number' ? g(v) : v;
    c.lineWidth = w;
    shape(pts)();
    c.stroke();
  };
  const glowDot = (x, y, a, b = a) => {
    oval(CYAN, x, y, a, b);
    oval(CYAN_CORE, x, y, a * 0.45, b * 0.45);
  };
  const armorPlate = (pts, lo, hi, outline = 0.08) => {
    const gr = c.createLinearGradient(0, 0, 0, 20);
    gr.addColorStop(0, g(hi));
    gr.addColorStop(1, g(lo));
    fill(gr, pts);
    stroke(outline, 0.55, pts);
  };

  // HEAD: swept black hair, silver open-face helmet, cyan eyes, mustache & goatee
  part('head', 15, 18, 7.5, 17, () => {
    // armored neck
    fill(lit(4.5, 10.5, 0.2, 0.36), [
      [5.0, 13.0],
      [10.0, 13.0],
      [10.5, 17.5],
      [4.5, 17.5],
    ]);
    c.fillStyle = g(0.12);
    c.fillRect(5.2, 14.5, 4.6, 0.5);
    c.fillRect(5.2, 16.0, 4.6, 0.5);

    // face base
    fill(lit(3.0, 12.0, 0.72, 0.52), [
      [3.6, 5.2],
      [11.4, 5.2],
      [11.6, 9.8],
      [10.5, 13.2],
      [8.6, 14.6],
      [6.4, 14.6],
      [4.5, 13.2],
      [3.4, 9.8],
    ]);

    // silver helmet cheeks & chin guard
    fill(lit(2.4, 12.6, 0.85, 0.56), [
      [2.6, 5.2],
      [4.1, 5.2],
      [4.2, 10.6],
      [5.8, 13.0],
      [9.2, 13.0],
      [10.8, 10.6],
      [10.9, 5.2],
      [12.4, 5.2],
      [12.2, 11.4],
      [10.0, 14.8],
      [5.0, 14.8],
      [2.8, 11.4],
    ]);
    stroke(0.1, 0.5, [
      [2.6, 5.2],
      [4.1, 5.2],
      [4.2, 10.6],
      [5.8, 13.0],
      [9.2, 13.0],
      [10.8, 10.6],
      [10.9, 5.2],
      [12.4, 5.2],
      [12.2, 11.4],
      [10.0, 14.8],
      [5.0, 14.8],
      [2.8, 11.4],
    ]);
    // chin cyan glow
    c.fillStyle = CYAN;
    c.fillRect(6.3, 13.5, 2.4, 0.9);
    c.fillStyle = CYAN_CORE;
    c.fillRect(6.8, 13.7, 1.4, 0.5);

    // earpieces with cyan glow
    oval(0.68, 2.5, 9.2, 1.1, 1.7);
    oval(0.56, 12.5, 9.2, 1.1, 1.7);
    glowDot(2.3, 9.2, 0.6, 0.9);
    glowDot(12.7, 9.2, 0.6, 0.9);

    // helmet forehead band
    fill(lit(2.8, 12.2, 0.9, 0.62), [
      [3.0, 4.4],
      [12.0, 4.4],
      [12.2, 5.9],
      [8.6, 6.2],
      [7.5, 7.1],
      [6.4, 6.2],
      [2.8, 5.9],
    ]);
    stroke(0.1, 0.45, [
      [3.0, 4.4],
      [12.0, 4.4],
      [12.2, 5.9],
      [8.6, 6.2],
      [7.5, 7.1],
      [6.4, 6.2],
      [2.8, 5.9],
    ]);

    // swept-up black hair
    fill(lit(2.2, 13.0, 0.16, 0.06), [
      [2.8, 5.0],
      [1.8, 3.6],
      [2.8, 2.8],
      [2.2, 1.8],
      [4.2, 2.0],
      [4.4, 0.8],
      [6.2, 1.4],
      [6.8, 0.2],
      [8.6, 1.0],
      [10.4, 0.4],
      [11.4, 1.6],
      [12.8, 2.2],
      [12.2, 3.8],
      [12.4, 5.0],
      [11.2, 4.4],
      [3.8, 4.4],
    ]);
    c.strokeStyle = g(0.32);
    c.lineWidth = 0.4;
    for (const [x1, y1, x2, y2] of [
      [4.2, 4.2, 4.6, 1.5],
      [6.6, 4.0, 7.2, 0.8],
      [9.2, 4.0, 10.6, 1.2],
    ]) {
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.stroke();
    }

    // brows
    c.fillStyle = g(0.08);
    c.fillRect(4.3, 6.9, 2.5, 0.65);
    c.fillRect(8.2, 6.9, 2.5, 0.65);

    // glowing cyan eyes
    c.fillStyle = CYAN;
    c.fillRect(4.6, 7.9, 2.0, 0.9);
    c.fillRect(8.4, 7.9, 2.0, 0.9);
    c.fillStyle = CYAN_CORE;
    c.fillRect(5.0, 8.1, 1.2, 0.45);
    c.fillRect(8.8, 8.1, 1.2, 0.45);

    // mustache & goatee
    fill(0.1, [
      [4.8, 10.9],
      [7.5, 10.3],
      [10.2, 10.9],
      [10.2, 11.7],
      [9.2, 11.7],
      [8.6, 11.1],
      [6.4, 11.1],
      [5.8, 11.7],
      [4.8, 11.7],
    ]);
    fill(0.12, [
      [5.8, 12.1],
      [9.2, 12.1],
      [8.8, 13.1],
      [6.2, 13.1],
    ]);
    c.fillStyle = g(0.62);
    c.fillRect(6.2, 11.5, 2.6, 0.55);
  });

  // TORSO: broad silver armor, cyan chest reactor core, segmented abs, dark under-suit, hip cyan discs
  part('torso', 28, 22, 14, 21, () => {
    // dark under-suit base
    fill(0.12, [
      [6.0, 1.8],
      [22.0, 1.8],
      [24.4, 6.2],
      [20.6, 11.8],
      [19.6, 16.5],
      [19.8, 20.6],
      [8.2, 20.6],
      [8.4, 16.5],
      [7.4, 11.8],
      [3.6, 6.2],
    ]);

    // broad silver chest armor
    armorPlate(
      [
        [7.2, 1.5],
        [20.8, 1.5],
        [24.0, 4.6],
        [22.4, 9.6],
        [17.6, 11.0],
        [14.0, 10.2],
        [10.4, 11.0],
        [5.6, 9.6],
        [4.0, 4.6],
      ],
      0.48,
      0.88,
      0.1,
    );

    // collar armor
    fill(0.84, [
      [9.0, 0.6],
      [19.0, 0.6],
      [17.8, 3.0],
      [10.2, 3.0],
    ]);

    // glowing cyan chest reactor core
    oval(0.12, 14, 6.2, 3.0, 3.0);
    glowDot(14, 6.2, 2.3, 2.3);

    // cyan chest rib vents
    c.fillStyle = CYAN;
    c.fillRect(6.8, 10.6, 2.0, 0.65);
    c.fillRect(7.4, 11.7, 1.8, 0.65);
    c.fillRect(19.2, 10.6, 2.0, 0.65);
    c.fillRect(18.8, 11.7, 1.8, 0.65);

    // segmented silver ab plates
    for (const [y, w] of [
      [11.2, 7.6],
      [13.4, 6.8],
      [15.6, 6.0],
    ]) {
      armorPlate(
        [
          [14 - w / 2, y],
          [14 + w / 2, y],
          [14 + w / 2 - 0.6, y + 1.9],
          [14 - w / 2 + 0.6, y + 1.9],
        ],
        0.5,
        0.84,
        0.1,
      );
    }

    // lower pelvis / belt armor
    armorPlate(
      [
        [8.4, 17.6],
        [19.6, 17.6],
        [18.2, 20.8],
        [14.0, 21.6],
        [9.8, 20.8],
      ],
      0.44,
      0.82,
      0.1,
    );

    // hip cyan discs
    glowDot(8.2, 18.8, 1.2, 1.5);
    glowDot(19.8, 18.8, 1.2, 1.5);
  });

  // LIMBS pointing right along +x, origin at joint
  const armPart = (name, L, a, b, hasBand, hasNode) =>
    part(name, L + 2.5, 9, 1, 4.5, () => {
      // dark under-suit
      fill(0.14, [
        [0.4, 4.5 - a],
        [L + 1.2, 4.5 - b],
        [L + 1.2, 4.5 + b],
        [0.4, 4.5 + a],
      ]);
      // silver armor shell
      armorPlate(
        [
          [0.8, 4.5 - a * 0.92],
          [L * 0.5, 4.5 - a * 1.05],
          [L + 1.0, 4.5 - b * 0.9],
          [L + 1.0, 4.5 + b * 0.85],
          [L * 0.5, 4.5 + a * 0.95],
          [0.8, 4.5 + a * 0.85],
        ],
        0.46,
        0.88,
        0.1,
      );
      if (hasBand) {
        c.fillStyle = CYAN;
        c.fillRect(L * 0.35, 4.5 - b * 1.0, 1.2, b * 2.0);
      }
      if (hasNode) {
        glowDot(L * 0.65, 4.5, 1.1, 1.1);
      }
    });

  armPart('upR', 8, 3.1, 2.3, false, false);
  armPart('foR', 8, 2.5, 1.8, true, true);
  armPart('up', 8, 3.1, 2.3, false, false);
  armPart('fo', 8, 2.5, 1.8, true, true);

  // THIGH with vertical glowing cyan strip
  part('thigh', 13, 9, 1, 4.5, () => {
    fill(0.12, [
      [0.4, 4.5 - 3.6],
      [12.0, 4.5 - 2.6],
      [12.0, 4.5 + 2.6],
      [0.4, 4.5 + 3.6],
    ]);
    armorPlate(
      [
        [0.6, 1.1],
        [6.5, 0.7],
        [11.8, 1.8],
        [11.8, 6.2],
        [6.5, 7.3],
        [0.6, 7.1],
      ],
      0.46,
      0.86,
      0.1,
    );
    // cyan thigh energy strip
    c.fillStyle = CYAN;
    c.fillRect(2.2, 2.5, 8.2, 0.9);
    c.fillStyle = CYAN_CORE;
    c.fillRect(2.8, 2.75, 7.0, 0.4);
  });

  // SHIN with knee armor and glowing cyan strip
  part('shin', 11, 8, 1, 4, () => {
    fill(0.14, [
      [0.4, 4 - 2.5],
      [10.0, 4 - 1.9],
      [10.0, 4 + 1.9],
      [0.4, 4 + 2.5],
    ]);
    armorPlate(
      [
        [0.2, 1.2],
        [5.0, 1.2],
        [9.8, 2.0],
        [9.8, 6.0],
        [5.0, 6.6],
        [0.2, 6.4],
      ],
      0.48,
      0.88,
      0.1,
    );
    // knee cap highlight
    fill(0.92, [
      [0.2, 1.6],
      [2.6, 1.8],
      [2.6, 6.0],
      [0.2, 6.2],
    ]);
    // cyan shin strip
    c.fillStyle = CYAN;
    c.fillRect(3.4, 2.8, 5.2, 0.85);
    c.fillStyle = CYAN_CORE;
    c.fillRect(3.9, 3.05, 4.2, 0.35);
  });

  // SHOULDER PAULDRON with glowing cyan core
  part('pad', 12, 9, 5, 4.5, () => {
    armorPlate(
      [
        [0.8, 4.8],
        [2.2, 1.8],
        [6.8, 1.0],
        [11.2, 3.4],
        [10.8, 6.8],
        [6.0, 8.0],
        [1.4, 6.8],
      ],
      0.44,
      0.9,
      0.1,
    );
    glowDot(6.2, 4.2, 2.1, 1.7);
  });

  // EMPTY ARMORED FIST / HAND (no props or devices)
  part('hand', 5.5, 5.5, 0.6, 2.75, () => {
    armorPlate(
      [
        [0.2, 0.9],
        [3.3, 0.6],
        [4.8, 1.6],
        [4.8, 3.9],
        [3.3, 4.9],
        [0.2, 4.6],
      ],
      0.45,
      0.86,
      0.1,
    );
    c.fillStyle = g(0.18);
    c.fillRect(2.8, 1.9, 1.8, 0.45);
    c.fillRect(2.8, 3.1, 1.8, 0.45);
  });

  // ARMORED BOOT with glowing cyan toe strip
  part('boot', 9.5, 5.5, 2.8, 4.8, () => {
    armorPlate(
      [
        [0.6, 0.6],
        [4.8, 0.6],
        [8.8, 3.0],
        [8.8, 4.6],
        [0.4, 4.6],
      ],
      0.42,
      0.86,
      0.1,
    );
    c.fillStyle = g(0.14);
    c.fillRect(0.4, 4.2, 8.5, 0.65);
    // cyan toe glow
    c.fillStyle = CYAN;
    c.fillRect(6.2, 3.3, 2.3, 0.85);
    c.fillStyle = CYAN_CORE;
    c.fillRect(6.6, 3.55, 1.5, 0.35);
  });
}

// 2. put the parts together every frame
function drawPet(T, dt) {
  const p = pet,
    z = p.z,
    S0 = FIG[p.hi ? 'hi' : 'lo'],
    out = [],
    ease = (k) => Math.min(1, dt * k),
    cmd = p.aim && !p.sleep,
    dn = p.dance > T,
    // being clicked only changes his light to red (the site does that); his pose stays as it is
    pw = false,
    up = p.cast === 'up',
    slam = p.slam > T ? 1 - (p.slam - T) : -1,
    fast = Math.min(1, Math.max(0, (p.sp || 0) - 40) / 120),
    mv = Math.max(-1, Math.min(1, (p.vx || 0) / 8));
  p.ln = (p.ln || 0) + (mv - (p.ln || 0)) * ease(5);
  p.beamOn += ((cmd || up ? 1 : 0) - p.beamOn) * ease(4.5);
  const prevRd = p.rd || 0;
  p.rd = prevRd + ((p.drag ? 0 : Math.max(fast, p.cast === 'up' ? 1 : 0)) - prevRd) * ease(6);
  // Trigger superhero landing crouch when transitioning from flight to standing
  if (prevRd > 0.35 && p.rd <= 0.35 && !p.drag && !cmd) p.land = T + 0.65;
  p.pw = (p.pw || 0) + ((pw ? 1 : 0) - (p.pw || 0)) * ease(2.4);
  // Red flash when tapped/clicked or dragged
  const redTarget = p.drag || (p.tapUntil || 0) > T ? 1 : 0;
  p.red = (p.red || 0) + (redTarget - (p.red || 0)) * ease(redTarget ? 14 : 4);

  const to = cmd ? (p.aim[0] < p.x ? -1 : 1) : p.rd > 0.4 && Math.abs(mv) > 0.15 ? Math.sign(mv) : p.fc || 1;
  p.fc = to;
  p.fl = (p.fl || 1) + (to - (p.fl || 1)) * ease(10);
  const F = Math.abs(p.fl) < 0.15 ? 0.15 * to : p.fl,
    a0 = cmd ? Math.atan2(p.aim[1] - (p.y - 34 * z), Math.abs(p.aim[0] - p.x)) : 0,
    // never crouch while building: it pulled his arm, and the light, down to his legs
    landK = !cmd && p.land > T ? Math.sin(((p.land - T) / 0.65) * Math.PI) : 0,
    effort = up ? Math.sin(T * 26) * 0.08 : 0;

  // Confident hero stance at rest: feet slightly apart, arms down at sides with lightly clenched fists
  let J = [1.38, 1.52, 1.76, 1.62, 1.48, 1.56, 1.66, 1.58];
  if (slam >= 0) J = slam < 0.35 ? [-1.2, -1.5, 4.2, 4.6, 0.7, 2.0, 1.7, 1.6] : [1.1, 1.3, 2.1, 1.9, 1.0, 1.8, 2.15, 1.5];
  else if (p.drag) J = [-0.6 + Math.sin(T * 9) * 0.2, -1, 3.7 - Math.sin(T * 9) * 0.2, 4.1, 1.2, 1.9, 1.9, 2.1];
  else if (landK > 0.05) {
    // 3-point superhero landing: one fist planted down, other arm swept back, deep crouched knee
    J = [1.45, 1.68, 2.65, 2.85, 0.75, 2.35, 2.15, 1.15];
  } else if (up) {
    // Building universe / ultimate move: BOTH arms raised & thrust forward with extreme effort + chest repulsor
    J = [-0.35 + effort, -0.15 - effort, 3.45 - effort, 3.25 + effort, 1.18, 1.82, 1.95, 1.65];
  } else if (cmd) J = [a0, a0, 2.35, 1.15, 1.12, 1.75, 1.98, 1.75];
  else if (dn) J = [-0.5 + Math.sin(T * 5) * 0.4, -1.3, 3.6 + Math.sin(T * 5) * 0.4, 4.4, 1.2, 1.7, 1.9, 1.5];
  else if (p.rd > 0.25) {
    // Rocket flight: arms swept back-down for thruster steering, legs angled in flight
    J = [1.05, 1.25, 2.05, 1.88, 1.28, 1.78, 1.95, 1.65];
  } else if (p.wave > T) J = [1.38, 1.52, 3.9, 4.6 + Math.sin(T * 9) * 0.35, 1.48, 1.56, 1.66, 1.58];
  else if (p.sleep) J = [1.1, 2.6, 2.05, 0.45, 1.48, 1.56, 1.66, 1.58];

  p.J = p.J || J.slice();
  for (let i = 0; i < 8; i++) p.J[i] += (J[i] - p.J[i]) * ease(slam >= 0 || landK > 0.05 ? 16 : 8);

  const j = p.J,
    hipY = -Math.max(Math.sin(j[4]) * 11 + Math.sin(j[5]) * 9, Math.sin(j[6]) * 11 + Math.sin(j[7]) * 9) - 3.4,
    lift = p.rd * 5 + p.pw * 1.5 + (dn ? Math.abs(Math.sin(T * 5)) * 3 : 0),
    bob = -lift - p.rd * Math.sin(T * 3.4) * 0.8 + landK * 4.2,
    roll = p.ln * 0.18 * Math.sign(F) + (up ? effort * 0.5 : 0),
    cr = Math.cos(roll),
    sr = Math.sin(roll),
    br = Math.sin(T * 1.8) * 0.16;

  // Power-up wave climbs from boots to helmet
  const wave = p.pw > 0.01 && p.pw < 0.985 ? p.pw * 62 - 4 : -99;

  const push = (x, y, s1, v, ac = 0) => {
    y += bob;
    if (ac) v = Math.min(1.18, 0.86 + 0.18 * Math.sin(T * 3.2 - y * 0.15) + p.beamOn * 0.14 + p.pw * 0.18);
    if (y > -40) {
      const d = 1 - Math.abs(-y - wave) / 7;
      if (d > 0) {
        x += Math.sign(x || 1) * d * (1.8 + ((Math.abs(x * 7.3 + y * 3.1) | 0) % 3));
        y -= d * 1.8;
        v += d * 0.45;
      }
    }
    const X = x * F,
      Y = y + 24;
    out.push([(X * cr - Y * sr * Math.sign(F)) * z, (X * sr * Math.sign(F) + Y * cr - 24) * z, s1 * z, v, ac]);
  };

  const put = (name, x0, y0, a, m = 1) => {
    const C = Math.cos(a),
      D = Math.sin(a);
    for (const [x, y, s1, v, ac] of S0[name]) push(x0 + C * x - D * y, y0 + D * x + C * y, s1, ac ? v : v * m, ac);
  };

  const joint = (x, y, a, L) => [x + Math.cos(a) * L, y + Math.sin(a) * L];
  const top = hipY - 17.5 + br,
    shR = [10.4, top + 2.6],
    shL = [-10.4, top + 2.6],
    elR = joint(...shR, j[0], 8),
    haR = joint(...elR, j[1], 8.2),
    elL = joint(...shL, j[2], 8),
    haL = joint(...elL, j[3], 8.2);

  // Light origin (p.tip): chest reactor core as ultimate move when building/powering up, palm when commanding
  const g0 = cmd && !up ? p.beamOn : 0,
    chest = [0, top + 6.7],
    palm = [haR[0] + Math.cos(j[1]) * 3.5, haR[1] + Math.sin(j[1]) * 3.5],
    lx_ = chest[0] + (palm[0] - chest[0]) * g0,
    ly_ = chest[1] + (palm[1] - chest[1]) * g0;

  p.tipK = 0;
  // Grain 0 sits directly at p.tip as the glowing emitter point (pulses brighter on chest repulsor ultimate)
  push(lx_, ly_, up ? 0.95 : 0.62, up ? 1.35 : 1.15, 1);
  {
    const X = lx_ * F,
      Y = ly_ + bob + 24,
      r = Math.sign(F) * sr;
    p.tip = [(X * cr - Y * r) * z, (X * r + Y * cr - 24) * z];
  }

  // Rocket repulsor jet plumes from BOTH feet and BOTH palms while flying
  if (p.rd > 0.25) {
    const jet = (jx, jy, k) => {
      const f = p.rd * (0.7 + 0.3 * Math.sin(T * 32 + k * 2.1));
      for (let s = 1; s <= 4; s++) {
        const d = s * 2.2 * f;
        push(jx + Math.sin(T * 40 + s + k) * 0.7, jy + d, (0.62 - s * 0.1) * p.rd, 1.25 - s * 0.16, 1);
      }
    };
    const fL = joint(...joint(-3.6, hipY, j[6], 11), j[7], 9.5);
    const fR = joint(...joint(3.6, hipY, j[4], 11), j[5], 9.5);
    jet(fL[0], fL[1] + 3.8, 0);
    jet(fR[0], fR[1] + 3.8, 1);
    jet(haL[0], haL[1] + 2.2, 2);
    jet(haR[0], haR[1] + 2.2, 3);
  }

  // Back arm
  put('up', ...shL, j[2], 0.78);
  put('fo', ...elL, j[3], 0.78);
  put('hand', ...haL, j[3], 0.78);

  // Legs
  for (const [sd, a, b, m] of [
    [-1, j[6], j[7], 0.82],
    [1, j[4], j[5], 1],
  ]) {
    const h0 = [sd * 3.6, hipY],
      k = joint(...h0, a, 11),
      f = joint(...k, b, 9.5);
    put('thigh', ...h0, a, m);
    put('shin', ...k, b, m);
    for (const [x, y, s1, v, ac] of S0.boot) push(f[0] + x * sd, f[1] + 3.4 + y - 0.3, s1, ac ? v : v * m, ac);
  }

  // Torso
  for (const [x, y, s1, v, ac] of S0.torso) push(x, top + 19.5 + y, s1, v, ac);

  // Shoulder pauldrons
  const pad = (sd, a, m) => {
    const t = Math.max(-0.45, Math.min(0.45, (a - 1.35) * 0.35)),
      C = Math.cos(t),
      D = Math.sin(t);
    for (const [x, y, s1, v, ac] of S0.pad) push(sd * (9.5 + C * x - D * y), top + 2.0 + D * x + C * y, s1, ac ? v : v * m, ac);
  };
  pad(-1, 3.14 - j[2], 0.84);

  // Head with blink & look
  const shut = p.sleep || T % 4.6 < 0.12,
    look = p.look * Math.sign(F) * 0.7,
    nod = p.sleep ? 1.1 : 0;
  for (const [x, y, s1, v, ac] of S0.head) {
    const face = Math.abs(x) < 4.5 && y > -12.5 && y < -2,
      eye = shut && ac && y > -9.6 && y < -8.0;
    push(x + look * (face ? 1 : 0.4), top + 1.8 + y + nod, s1, eye ? 0.45 : v, eye ? 0 : ac);
  }

  // Front arm & empty fist
  put('upR', ...shR, j[0], 1);
  put('foR', ...elR, j[1], 1);
  put('hand', ...haR, j[1], 1);
  pad(1, j[0], 1);

  return out;
}
