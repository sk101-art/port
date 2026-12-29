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

  // HEAD AND TORSO FROM BEHIND, for when he turns to face the page
  part('headB', 15, 18, 7.5, 17, () => {
    fill(lit(4.5, 10.5, 0.2, 0.36), [
      [5.0, 13.0],
      [10.0, 13.0],
      [10.5, 17.5],
      [4.5, 17.5],
    ]);
    const skull = [
      [2.6, 5.0],
      [12.4, 5.0],
      [12.2, 11.4],
      [10.2, 14.6],
      [4.8, 14.6],
      [2.8, 11.4],
    ];
    fill(lit(2.4, 12.6, 0.9, 0.56), skull);
    stroke(0.1, 0.5, skull);
    c.fillStyle = g(0.14);
    c.fillRect(7.25, 6.4, 0.5, 7.4);
    c.fillRect(3.4, 9.6, 8.2, 0.45);
    c.fillStyle = CYAN;
    c.fillRect(6.3, 11.6, 2.4, 0.9);
    oval(0.68, 2.5, 9.2, 1.1, 1.7);
    oval(0.56, 12.5, 9.2, 1.1, 1.7);
    glowDot(2.3, 9.2, 0.6, 0.9);
    glowDot(12.7, 9.2, 0.6, 0.9);
    fill(lit(2.2, 13.0, 0.17, 0.06), [
      [2.6, 8.2],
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
      [12.4, 8.2],
      [10.6, 7.0],
      [9.0, 8.6],
      [7.5, 7.2],
      [6.0, 8.6],
      [4.4, 7.0],
    ]);
  });
  part('torsoB', 28, 22, 14, 21, () => {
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
    // two shoulder plates with the spine between them
    armorPlate([[7.2, 1.3], [13.3, 1.3], [13.3, 9.4], [10.2, 11.2], [5.6, 9.0], [4.0, 4.6]], 0.44, 0.86, 0.1);
    armorPlate([[14.7, 1.3], [20.8, 1.3], [24.0, 4.6], [22.4, 9.0], [17.8, 11.2], [14.7, 9.4]], 0.4, 0.78, 0.1);
    fill(0.8, [
      [9.4, 0.4],
      [18.6, 0.4],
      [17.2, 2.4],
      [10.8, 2.4],
    ]);
    for (let i = 0; i < 6; i++) {
      c.fillStyle = i % 2 ? g(0.7) : CYAN;
      c.fillRect(13.55, 3.0 + i * 2.35, 0.9, 1.7);
    }
    armorPlate([[9.4, 11.8], [13.0, 11.0], [13.0, 16.8], [10.2, 16.8]], 0.44, 0.76, 0.1);
    armorPlate([[15.0, 11.0], [18.6, 11.8], [17.8, 16.8], [15.0, 16.8]], 0.4, 0.7, 0.1);
    armorPlate([[8.4, 17.6], [19.6, 17.6], [18.2, 20.8], [14.0, 21.6], [9.8, 20.8]], 0.44, 0.8, 0.1);
    glowDot(8.2, 18.8, 1.0, 1.3);
    glowDot(19.8, 18.8, 1.0, 1.3);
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

  // HANDS, fingers along +x and the thumb on the +y side. Both are cut into finer grains than the rest of him.
  // a jointed finger: two or three plates with a dark line between them
  const finger = (x, y, ang, len, wide, n) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    for (let i = 0; i < n; i++) {
      const L = len / n,
        w = wide * (1 - i * 0.1);
      c.fillStyle = g(0.92 - i * 0.07);
      c.beginPath();
      c.roundRect(i * L, -w / 2, L - 0.14, w, i === n - 1 ? [0.1, w / 2, w / 2, 0.1] : 0.12);
      c.fill();
    }
    c.restore();
  };
  // open palm: wrist cuff, palm, heel of the thumb, four spread fingers, and the repulsor set into the middle
  part('hand', 11, 10, 0.6, 4.6, () => {
    fill(0.5, [
      [0.2, 3.0],
      [1.3, 2.9],
      [1.3, 6.3],
      [0.2, 6.2],
    ]);
    finger(5.2, 2.55, -0.3, 3.7, 1.12, 3);
    finger(5.6, 3.85, -0.09, 4.4, 1.16, 3);
    finger(5.6, 5.15, 0.1, 4.2, 1.14, 3);
    finger(5.1, 6.4, 0.32, 3.3, 1.02, 3);
    finger(2.4, 6.5, 1.02, 3.3, 1.25, 2);
    fill(lit(1.2, 5.8, 0.66, 0.86), [
      [1.4, 2.8],
      [2.6, 2.0],
      [5.3, 1.95],
      [5.9, 3.2],
      [5.9, 5.7],
      [5.2, 7.0],
      [3.2, 7.3],
      [1.4, 6.4],
    ]);
    oval(0.16, 3.6, 4.6, 1.75, 1.75);
    oval(0.7, 3.6, 4.6, 1.4, 1.4);
    oval(1, 3.6, 4.6, 0.95, 0.95);
  });
  // hand at rest: fingers together and a little curled
  part('rest', 8.5, 7, 0.6, 3.4, () => {
    fill(0.5, [
      [0.2, 1.9],
      [1.2, 1.8],
      [1.2, 5.0],
      [0.2, 4.9],
    ]);
    fill(0.16, [
      [3.9, 1.3],
      [6.4, 1.7],
      [6.7, 4.3],
      [3.9, 5.2],
    ]);
    finger(4.3, 1.6, 0.1, 2.7, 0.7, 2);
    finger(4.5, 2.65, 0.05, 3.2, 0.72, 2);
    finger(4.5, 3.7, 0.0, 3.1, 0.72, 2);
    finger(4.3, 4.75, -0.07, 2.5, 0.68, 2);
    fill(lit(1.0, 4.6, 0.66, 0.88), [
      [1.2, 1.7],
      [4.2, 1.25],
      [4.6, 2.4],
      [4.6, 4.4],
      [4.2, 5.25],
      [1.2, 5.0],
    ]);
    fill(0.24, [
      [4.25, 1.5],
      [4.6, 1.5],
      [4.6, 5.0],
      [4.25, 5.0],
    ]);
    finger(1.9, 5.45, 0.5, 2.9, 1.0, 2);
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
// Angles are in radians: 0 points the way he faces, PI / 2 points down. Lean is how far his whole body tips toward the way he faces.
function drawPet(T, dt) {
  const p = pet,
    z = p.z,
    S0 = FIG[p.hi ? 'hi' : 'lo'],
    out = [],
    ease = (k) => Math.min(1, dt * k),
    lim = (v, a, b) => Math.max(a, Math.min(b, v)),
    mix = (a, b, k) => a + (b - a) * k,
    go = (key, to, k) => (p[key] = (p[key] || 0) + (to - (p[key] || 0)) * ease(k)),
    charge = p.charge || 0,
    blast = p.blast || 0,
    intro = p.cast === 'up',
    chestOn = charge > 0.02 || blast > 0.05,
    cmd = !!p.aim && !p.sleep && !chestOn && !intro,
    dn = p.dance > T,
    slam = p.slam > T ? 1 - (p.slam - T) : -1,
    air = p.hi ? 0 : p.air || 0,
    steer = p.steer || 0,
    climb = p.climb || 0;
  go('beamOn', cmd || chestOn ? 1 : 0, 4.5);

  // which way he faces
  const face = (cmd || chestOn) && p.aim ? (Math.abs(p.aim[0] - p.x) > 14 ? Math.sign(p.aim[0] - p.x) : p.fc || 1) : air > 0.4 && Math.abs(steer) > 0.22 ? Math.sign(steer) : p.fc || 1;
  p.fc = face;
  go('fl', face, 10);
  // back goes from 0, facing us, to 1, facing the page. Halfway he is edge on
  const back = p.back || 0,
    rear = back > 0.5,
    F = (Math.abs(p.fl) < 0.15 ? 0.15 * face : p.fl) * Math.max(0.14, Math.abs(Math.cos(Math.PI * back))),
    sg = Math.sign(F);

  // the angle to his work, measured from his chest
  const a = p.aim ? lim(Math.atan2(p.aim[1] - (p.y - 34 * z), Math.max(12, Math.abs(p.aim[0] - p.x))), -1.25, 1.45) : 0;

  // both hands: pull back, then push out and fire
  if (cmd && !p.was) p.cmdAt = T;
  p.was = cmd;
  const since = cmd ? T - p.cmdAt : 9,
    pull = cmd && since < 0.2,
    // no light until both arms are up and on the target, so it can never start down by his legs
    set = p.J && Math.max(Math.abs(p.J[1] - (a - (p.th || 0) * sg)), Math.abs(p.J[3] - (a - (p.th || 0) * sg))) < 0.4;
  p.fire = go('fireK', cmd && !pull && set ? 1 : 0, cmd ? (set ? 20 : 12) : 45) * (0.9 + 0.1 * Math.sin(T * 47));
  go('turn', cmd ? 1 : back > 0.02 ? 0 : chestOn ? 0.45 : air * Math.min(1, Math.abs(steer) * 1.4) * 0.6, 9);
  const tn = p.turn;

  // Lean. When he works on something low his body tips over it, so his legs trail behind and the light never crosses them.
  // In flight he tips the way his thrust must push him: forward to go sideways, upright to climb, upright and braking to come down
  let lean = 0;
  if (chestOn) lean = lim(a - 0.2, -0.5, 1.2) - charge * 0.3 + blast * 0.1;
  else if (cmd) lean = (a > 0.3 ? a - 0.3 : a < -0.6 ? (a + 0.6) * 0.5 : 0) + air * steer * sg * 0.25;
  else lean = Math.atan2(1.9 * steer, 1 - 0.5 * climb) * air * sg;
  if (slam >= 0 || back > 0.02) lean = 0;
  p.thV = (p.thV || 0) + ((lean * sg - (p.th || 0)) * 95 - (p.thV || 0) * 15) * Math.min(dt, 0.034);
  p.th = (p.th || 0) + p.thV * Math.min(dt, 0.034);
  const th = p.hi ? 0 : p.th,
    ct = Math.cos(th),
    st = Math.sin(th),
    al = a - th * sg, // the angle to his work as his own body sees it
    crouch = p.landed > T ? Math.sin(((p.landed - T) / 0.45) * Math.PI) : 0,
    shake = blast * Math.sin(T * 70) * 0.03;

  // Pose: right upper arm, right forearm, left upper arm, left forearm, right thigh, right shin, left thigh, left shin
  let J = [1.28, 1.42, 1.86, 1.72, 1.48, 1.56, 1.66, 1.58],
    hR = 0,
    hL = 0,
    speed = 9;
  if (air > 0.35) {
    // straight body, palms down and a little out. He opens his arms wide to brake on the way down
    const brake = lim(climb, 0, 1) * 0.5,
      tuck = Math.min(1, Math.hypot(steer, Math.min(0, climb))) * 0.14;
    J = [1.12 - brake + tuck, 1.24 - brake * 0.7 + tuck, 2.02 + brake - tuck, 1.9 + brake * 0.7 - tuck, 1.5, 1.62 + Math.abs(steer) * 0.12, 1.66, 1.6 + Math.abs(steer) * 0.22];
    hR = -1.15;
    hL = 1.15;
  }
  if (slam >= 0) {
    J = slam < 0.35 ? [-1.2, -1.5, 4.2, 4.6, 0.7, 2.0, 1.7, 1.6] : [1.05, 1.25, 2.1, 1.9, 1.0, 1.8, 2.15, 1.5];
    hR = hL = 0;
    speed = 16;
  } else if (intro) J = [0.75, 0.2, 2.39, 2.94, 1.22, 1.7, 1.92, 1.56];
  else if (back > 0.02) {
    // facing the page: fists drawn in to the reactor, then arms flung wide as it lets go
    const k = lim(blast * 1.2, 0, 1),
      A0 = [1.02, 2.35, 2.12, 0.79, 1.45, 1.62, 1.69, 1.52],
      B0 = [-0.42 + shake, -0.62, 3.56 - shake, 3.76, 1.28, 1.46, 1.86, 1.68];
    J = A0.map((v, i) => mix(v, B0[i], k));
    hR = hL = 0;
    speed = blast > 0.05 ? 20 : 8;
  } else if (chestOn) {
    // charge: elbows drawn back, knees up, chest pulled in. blast: arms thrown back and open, chest driven forward
    const k = lim(blast * 1.3, 0, 1),
      A0 = [2.0, 0.75, 2.5, 1.3, 1.02, 2.15, 1.4, 2.2],
      B0 = [0.62 + shake, 1.0, 2.6 - shake, 2.95, 1.32, 1.95, 1.72, 1.98];
    J = A0.map((v, i) => mix(v, B0[i], k));
    hR = hL = 0;
    speed = blast > 0.05 ? 24 : 7;
  } else if (cmd) {
    // both palms on the work, the far hand just under the near one, with a small kick from the repulsors
    const kick = Math.sin(T * 23) * 0.035;
    J = pull ? [al + 1.75, al - 0.35, al + 2.0, al - 0.15] : [al - 0.1 + kick, al - 0.02, al + 0.3 - kick, al + 0.02];
    J.push(...(air > 0.35 ? [1.22, 1.98, 1.6, 1.78] : [1.24, 1.6, 1.94, 1.68]));
    hR = hL = -1.2;
    speed = pull ? 20 : 24;
  } else if (dn) J = [-0.5 + Math.sin(T * 5) * 0.4, -1.3, 3.6 + Math.sin(T * 5) * 0.4, 4.4, 1.2, 1.7, 1.9, 1.5];
  else if (p.wave > T && air < 0.35) J = [1.28, 1.42, 3.9, 4.6 + Math.sin(T * 9) * 0.35, 1.48, 1.56, 1.66, 1.58];
  else if (crouch > 0.02) {
    // touch down on one knee with a hand to the ground
    const L = [1.15, 1.45, 2.7, 3.0, 0.55, 1.95, 1.9, 2.75];
    J = J.map((v, i) => mix(v, L[i], crouch));
    speed = 20;
  }
  p.J = p.J || J.slice();
  for (let i = 0; i < 8; i++) p.J[i] += (J[i] - p.J[i]) * ease(speed);
  go('hR', hR, 13);
  go('hL', hL, 13);

  const j = p.J,
    ground = -Math.max(Math.sin(j[4]) * 11 + Math.sin(j[5]) * 9, Math.sin(j[6]) * 11 + Math.sin(j[7]) * 9) - 3.4,
    hipY = mix(ground, -23.4, air),
    // the chest draws back from the target while charging and jumps toward it when it fires
    heave = blast * 2.6 - charge * 3.4,
    bx = heave * Math.cos(al),
    by = heave * Math.sin(al) - air * (2.2 + Math.sin(T * 2.6) * 0.7) - (dn ? Math.abs(Math.sin(T * 5)) * 3 : 0),
    br = Math.sin(T * 1.8) * 0.14,
    PV = -30;

  // body units to pixels from his feet: mirror to the side he faces, then tip about his waist
  const spot = (x, y) => {
      const X = (x + bx) * F,
        Y = y + by - PV;
      return [(X * ct - Y * st) * z, (X * st + Y * ct + PV) * z];
    },
    aimed = (ang) => {
      const X = Math.cos(ang) * sg,
        Y = Math.sin(ang);
      return [X * ct - Y * st, X * st + Y * ct];
    };
  const push = (x, y, s1, v, ac = 0) => {
    // the blast is on his far side, so he goes dark against it
    if (rear) v *= 1 - 0.62 * blast;
    if (ac) v = Math.min(1.2, 0.88 + 0.12 * Math.sin(T * 3.2 - y * 0.15) + p.beamOn * 0.12 + charge * 0.2);
    const q = spot(x, y);
    out.push([q[0], q[1], s1 * z, v, ac]);
  };
  const put = (name, x0, y0, g, m = 1) => {
    const C = Math.cos(g),
      D = Math.sin(g);
    for (const [x, y, s1, v, ac] of S0[name]) push(x0 + C * x - D * y, y0 + D * x + C * y, s1, ac ? v : v * m, ac);
  };
  // which hand to show, which side the thumb is on, and how far the palm is turned from the viewer
  const hold = (x0, y0, g, turned, thumb, m) => {
    const C = Math.cos(g),
      D = Math.sin(g),
      open = Math.abs(turned) > 0.45 || chestOn,
      flat = thumb * (open ? 0.86 : 0.92);
    for (const [x, y, s1, v, ac] of S0[open ? 'hand' : 'rest']) push(x0 + C * x * 0.8 - D * y * flat * 0.8, y0 + D * x * 0.8 + C * y * flat * 0.8, s1 * 0.86, ac ? v : v * m, ac);
  };
  const joint = (x, y, g, L) => [x + Math.cos(g) * L, y + Math.sin(g) * L];
  // turning toward the work narrows the shoulders, and brings the far arm in front of his chest
  const top = hipY - 17.5 + br,
    shR = [10.4 - 2.6 * tn, top + 2.6 - 0.6 * tn],
    shL = [-10.4 + 9.6 * tn, top + 2.6 + 3.4 * tn],
    elR = joint(...shR, j[0], 8),
    haR = joint(...elR, j[1], 8.2),
    elL = joint(...shL, j[2], 8),
    haL = joint(...elL, j[3], 8.2),
    aR = j[1] + p.hR,
    aL = j[3] + p.hL,
    palm = (ha, fore, hand) => joint(...joint(...ha, hand, 2.4), fore, 0.7),
    pR = palm(haR, j[1], aR),
    pL = palm(haL, j[3], aL),
    core = [1.6 * tn, top + 6.7];

  // light leaves from both palms, or from the reactor in his chest, and from nowhere else
  p.src = [spot(...pR), spot(...pL), spot(...core)];
  p.tip = cmd ? p.src[0] : p.src[2];
  p.tipK = 0;
  push(...(cmd ? pR : core), 0.5, 1.2);

  // jets: always opposite to where the thrust has to push him. Two boots like rockets, two palms to steer and steady
  const power = air * lim(0.72 - climb * 0.5 + Math.abs(steer) * 0.35, 0.42, 1.3) * (0.93 + 0.07 * Math.sin(T * 39)),
    free = 1 - Math.max(p.fireK || 0, Math.min(1, charge * 3), blast),
    footR = joint(...joint(3.6 - tn, hipY, j[4], 11), j[5], 9.5),
    footL = joint(...joint(-3.6 + tn, hipY, j[6], 11), j[7], 9.5),
    jet = (at, ang, len, wide, k) => {
      const q = spot(...at),
        d = aimed(ang);
      return [q[0], q[1], d[0], d[1], len * z * (0.55 + 0.45 * power), wide * z, k];
    };
  p.jets = [
    jet(joint(...footR, j[5], 4.6), mix(j[5], Math.PI / 2, 0.6), 21, 1.75, power),
    jet(joint(...footL, j[7], 4.6), mix(j[7], Math.PI / 2, 0.6), 21, 1.75, power),
    jet(pR, Math.PI / 2 - 0.12, 14, 1.35, power * free),
    jet(pL, Math.PI / 2 + 0.12, 14, 1.35, power * free),
  ];

  const armL = () => {
      put('up', ...shL, j[2], 0.85);
      put('fo', ...elL, j[3], 0.85);
      hold(...haL, aL, p.hL, cmd ? 1 : -1, 0.88);
    },
    front = tn > 0.55 && cmd,
    armR = () => {
      put('upR', ...shR, j[0], 1);
      put('foR', ...elR, j[1], 1);
      hold(...haR, aR, p.hR, 1, 1);
    };
  if (!front) armL();
  // from behind, both arms are beyond his body
  if (rear) armR();

  // legs, with the toes pointed down in the air
  for (const [sd, g, b, m] of [
    [-1, j[6], j[7], 0.82],
    [1, j[4], j[5], 1],
  ]) {
    const h0 = [sd * (3.6 - tn), hipY],
      k = joint(...h0, g, 11),
      f = joint(...k, b, 9.5),
      side = sd < 0 && tn > 0.5 ? 1 : sd,
      toe = air * 0.95 + (b - 1.57) * 0.8 * side * Math.max(air, crouch),
      C = Math.cos(toe),
      D = Math.sin(toe);
    put('thigh', ...h0, g, m);
    put('shin', ...k, b, m);
    for (const [x, y, s1, v, ac] of S0.boot) push(f[0] + (C * x - D * y) * side, f[1] + 3.1 + D * x + C * y, s1, ac ? v : v * m, ac);
  }

  // torso
  for (const [x, y, s1, v, ac] of S0[rear ? 'torsoB' : 'torso']) push(x * (1 - 0.2 * tn) + 1.6 * tn * (y < -8 ? 1 : 0.4), top + 19.5 + y, s1, v, ac);

  // shoulder pauldrons
  const pad = (sd, sh, g, m) => {
    const t = lim((g - 1.35) * 0.35, -0.45, 0.45),
      C = Math.cos(t),
      D = Math.sin(t);
    for (const [x, y, s1, v, ac] of S0.pad) push(sh[0] - sd * 0.9 + sd * (C * x - D * y), sh[1] - 0.6 + D * x + C * y, s1, ac ? v : v * m, ac);
  };
  if (front) armL();
  pad(-1, shL, 3.14 - j[2], 0.84);

  // head: he keeps his eyes level and on where he is going, however far his body tips
  const shut = p.sleep || T % 4.6 < 0.12,
    look = p.look * sg * 0.7,
    nod = p.sleep ? 1.1 : 0,
    hd = lim(-th * sg * 0.6 + (cmd || chestOn ? lim(a, -0.4, 0.4) * 0.35 : 0) - blast * 0.12, -0.75, 0.75),
    C = Math.cos(hd),
    D = Math.sin(hd);
  for (const [x, y, s1, v, ac] of S0[rear ? 'headB' : 'head']) {
    const near = !rear && Math.abs(x) < 4.5 && y > -12.5 && y < -2,
      eye = shut && !rear && ac && y > -9.6 && y < -8.0,
      X = x + look * (near ? 1 : 0.4) + tn * (near ? 1.1 : 0.3);
    push(1.2 * tn + C * X - D * y, top + 1.8 + nod + D * X + C * y, s1, eye ? 0.45 : v, eye ? 0 : ac);
  }

  // near arm
  if (!rear) armR();
  pad(1, shR, j[0], 1);
  return out;
}
