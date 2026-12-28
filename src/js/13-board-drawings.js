// ---------- diagrams. Every number is read from the project's own result files or source tree ----------
const SV = '#eef1f6',
  ACC = { autosre: SV, hermes: SV, forex: SV, daemon: SV, civicpulse: SV },
  LT = '#e9ecf2',
  MD = '#a3abb8',
  SF = '#dde1e8',
  DK = '#15171c';
const R = (x, y, w, h, c, r = 0, s = 1) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${s ? `stroke="${DK}"` : ''}/>`,
  C = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${DK}"/>`,
  L = (d, c = DK, w = 2, f = 'none') =>
    `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
  W_ = (x, y, w, h, c) => R(x, y, w, h, c) + L(`M${x} ${y}L${x + w} ${y + h}M${x + w} ${y}L${x} ${y + h}`, DK, 1),
  bars = (x, y, w, n, c, on = -1) =>
    Array.from({ length: n }, (_, i) =>
      R(x, y + i * 17, w * [1, 0.62, 0.84, 0.5, 0.9][i % 5], 9, i === on ? c : i % 2 ? MD : SF, 4.5),
    ).join('');
const glass = (x, y, s, c, k) =>
  L(`M${x - s} ${y - s * 1.4}H${x + s}M${x - s} ${y + s * 1.4}H${x + s}`, DK, 5) +
  L(
    `M${x - s * 0.8} ${y - s * 1.4}C${x - s * 0.8} ${y - s * 0.3} ${x - s * 0.1} ${y - s * 0.2} ${x - s * 0.1} ${y}C${x - s * 0.1} ${y + s * 0.2} ${x - s * 0.8} ${y + s * 0.3} ${x - s * 0.8} ${y + s * 1.4}H${x + s * 0.8}C${x + s * 0.8} ${y + s * 0.3} ${x + s * 0.1} ${y + s * 0.2} ${x + s * 0.1} ${y}C${x + s * 0.1} ${y - s * 0.2} ${x + s * 0.8} ${y - s * 0.3} ${x + s * 0.8} ${y - s * 1.4}`,
    DK,
    2,
    '#fff',
  ) +
  L(`M${x - s * 0.62} ${y + s * 1.36}Q${x} ${y + s * (1.36 - 1.5 * k)} ${x + s * 0.62} ${y + s * 1.36}Z`, DK, 1, c);
const tick = (x, y, s, c = DK, w = 6) => L(`M${x - s} ${y}L${x - s * 0.25} ${y + s * 0.7}L${x + s} ${y - s * 0.7}`, c, w),
  cross = (x, y, s, c = DK, w = 6) => L(`M${x - s} ${y - s}L${x + s} ${y + s}M${x + s} ${y - s}L${x - s} ${y + s}`, c, w);
// what is drawn on each window of the beginner scene (230 x 170, title bar on top)
const ART = {
  autosre: (a) => [
    [0, 1, 2]
      .map(
        (i) =>
          R(26, 44 + i * 36, 118, 28, i === 1 ? a : SF, 4) +
          C(42, 58 + i * 36, 4, DK) +
          L(`M58 ${58 + i * 36}H${i === 1 ? 92 : 128}`, DK, 3),
      )
      .join('') +
      L('M186 62L212 112H160Z', DK, 2, a) +
      L('M186 80V94M186 102V102.5', DK, 5),
    R(20, 42, 92, 36, a, 14) +
      R(120, 62, 90, 36, SF, 14) +
      R(32, 92, 86, 36, '#fff', 14) +
      R(126, 114, 84, 36, DK, 14) +
      L('M36 60H92M136 80H192M48 110H100', DK, 3) +
      L('M142 132H192', '#fff', 3),
    W_(18, 52, 82, 82, SF) +
      `<rect x="132" y="52" width="82" height="82" fill="${a}" stroke="${DK}" stroke-width="2" stroke-dasharray="6 5"/>` +
      L('M106 93H124M118 86L125 93L118 100', DK, 3) +
      tick(173, 93, 18),
    L('M36 132A79 79 0 0 1 194 132', SF, 16) +
      L('M36 132A79 79 0 0 1 143 60', a, 16) +
      L('M115 132L140 82', DK, 5) +
      C(115, 132, 8, DK) +
      R(84, 142, 62, 18, DK, 9) +
      tick(115, 151, 6, '#fff', 3),
    L('M14 98H62L78 60L100 138L120 82L132 98H150', a, 6) + C(186, 98, 26, DK) + tick(186, 98, 11, '#fff', 5),
  ],
  hermes: (a) => [
    R(18, 42, 30, 112, DK, 3) + bars(62, 46, 146, 6, a, 2),
    bars(20, 48, 120, 6, a, 3) + C(174, 88, 32, '#fff') + L('M197 112L216 138', DK, 9) + L('M174 72V92M174 102V102.5', a, 8),
    `<rect x="24" y="44" width="182" height="108" fill="none" stroke="${DK}" stroke-width="2" stroke-dasharray="7 6"/>` +
      W_(42, 60, 58, 58, SF) +
      R(128, 60, 58, 58, a) +
      L('M104 80Q114 66 124 80M126 98Q116 112 106 98', DK, 3),
    R(20, 42, 86, 112, SF, 4) +
      R(124, 42, 86, 112, a, 4) +
      [0, 1, 2].map((i) => tick(63, 64 + i * 34, 9) + tick(167, 64 + i * 34, 9)).join(''),
    R(30, 68, 150, 50, a, 25) +
      L('M58 93H142', DK, 6) +
      L('M152 88L152 146L166 133L177 156L188 150L177 128L196 128Z', DK, 2, '#fff'),
  ],
  forex: (a) => [
    C(74, 96, 42, SF) +
      C(146, 96, 42, a) +
      L('M88 78Q58 70 58 96Q58 122 88 114M50 91H78M50 101H74', DK, 5) +
      L('M160 80Q130 70 132 86Q134 96 148 96Q164 98 160 110Q154 122 132 112M146 68V124', DK, 5),
    R(26, 42, 178, 112, '#fff', 3) +
      [0, 1, 2, 3, 4]
        .map((i) => [0, 1, 2].map((j) => R(36 + i * 33, 60 + j * 30, 26, 22, i === 3 && j === 1 ? a : SF, 2)).join(''))
        .join('') +
      R(26, 42, 178, 12, DK, 3),
    L('M20 98L112 98L212 62V134Z', a, 1, a) + L('M20 98L38 88L56 104L74 92L94 102L112 98', DK, 4) + L('M112 98H212', DK, 2),
    L('M14 98L100 98L214 38V158Z', a, 1, a) +
      L('M14 98L30 92L50 103L72 95L100 98', DK, 4) +
      L('M130 40V156', DK, 3) +
      R(112, 36, 36, 18, DK, 4),
    Array.from(
      { length: 10 },
      (_, i) =>
        C(44 + (i % 5) * 36, 72 + ((i / 5) | 0) * 46, 14, i === 7 ? '#fff' : a) + (i === 7 ? cross(44 + 72, 118, 6, DK, 3) : ''),
    ).join(''),
  ],
  daemon: (a) => [
    R(22, 42, 84, 112, DK, 4) +
      glass(64, 98, 21, a, 0.8) +
      R(120, 50, 90, 20, SF, 4) +
      R(120, 80, 90, 20, SF, 4) +
      R(120, 114, 90, 26, a, 6),
    C(74, 98, 46, SF) +
      L('M74 98L74 52A46 46 0 0 1 114 75Z', DK, 1, a) +
      L('M74 98L114 121A46 46 0 0 1 74 144Z', DK, 1, DK) +
      L('M74 98L34 121A46 46 0 0 1 34 75Z', DK, 1, a) +
      [0, 1, 2].map((i) => [0, 1, 2].map((j) => R(140 + i * 24, 62 + j * 24, 20, 20, i === j ? a : '#fff', 2)).join('')).join(''),
    glass(115, 98, 36, a, 0.7) + L('M34 98H58M46 86V110', a, 8) + L('M172 98H198', DK, 8),
    R(16, 46, 198, 30, a, 4) +
      L('M30 61H130', DK, 5) +
      L('M115 90Q94 90 94 116L84 138H146L136 116Q136 90 115 90Z', DK, 2, SF) +
      C(115, 146, 7, DK),
    glass(74, 98, 34, a, 0.32) + L('M150 150V48', DK, 5) + L('M152 50H212L198 68L212 86H152Z', DK, 2, a),
  ],
  civicpulse: (a) => [
    R(36, 62, 158, 88, DK, 10) + R(88, 48, 54, 18, DK, 5) + C(115, 106, 34, SF) + C(115, 106, 20, a) + C(176, 78, 6, a),
    W_(24, 48, 110, 98, SF) + L('M150 98V84A18 18 0 0 1 186 84V98', DK, 6) + R(140, 98, 56, 44, a, 5) + C(168, 116, 6, DK),
    L('M18 150Q60 90 110 130T212 74', MD, 10) +
      L('M18 150Q60 90 110 130T212 74', '#fff', 2) +
      L('M158 40C128 40 126 76 158 112C190 76 188 40 158 40Z', DK, 2, a) +
      C(158, 66, 10, '#fff'),
    W_(18, 50, 88, 88, SF) + W_(124, 50, 88, 88, a) + R(124, 142, 88, 14, DK, 3),
    C(62, 76, 18, SF) +
      L('M30 146Q30 104 62 104Q94 104 94 146Z', DK, 2, SF) +
      C(168, 76, 18, a) +
      L('M136 146Q136 104 168 104Q200 104 200 146Z', DK, 2, a) +
      tick(115, 64, 14, a, 8),
  ],
};
// drawing kit for the Intermediate and Pro slices (230 x 170, title bar on top)
const X_ = (x, y, t, z = 12, c = DK, a = 'start', w = 500) =>
  `<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="${a}" font-weight="${w}" font-family="Text,sans-serif">${esc(t)}</text>`;
const B_ = (x, y, w, h, t, c = '#fff', tc = DK, z = 12) =>
  R(x, y, w, h, c, 5) +
  t
    .split('|')
    .map((l, i, q) => X_(x + w / 2, y + h / 2 + z * 0.36 + (i - (q.length - 1) / 2) * (z + 2), l, z, tc, 'middle'))
    .join('');
const A_ = (x, y, X, Y) => {
  const q = Math.atan2(Y - y, X - x),
    p = (r) => `${X + Math.cos(q + r) * 8} ${Y + Math.sin(q + r) * 8}`;
  return L(`M${x} ${y}L${X} ${Y}M${p(2.6)}L${X} ${Y}L${p(-2.6)}`, DK, 2);
};
const row = (y, k, v, on) =>
  R(14, y, 202, 24, on ? DK : '#fff', 4) +
  X_(24, y + 16.5, k, 12.5, on ? '#fff' : DK) +
  X_(207, y + 16.5, v, 12.5, on ? '#fff' : '#4a505b', 'end');
const lock = (x, y, s) =>
  L(`M${x - s * 0.55} ${y}V${y - s * 0.7}A${s * 0.55} ${s * 0.55} 0 0 1 ${x + s * 0.55} ${y - s * 0.7}V${y}`, DK, s * 0.24) +
  R(x - s, y, s * 2, s * 1.5, DK, 3) +
  C(x, y + s * 0.65, s * 0.2, '#fff');
const ART1 = {
  autosre: (a) => {
    const o = ART.autosre(a);
    return [
      o[1],
      o[2],
      L('M115 38L176 56V96C176 126 146 146 115 156C84 146 54 126 54 96V56Z', DK, 3, SF) +
        R(70, 82, 90, 26, DK, 4) +
        X_(115, 100, 'delete *', 13, '#fff', 'middle') +
        cross(115, 95, 34, a, 7),
      R(52, 62, 126, 84, SF, 6) +
        R(44, 54, 126, 84, '#fff', 6) +
        R(36, 46, 126, 84, a, 6) +
        L('M99 60L107 78L127 80L112 93L117 113L99 102L81 113L86 93L71 80L91 78Z', DK, 1.5, '#fff') +
        tick(186, 132, 12, DK, 6),
      L('M24 150H208M24 150V42', DK, 2) +
        [28, 46, 72, 54, 34].map((h, i) => R(38 + i * 33, 148 - h, 24, h, i === 2 ? DK : i % 2 ? a : SF, 2)).join('') +
        L('M50 60H182M50 53V67M182 53V67', DK, 2.5) +
        C(116, 60, 6, DK),
      R(18, 40, 130, 34, a, 14) +
        L('M34 57H128', DK, 4) +
        R(48, 84, 164, 68, '#fff', 14) +
        L('M64 102H192M64 116H170', DK, 4) +
        B_(64, 126, 30, 18, '1', DK, '#fff', 11) +
        B_(100, 126, 30, 18, '2', DK, '#fff', 11),
    ];
  },
  hermes: (a) => {
    const o = ART.hermes(a);
    return [
      [0, 1, 2, 3]
        .map(
          (i) =>
            R(18, 38 + i * 30, 194, 24, '#fff', 5) +
            L(`M34 ${50 + i * 30}H${[124, 98, 136, 110][i]}`, DK, 4) +
            (i === 1 ? cross(194, 50 + i * 30, 6, DK, 4) : tick(194, 50 + i * 30, 8, a, 5)),
        )
        .join(''),
      o[3],
      R(18, 38, 122, 30, a, 14) +
        L('M34 53H122', DK, 4) +
        R(18, 78, 194, 76, DK, 6) +
        [0, 1, 2, 3]
          .map((i) => L(`M34 ${94 + i * 15}H${[150, 110, 180, 130][i]}`, i === 2 ? '#fff' : '#6d7685', i === 2 ? 6 : 4))
          .join(''),
      R(72, 32, 86, 130, DK, 12) +
        R(79, 44, 72, 106, SF, 4) +
        R(85, 52, 48, 20, '#fff', 8) +
        R(97, 78, 48, 20, a, 8) +
        R(85, 104, 48, 20, '#fff', 8) +
        R(85, 130, 60, 13, DK, 6),
      W_(28, 60, 76, 76, SF) +
        A_(112, 98, 138, 98) +
        L('M178 54L214 66V94C214 118 196 130 178 138C160 130 142 118 142 94V66Z', DK, 2.5, a) +
        X_(178, 107, '?', 30, '#fff', 'middle'),
      L('M115 44V146M78 148H152M42 66H188', DK, 5) +
        C(115, 48, 7, DK) +
        L('M42 66L20 114H64ZM188 66L166 100H210Z', DK, 2) +
        L('M18 114H66Q62 134 42 134Q22 134 18 114Z', DK, 2, a) +
        L('M164 100H212Q208 120 188 120Q168 120 164 100Z', DK, 2, '#fff'),
    ];
  },
  forex: (a) => {
    const o = ART.forex(a);
    return [
      [62, 96, 44, 120, 78, 54]
        .map(
          (w, i) =>
            X_(16, 49 + i * 20.5, ['EUR', 'GBP', 'JPY', 'AUD', 'CHF', 'EUR/GBP'][i], 11) +
            R(142 - w / 2, 40 + i * 20.5, w, 11, i === 3 ? DK : a, 5),
        )
        .join('') + L('M142 34V160', DK, 1.5),
      R(16, 36, 198, 120, '#fff', 4) +
        R(122, 38, 34, 116, SF, 0, 0) +
        L('M22 108L40 96L54 104L72 86L92 98L112 80L122 84', DK, 3) +
        L('M122 84L206 48V126Z', a, 1, a) +
        L('M122 84H206', DK, 2),
      R(18, 66, 194, 56, SF, 0) +
        L('M20 94L38 78L52 108L70 84L88 112L106 80L124 104L142 76L160 110L178 88L196 100L210 92', DK, 3) +
        `<path d="M18 144H212" stroke="${DK}" stroke-width="4" stroke-dasharray="9 6"/>` +
        X_(212, 138, 'stop', 13, DK, 'end'),
      L('M24 150H208', DK, 2) +
        [18, 26, 40, 78, 96, 70, 44, 30, 20].map((h, i) => R(28 + i * 20, 149 - h, 15, h, h > 66 ? DK : a, 2)).join(''),
      R(46, 36, 102, 122, '#fff', 5) + bars(58, 52, 72, 5, a) + lock(158, 112, 22),
      o[4],
    ];
  },
  daemon: (a) => {
    const o = ART.daemon(a);
    return [
      `<g transform="rotate(-32 92 82)">${R(56, 58, 72, 40, DK, 6)}${R(84, 98, 15, 62, a, 4)}</g>` +
        R(118, 136, 92, 18, DK, 4) +
        [0, 1, 2].map((i) => R(150, 48 + i * 24, 60, 17, i === 0 ? DK : '#fff', 8)).join(''),
      C(110, 100, 56, SF) +
        [0, 1, 2, 3, 4, 5]
          .map((i) => {
            const p = i * 1.0472 - 1.57,
              q = p + 1.0472,
              f = (t) => `${110 + Math.cos(t) * 56} ${100 + Math.sin(t) * 56}`;
            return L(`M110 100L${f(p)}A56 56 0 0 1 ${f(q)}Z`, DK, 1.5, [a, '#fff', DK][i % 3]);
          })
          .join('') +
        C(110, 100, 9, '#fff') +
        L('M110 50L100 32H120Z', DK, 1.5, DK) +
        X_(192, 82, '+10', 17, DK, 'middle') +
        X_(192, 130, '−5', 17, DK, 'middle'),
      [0, 1, 2, 3, 4]
        .map((i) =>
          [0, 1, 2, 3, 4]
            .map(
              (j) =>
                R(55 + i * 24.5, 34 + j * 24.5, 22, 22, j === 2 ? DK : (i * 3 + j) % 4 === 0 ? a : '#fff', 3) +
                (j === 2 ? tick(66 + i * 24.5, 45 + j * 24.5, 5, '#fff', 3) : ''),
            )
            .join(''),
        )
        .join(''),
      R(18, 36, 160, 28, DK, 6) +
        L('M32 50H140', '#fff', 4) +
        [0, 1, 2, 3]
          .map(
            (i) =>
              R(18 + (i % 2) * 84, 74 + (i >> 1) * 40, 76, 32, i === 2 ? a : '#fff', 6) +
              L(`M${34 + (i % 2) * 84} ${90 + (i >> 1) * 40}H${74 + (i % 2) * 84}`, DK, 4),
          )
          .join('') +
        C(200, 96, 18, '#fff') +
        L('M200 84V96L208 102', DK, 3),
      [0, 1, 2].map((i) => L(`M34 ${54 + i * 36}H140`, DK, 4) + C([110, 62, 92][i], 54 + i * 36, 10, i === 1 ? DK : a)).join('') +
        B_(158, 42, 54, 26, 'Start', DK, '#fff') +
        B_(158, 78, 54, 26, 'Pause') +
        B_(158, 114, 54, 26, 'Clock'),
      o[3],
    ];
  },
  civicpulse: (a) => {
    const o = ART.civicpulse(a),
      pin = (x, y, s, c) =>
        L(
          `M${x} ${y - s * 2}C${x - s * 1.3} ${y - s * 2} ${x - s * 1.1} ${y - s * 0.7} ${x} ${y}C${x + s * 1.1} ${y - s * 0.7} ${x + s * 1.3} ${y - s * 2} ${x} ${y - s * 2}Z`,
          DK,
          1.5,
          c,
        ) + C(x, y - s * 1.3, s * 0.35, '#fff');
    return [
      o[0],
      `<circle cx="115" cy="104" r="50" fill="${SF}" stroke="${DK}" stroke-width="2" stroke-dasharray="6 5"/>` +
        pin(84, 104, 15, '#fff') +
        pin(148, 98, 15, '#fff') +
        pin(114, 142, 26, a) +
        X_(200, 54, '15 m', 14, DK, 'middle'),
      [150, 118, 84, 52].map((w, i) => X_(18, 52 + i * 30, i + 1 + '', 15) + R(38, 38 + i * 30, w, 20, i ? a : DK, 4)).join(''),
      o[3] + tick(115, 90, 13, DK, 7),
      [0, 1, 2]
        .map(
          (i) =>
            R(16 + i * 68, 36, 62, 118, '#fff', 5) +
            R(16 + i * 68, 36, 62, 16, [DK, a, SF][i], 5) +
            [0, 1, 2]
              .slice(i === 2 ? 1 : 0)
              .map((j) => R(22 + i * 68, 58 + (j - (i === 2 ? 1 : 0)) * 30, 50, 24, j === 0 && i === 0 ? a : SF, 3))
              .join(''),
        )
        .join(''),
      [92, 66, 112, 40]
        .map(
          (w, i) =>
            C(32, 50 + i * 32, 11, i === 2 ? DK : a) +
            R(54, 42 + i * 32, 150, 15, SF, 7) +
            R(54, 42 + i * 32, w, 15, i === 2 ? DK : a, 7),
        )
        .join(''),
    ];
  },
};
const ART2 = {
  autosre: (a) => [
    ['Prometheus', 'Loki', 'Docker', 'Postgres', 'Redis', 'RabbitMQ']
      .map((t, i) => B_(14 + (i % 2) * 104, 36 + ((i / 2) | 0) * 42, 98, 34, t, i === 2 ? DK : '#fff', i === 2 ? '#fff' : DK, 13))
      .join(''),
    L('M62 58L168 134M168 58L62 134', DK, 2) +
      B_(14, 38, 92, 32, 'Optimist') +
      B_(124, 38, 92, 32, 'Critic') +
      B_(14, 122, 92, 32, 'Fact-Checker') +
      B_(124, 122, 92, 32, 'Orchestrator', DK, '#fff') +
      B_(72, 80, 86, 32, 'JetStream', a, '#fff'),
    ['Attest', 'Before', 'Fault', 'Fix', 'After', 'Verify', 'Roll back', 'Clean']
      .map((t, i) =>
        B_(12 + (i % 2) * 105, 33 + (i >> 1) * 32, 101, 27, `${i + 1}  ${t}`, i === 4 ? DK : '#fff', i === 4 ? '#fff' : DK),
      )
      .join(''),
    row(36, 'confidence', '≥ 85') +
      row(66, 'shadow run', 'verified') +
      row(96, 'veto', 'none') +
      row(130, 'all three?', 'act', 1),
    ['restart_service', 'set_resources', 'postgres_setting', 'network.reconnect', 'chaos.rollback', 'recover_chaos']
      .map((t, i) => R(14, 33 + i * 21.5, 202, 18, i ? '#fff' : DK, 3) + X_(24, 46 + i * 21.5, t, 12, i ? DK : '#fff'))
      .join(''),
    B_(66, 36, 98, 32, 'Skill', DK, '#fff', 14) +
      B_(40, 78, 150, 32, 'Knowledge', a, '#fff', 14) +
      B_(14, 120, 202, 34, 'Ledger', '#fff', DK, 14),
  ],
  hermes: (a) => [
    B_(14, 38, 86, 28, 'lockfile', DK, '#fff') +
      L('M57 66V142H76M57 88H76M57 115H76', DK, 2) +
      B_(78, 76, 86, 25, 'app.py') +
      B_(78, 104, 86, 25, 'utils.py') +
      B_(78, 132, 86, 25, 'lib.load()', a, '#fff') +
      A_(166, 88, 196, 88) +
      A_(166, 144, 196, 144),
    row(38, 'package', 'version') + row(68, 'lodash', 'known hole', 1) + row(98, 'OSV', 'match') + row(128, 'advisory', 'found'),
    B_(14, 42, 80, 30, 'your code') +
      A_(94, 57, 130, 57) +
      B_(132, 42, 84, 30, 'package', a, '#fff') +
      A_(174, 72, 174, 112) +
      B_(118, 114, 98, 36, 'unsafe|function', DK, '#fff') +
      X_(56, 132, 'reached?', 15, DK, 'middle'),
    B_(14, 46, 58, 34, 'Plan') +
      A_(72, 63, 86, 63) +
      B_(88, 46, 54, 34, 'Try', a, '#fff') +
      A_(142, 63, 156, 63) +
      B_(158, 46, 58, 34, 'Repair') +
      L('M187 82V116H42V84', DK, 2.5) +
      L('M36 92L42 83L48 92', DK, 2.5) +
      B_(88, 102, 54, 30, '× 3', DK, '#fff', 15) +
      X_(115, 155, 'private copy', 12.5, DK, 'middle'),
    ['hidden old version?', 'tests skipped?', 'package unused?', 'still unsafe?']
      .map(
        (t, i) =>
          R(14, 36 + i * 31, 202, 25, '#fff', 4) + X_(24, 53 + i * 31, t, 13) + C(199, 48.5 + i * 31, 8, i === 1 ? DK : a),
      )
      .join(''),
    B_(14, 40, 202, 32, 'Safe to merge', '#fff', DK, 14) +
      B_(14, 80, 202, 32, 'Breaks tests', a, '#fff', 14) +
      B_(14, 120, 202, 32, 'Review needed', DK, '#fff', 14),
  ],
  forex: (a) => [
    R(14, 36, 202, 84, '#fff', 4) +
      [
        [60, 92],
        [52, 80],
        [66, 98],
        [56, 74],
        [48, 84],
        [62, 102],
        [54, 88],
        [70, 96],
      ]
        .map(([t, b], i) => L(`M${32 + i * 24} ${t - 8}V${b + 8}`, DK, 2) + R(26 + i * 24, t, 12, b - t, i % 2 ? DK : a, 1))
        .join('') +
      B_(14, 128, 98, 26, 'bid / ask') +
      B_(118, 128, 98, 26, '1 minute', DK, '#fff'),
    B_(14, 38, 92, 30, 'Boosting') +
      B_(14, 80, 92, 30, 'HAR-X') +
      B_(14, 122, 92, 30, 'EWMA') +
      L('M106 53L142 95M106 95H142M106 137L142 95', DK, 2.5) +
      B_(142, 74, 74, 42, 'blend', DK, '#fff', 15),
    L('M18 150H212', DK, 2) +
      R(92, 38, 66, 112, SF, 0, 0) +
      L('M18 146H92L96 48C104 104 128 132 210 144', DK, 3) +
      L('M92 146L96 48C102 92 118 122 158 138V150H92Z', a, 1, a) +
      L('M92 36V150', DK, 2.5) +
      X_(190, 62, 'tier ×', 13, DK, 'middle') +
      X_(190, 78, 'decay', 13, DK, 'middle'),
    L('M18 74H212', DK, 3) +
      X_(210, 66, '90%', 14, DK, 'end') +
      L('M20 112L38 58L56 92L74 62L92 84L110 68L128 79L146 71L164 76L182 73L208 74', a, 4) +
      B_(14, 126, 62, 28, 'Asia') +
      B_(84, 126, 62, 28, 'London') +
      B_(154, 126, 62, 28, 'New York', DK, '#fff'),
    L('M16 92L82 92L214 44V140Z', a, 1, a) +
      L('M16 92L32 82L48 98L66 86L82 92H214', DK, 3) +
      B_(14, 36, 92, 24, '90% range', DK, '#fff') +
      B_(14, 130, 60, 24, 'stop') +
      B_(80, 130, 60, 24, 'size'),
    B_(14, 42, 86, 42, 'FastAPI', a, '#fff', 14) +
      A_(102, 63, 130, 63) +
      B_(132, 42, 84, 42, 'JSON', '#fff', DK, 14) +
      A_(174, 86, 174, 108) +
      B_(80, 110, 136, 42, 'Next.js site', DK, '#fff', 14),
  ],
  daemon: (a) => [
    ['Auction', 'Spin', 'Bingo', 'Quiz', 'Clock', 'Staff']
      .map((t, i) => B_(14 + (i % 2) * 104, 36 + ((i / 2) | 0) * 42, 98, 34, t, i === 4 ? DK : '#fff', i === 4 ? '#fff' : DK, 14))
      .join(''),
    [0, 1, 2, 3, 4]
      .map(
        (i) =>
          R(14, 36 + i * 24, 144, 20, i === 2 ? DK : '#fff', 3) +
          L(`M24 ${46 + i * 24}H62M76 ${46 + i * 24}H104M118 ${46 + i * 24}H146`, i === 2 ? '#fff' : a, 4),
      )
      .join('') +
      lock(188, 86, 19) +
      X_(188, 142, 'RLS', 14, DK, 'middle'),
    B_(14, 42, 86, 40, 'Postgres', DK, '#fff', 14) +
      R(142, 36, 60, 112, DK, 9) +
      R(148, 46, 48, 88, SF, 3) +
      A_(102, 54, 138, 54) +
      A_(138, 72, 104, 72) +
      X_(70, 112, '150 bytes', 15, DK, 'middle') +
      X_(70, 132, 'every 6 s', 13, DK, 'middle') +
      glass(172, 90, 17, a, 0.6),
    glass(62, 96, 38, a, 0.6) +
      B_(116, 38, 100, 34, 'countdown', DK, '#fff', 13) +
      B_(116, 80, 100, 34, 'points', '#fff', DK, 13) +
      B_(116, 122, 100, 32, 'rounds', '#fff', DK, 13),
    ['lot sold', 'spin: +10 min', 'help cleared', 'round closed']
      .map(
        (t, i) =>
          R(30, 36 + i * 31, 186, 25, i === 3 ? DK : '#fff', 4) +
          X_(42, 53 + i * 31, t, 13, i === 3 ? '#fff' : DK) +
          C(18, 48 + i * 31, 5, DK),
      )
      .join('') + L('M18 48V141', DK, 2),
  ],
  civicpulse: (a) => [
    R(20, 34, 74, 126, DK, 10) +
      R(27, 46, 60, 98, SF, 3) +
      C(57, 90, 20, a) +
      C(57, 90, 9, '#fff') +
      B_(108, 40, 108, 30, 'P-256 key', DK, '#fff', 13) +
      B_(108, 80, 108, 30, 'GPS ≤ 15 m', '#fff', DK, 13) +
      B_(108, 120, 108, 30, 'signed photo', '#fff', DK, 13),
    row(36, 'signature', 'valid') +
      row(66, 'nonce', 'under 5 min') +
      row(96, 'location', 'in region') +
      row(130, 'accept', 'yes', 1),
    L('M10 128L220 70', SF, 16) +
      L('M10 128L220 70', DK, 1.5) +
      `<circle cx="112" cy="98" r="44" fill="none" stroke="${DK}" stroke-width="2.5" stroke-dasharray="6 5"/>` +
      C(112, 100, 9, DK) +
      C(90, 82, 6, a) +
      C(134, 110, 6, a) +
      C(104, 122, 6, a) +
      X_(186, 144, '15 m', 16, DK, 'middle'),
    B_(14, 38, 94, 30, 'Triage') +
      B_(14, 78, 94, 30, 'Fix check') +
      B_(14, 118, 94, 30, 'Explain') +
      L('M108 53H128V133H108M108 93H128', DK, 2) +
      A_(128, 93, 146, 93) +
      B_(148, 66, 68, 54, 'advice|only', DK, '#fff', 14),
    B_(14, 38, 92, 28, 'Assigned') +
      A_(106, 52, 122, 52) +
      B_(124, 38, 92, 28, 'In progress') +
      A_(170, 66, 170, 80) +
      B_(124, 82, 92, 28, 'Claimed', a, '#fff') +
      A_(124, 96, 108, 96) +
      B_(14, 82, 92, 28, 'Verified', DK, '#fff') +
      A_(170, 110, 170, 124) +
      B_(124, 126, 92, 28, 'Disputed'),
    [0, 1, 2, 3]
      .map(
        (i) =>
          R(14, 36 + i * 31, 140, 25, i === 3 ? DK : '#fff', 4) +
          L(`M26 ${48.5 + i * 31}H${[110, 92, 122, 84][i]}`, i === 3 ? '#fff' : a, 4) +
          (i < 3 ? L(`M84 ${61 + i * 31}V${67 + i * 31}`, DK, 4) : ''),
      )
      .join('') + lock(188, 92, 20),
  ],
};
// project logos: one set of shapes, used by the board, the swarm and the answers. f fill, s stroke width, t tone, x cut out
const LOGO = {
  autosre: [
    { d: 'M50 150C14 150 10 104 44 96C42 52 96 38 116 70C144 52 182 74 174 106C204 114 198 150 166 150Z', f: 1, t: 1 },
    { d: 'M94 108V94A14 14 0 0 1 122 94V108', s: 9, x: 1 },
    { d: 'M88 104H128Q133 104 133 109V135Q133 140 128 140H88Q83 140 83 135V109Q83 104 88 104Z', f: 1, x: 1 },
    { d: 'M108 113A5 5 0 0 1 111 122V131H105V122A5 5 0 0 1 108 113Z', f: 1, t: 1 },
  ],
  hermes: [
    { d: 'M30 28H76V172H30Z', f: 1, t: 1 },
    { d: 'M84 76H116V124H84Z', f: 1, t: 0.55 },
    { d: 'M124 28H170V172H124Z', f: 1, t: 0.82 },
  ],
  forex: [
    { d: 'M100 22A78 78 0 0 1 100 178A78 78 0 0 1 100 22Z', s: 11, t: 0.78 },
    { d: 'M130 76C122 58 72 58 74 82C76 106 128 94 128 120C126 146 78 142 68 124', s: 14, t: 1 },
    { d: 'M100 46V154', s: 9, t: 1 },
  ],
  daemon: [
    { d: 'M44 22H156V40H44ZM44 160H156V178H44Z', f: 1, t: 1 },
    { d: 'M58 42C58 84 92 88 92 100C92 112 58 116 58 158M142 42C142 84 108 88 108 100C108 112 142 116 142 158', s: 8, t: 0.8 },
    { d: 'M72 64H128Q118 84 100 92Q82 84 72 64Z', f: 1, t: 0.55 },
    { d: 'M68 157Q100 104 132 157Z', f: 1, t: 1 },
  ],
  civicpulse: [
    { d: 'M20 66L72 48V156L20 174Z', f: 1, t: 0.55 },
    { d: 'M72 48L128 66V174L72 156Z', f: 1, t: 0.86 },
    { d: 'M128 66L180 48V156L128 174Z', f: 1, t: 0.55 },
    { d: 'M108 16C78 16 70 50 84 72L108 112L132 72C146 50 138 16 108 16Z', s: 15, x: 1 },
    { d: 'M108 16C78 16 70 50 84 72L108 112L132 72C146 50 138 16 108 16Z', f: 1, t: 1 },
    { d: 'M108 38A12 12 0 0 1 108 62A12 12 0 0 1 108 38Z', f: 1, x: 1 },
  ],
};
const steel = (t) => {
    const n = Math.round(92 - t * 78);
    return `rgb(${n - 3},${n},${n + 6})`;
  },
  grey = (t) => {
    const n = Math.round(120 + t * 128);
    return `rgb(${n - 6},${n - 2},${n + 4})`;
  },
  logoSVG = (id, cut, m) =>
    LOGO[id]
      .map((p) => {
        const c = p.x ? cut : m === 1 ? '#fff' : m === 2 ? steel(p.t) : p.t === 1 ? 'url(#sheen)' : grey(p.t);
        return `<path d="${p.d}" ${p.f ? `fill="${c}"` : `fill="none" stroke="${c}" stroke-width="${p.s}" stroke-linecap="round" stroke-linejoin="round"`}/>`;
      })
      .join('');
const logoPaint = (id) => (c, W, H) => {
  const s = Math.min(W, H) / 200;
  c.translate(W / 2 - 100 * s, H / 2 - 100 * s);
  c.scale(s, s);
  c.lineCap = c.lineJoin = 'round';
  for (const p of LOGO[id]) {
    c.globalCompositeOperation = p.x ? 'destination-out' : 'source-over';
    c.globalAlpha = p.x ? 1 : Math.max(0.42, p.t);
    const q = new Path2D(p.d);
    if (p.f) c.fill(q);
    else {
      c.lineWidth = p.s;
      c.stroke(q);
    }
  }
  c.globalCompositeOperation = 'source-over';
  c.globalAlpha = 1;
};
const isoScene = (id, lv) => {
  const S = layers(id, lv);
  return `<div class="iso q" data-b="img" data-end="iso"><svg role="img" aria-label="The ${INFO[id].name} board, sliced into ${S.length} layers"></svg><div class="pull"><label for="pull">Pull it apart</label><input id="pull" type="range" min="0" max="100" value="0"><button type="button" id="reslice">Slice it again</button></div></div><ol class="steps" style="--n:${S.length}">${S.map(([t, d], i) => `<li class="q" data-b="img"><button type="button" data-i="${i}"><b>${t}</b><span>${d}</span></button></li>`).join('')}</ol>`;
};
let iso = null;
const quint = (x) => {
    x = Math.max(0, Math.min(1, x));
    return x < 0.5 ? 16 * x ** 5 : 1 - Math.pow(-2 * x + 2, 5) / 2;
  },
  cub = (x) => {
    x = Math.max(0, Math.min(1, x));
    return x < 0.5 ? 4 * x ** 3 : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };
const CUT = 1.15,
  SPAN = 1.8;
function mountIso(id, lv) {
  const el = $('pv').querySelector('.iso');
  if (!el) {
    iso = null;
    return;
  }
  const s = el.querySelector('svg'),
    art = [ART, ART1, ART2][lv][id]('#767f8e'),
    st = layers(id, lv),
    n = st.length + 1,
    EACH = 1.55 / (n - 1),
    OPEN = CUT + 1.55 + 0.4,
    PW = 230,
    PH = 170,
    ax = 0.87,
    ay = 0.44,
    DY = -0.15;
  const it = (iso = {
    el,
    s,
    n,
    EACH,
    OPEN,
    shx: 0,
    mx: 0,
    gt: Array(n).fill(9),
    gap: 0,
    want: 0,
    on: -1,
    tl: -1,
    auto: 0,
    user: 0,
    lift: Array(n).fill(0),
    lv: Array(n).fill(0),
    push: Array(n).fill(0),
    pv: Array(n).fill(0),
  });
  const draw = () => {
    const cw = Math.max(300, el.clientWidth),
      mob = cw < 620,
      k = mob ? 0.7 : n > 6 ? 0.93 : 1,
      W = Math.min(cw, 1176),
      t = (mob ? 13 : 20) / n;
    Object.assign(it, { k, mob, W, t, bw: PW * ax * k, DY });
    const roomAll = W - it.bw - t * n - (mob ? 20 : 70);
    it.room = roomAll / (n - 1);
    it.top = (mob ? 118 : 132) - DY * (roomAll + t * n);
    it.H = it.top + (PH + PW * ay) * k + 44;
    s.setAttribute('viewBox', `0 0 ${W} ${it.H}`);
    s.style.height = it.H * (cw / W) + 'px';
    let fl = '';
    for (let i = -14; i < 34; i++) fl += `M${i * 70} 0L${i * 70 + it.H * 2} ${it.H}M${i * 70} ${it.H}L${i * 70 + it.H * 2} 0`;
    const x1 = PW * ax * k,
      y1 = PW * ay * k,
      ph = PH * k,
      tx = t,
      ty = t * DY;
    const slab = (i) =>
      `<g class="win${i ? '' : ' cover'}" data-i="${i - 1}"><path class="ink" d="M10 ${ph + 12}L${x1 + 8} ${ph + y1 + 12}L${x1 + 40} ${ph + y1}L34 ${ph - 4}Z" fill="#000" opacity=".45"/><path d="M0 0L${tx} ${ty}L${x1 + tx} ${y1 + ty}L${x1} ${y1}Z" fill="url(#edgeT)"/><path d="M${x1} ${y1}L${x1 + tx} ${y1 + ty}V${y1 + ty + ph}L${x1} ${y1 + ph}Z" fill="url(#edgeS)"/><g transform="matrix(${ax * k} ${ay * k} 0 ${k} 0 0)">${i ? `<rect class="face" width="${PW}" height="${PH}" fill="url(#face)"/><rect width="${PW}" height="24" fill="#1b1e24"/><circle cx="13" cy="12" r="3.2" fill="#8d95a4"/><circle cx="25" cy="12" r="3.2" fill="#c3cad6"/><circle cx="37" cy="12" r="3.2" fill="#fff"/><text x="52" y="16.5" font-size="13" font-weight="500" fill="#fff" font-family="Text,sans-serif">${esc(st[i - 1][0])}</text>${art[i - 1]}` : `<rect class="face" width="${PW}" height="${PH}" fill="url(#board)"/><rect width="${PW}" height="${PH}" fill="url(#brush)"/><rect x="5.5" y="5.5" width="${PW - 11}" height="${PH - 11}" fill="none" stroke="#fff" stroke-opacity=".7"/><rect x="6.5" y="6.5" width="${PW - 13}" height="${PH - 13}" fill="none" stroke="#000" stroke-opacity=".28"/><g transform="translate(47 17) scale(.68)"><g transform="translate(1.6 2.2)" opacity=".85">${logoSVG(id, 'none', 1)}</g>${logoSVG(id, '#d3d9e2', 2)}</g>`}<g clip-path="url(#fc)"><path class="gl" d="M0 -10H46L10 190H-36Z" fill="url(#glint)"/></g></g><path d="M0 ${ph}V0L${x1} ${y1}V${y1 + ph}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".8"/></g>`;
    s.innerHTML =
      `<defs><linearGradient id="board" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="210" y2="250" spreadMethod="reflect"><stop offset="0" stop-color="#fbfcfe"/><stop offset=".22" stop-color="#c3cad6"/><stop offset=".43" stop-color="#8d96a6"/><stop offset=".5" stop-color="#e9edf4"/><stop offset=".62" stop-color="#b3bbc8"/><stop offset=".86" stop-color="#7c8595"/><stop offset="1" stop-color="#cfd6e0"/></linearGradient><linearGradient id="brush" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="2.4" spreadMethod="repeat"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".05"/></linearGradient><linearGradient id="glint" gradientUnits="userSpaceOnUse" x1="-28" y1="0" x2="38" y2="7"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset=".62" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="fc"><rect width="${PW}" height="${PH}"/></clipPath><linearGradient id="face" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3f5f8"/><stop offset=".55" stop-color="#ccd2dc"/><stop offset="1" stop-color="#aab2bf"/></linearGradient><linearGradient id="edgeT" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${x1}" y2="${y1}"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#aeb6c3"/><stop offset=".6" stop-color="#f4f6fa"/><stop offset="1" stop-color="#9aa3b1"/></linearGradient><linearGradient id="edgeS" gradientUnits="userSpaceOnUse" x1="0" y1="${y1}" x2="0" y2="${y1 + ph}"><stop offset="0" stop-color="#c9d0db"/><stop offset=".3" stop-color="#6d7685"/><stop offset=".55" stop-color="#a5adbb"/><stop offset="1" stop-color="#3b414c"/></linearGradient><linearGradient id="sheen" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="200" y2="200"><stop offset="0" stop-color="#fff"/><stop offset=".42" stop-color="#c2c9d5"/><stop offset=".5" stop-color="#8b93a1"/><stop offset=".56" stop-color="#eef1f6"/><stop offset="1" stop-color="#b4bcc9"/></linearGradient></defs><path d="${fl}" stroke="#ffffff0e" fill="none"/>` +
      '<g class="zoom">' +
      Array.from({ length: n }, (_, i) => slab(n - 1 - i)).join('') +
      `<g class="cuts"><path class="skin" d="M0 0L${tx * n} ${ty * n}L${x1 + tx * n} ${y1 + ty * n}L${x1} ${y1}Z" fill="url(#edgeT)"/><path class="skin" d="M${x1} ${y1}L${x1 + tx * n} ${y1 + ty * n}V${y1 + ty * n + ph}L${x1} ${y1 + ph}Z" fill="url(#edgeS)"/><path d="M0 0L${x1} ${y1}V${y1 + ph}" fill="none" stroke="#fff" stroke-opacity=".5"/>${Array.from({ length: n - 1 }, () => `<g><path class="seam" fill="none" stroke="#07080a" stroke-width=".75"/><path class="ray" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><circle r="2.6" fill="#fff"/></g>`).join('')}</g></g>`;
    it.zoom = s.querySelector('.zoom');
    it.bd = s.querySelector('#board');
    it.wins = [...s.querySelectorAll('.win')].sort((p, q) => p.dataset.i - q.dataset.i);
    it.gls = it.wins.map((w2) => w2.querySelector('.gl'));
    it.cuts = [...s.querySelectorAll('.cuts>g')];
    const len = Math.hypot(x1, y1) + ph;
    it.cuts.forEach((g, j) => {
      const X0 = tx * (j + 1),
        Y0 = ty * (j + 1),
        d = `M${X0} ${Y0}L${X0 + x1} ${Y0 + y1}V${Y0 + y1 + ph}`;
      g.children[0].setAttribute('d', d);
      g.children[1].setAttribute('d', d);
      g.children[0].setAttribute('stroke-dasharray', len);
    });
    it.len = len;
    it.g1 = Math.hypot(x1, y1);
    it.e = [x1, y1, ph, tx, ty];
    it.wins.forEach((w2, j) => w2.classList.toggle('on', j === it.on + 1 && it.on >= 0));
  };
  it.draw = draw;
  draw();
  const pick = (i, u) => {
    if (u) {
      it.auto = 0;
      it.user = performance.now();
    }
    if (i === it.on) return;
    it.on = i;
    if (i >= 0) it.gt[i + 1] = 0;
    $('pv')
      .querySelectorAll('.steps button')
      .forEach((b, j) => b.classList.toggle('on', j === i));
    it.wins.forEach((w2, j) => w2.classList.toggle('on', i >= 0 && j === i + 1));
    if (still) for (let q = 0; q < 60; q++) stepIso(0.03, performance.now());
  };
  it.pick = pick;
  const ready = () => (it.tl < 0 ? it.gap > 0.35 : it.tl > it.OPEN + SPAN * 0.8);
  s.onclick = (e) => {
    const w2 = e.target.closest('.win');
    if (w2 && ready() && +w2.dataset.i >= 0) pick(+w2.dataset.i, 1);
  };
  s.onpointermove = (e) => {
    const q = s.getBoundingClientRect();
    it.mx = ((e.clientX - q.left) / q.width - 0.5) * 2;
    const w2 = e.target.closest('.win');
    if (w2 && ready() && e.pointerType === 'mouse' && +w2.dataset.i >= 0) pick(+w2.dataset.i, 1);
  };
  $('pv')
    .querySelectorAll('.steps button')
    .forEach((b) => {
      b.onclick = () => pick(+b.dataset.i, 1);
      b.onpointerenter = (e) => {
        if (e.pointerType === 'mouse' && ready()) pick(+b.dataset.i, 1);
      };
    });
  const rg = el.querySelector('input'),
    play = () => {
      pick(-1);
      it.tl = 0;
      it.gt.fill(9);
      it.gt[0] = -0.1;
      it.g2 = 0;
      it.gap = it.want = 0;
      it.auto = 0;
      it.held = 0;
      it.seam = 0;
    };
  rg.oninput = () => {
    it.tl = -1;
    it.seam = 1;
    it.held = 1;
    it.want = rg.value / 100;
    it.user = performance.now();
    if (it.want < 0.3) pick(-1, 1);
  };
  $('reslice').onclick = play;
  el.end = play;
  stepIso(0.001, 0);
  if (still || !ext) {
    it.gap = it.want = 1;
    it.seam = 1;
    rg.value = 100;
    pick(0);
    for (let q = 0; q < 60; q++) stepIso(0.03, 0);
  }
}
function stepIso(dt, now) {
  const it = iso;
  if (!it || !it.el.isConnected) return;
  const { n, t, W, DY } = it,
    sp = (a, v, i, to, om) => {
      const c = 1 + 2 * om * dt + om * om * dt * dt;
      v[i] = (v[i] + (to - a[i]) * om * om * dt) / c;
      a[i] += v[i] * dt;
      if (!isFinite(a[i])) {
        a[i] = to;
        v[i] = 0;
      }
    };
  let G = [];
  it.shx += ((it.mx || 0) * 70 + Math.sin(now * 0.00035) * 34 - it.shx) * Math.min(1, dt * 3);
  it.bd.setAttribute('gradientTransform', `translate(${it.shx.toFixed(1)} 0)`);
  if (it.tl > it.OPEN + 0.5 && !it.g2) {
    it.g2 = 1;
    it.gt[0] = 0;
  }
  it.gls.forEach((g, i) => {
    if (it.gt[i] < 1.3) {
      it.gt[i] += dt;
      const u = Math.max(0, Math.min(1, it.gt[i] / (i ? 0.95 : 1.05)));
      g.setAttribute('transform', `translate(${(-50 + 340 * cub(u)).toFixed(1)} 0)`);
      g.style.opacity = u > 0 && u < 1 ? 1 : 0;
    } else if (g.style.opacity !== '0') g.style.opacity = 0;
  });
  if (it.tl >= 0) {
    it.tl += dt;
    for (let i = 0; i < n; i++) G.push(quint((it.tl - it.OPEN - (n - 1 - i) * 0.05) / SPAN));
    it.gap = it.want = G[n - 1];
    if (it.tl > it.OPEN + SPAN + 0.35) {
      it.tl = -1;
      it.seam = 1;
      it.gap = it.want = 1;
      it.clk = now;
      if (it.on < 0) {
        it.auto = 1;
        it.pick(0);
      }
    }
  } else {
    it.gap += (it.want - it.gap) * Math.min(1, dt * 7);
    G = Array(n).fill(it.gap);
  }
  {
    const rg = it.el.querySelector('input');
    if (!it.held) rg.value = Math.round(it.gap * 100);
    const pp = rg.value + '%';
    if (it.pp !== pp) {
      it.pp = pp;
      rg.style.setProperty('--p', pp);
    }
  }
  if (it.on >= 0) {
    if (!it.auto && now - it.user > 9000 && it.want > 0.6) it.auto = 1;
    if (it.auto && now - it.clk > 3200) {
      it.clk = now;
      it.pick((it.on + 1) % (n - 1));
    }
  }
  const s1 = it.on + 1,
    sel = it.on >= 0,
    sw = it.mob ? 20 : n > 6 ? 44 : 30,
    gl = G[n - 1],
    tot = it.bw + t * n + it.room * (n - 1) * gl,
    x0 = (W - tot) / 2;
  it.wins.forEach((w2, i) => {
    sp(it.lift, it.lv, i, sel && i === s1 ? 1 : 0, 7);
    sp(it.push, it.pv, i, sel ? (i < s1 ? -1 : i > s1 ? 1 : 0) : 0, 7);
    const d = t * i + it.room * (i * G[i]),
      x = x0 + d + it.push[i] * sw * gl * 0.6,
      y = it.top + DY * d - it.lift[i] * (it.mob ? 52 : 44) - (1 - gl) * 0;
    w2.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
    w2.style.opacity = it.mob && sel && i < s1 ? (1 - 0.8 * Math.min(1, -it.push[i])).toFixed(2) : 1;
  });
  const [x1, y1, ph, tx, ty] = it.e,
    cg = it.cuts[0].parentNode;
  cg.style.opacity = Math.max(0, 1 - Math.max(0, gl - 0.004) * 30).toFixed(2);
  cg.setAttribute('transform', `translate(${x0.toFixed(2)} ${it.top.toFixed(2)})`);
  {
    const Z = 1 + (it.mob ? 0.32 : 0.5) * (1 - cub(Math.min(1, gl * 1.15))),
      cx = W / 2,
      cy = it.top + (ph + y1) * 0.5 + DY * (tot - it.bw) * 0.5;
    it.zoom.setAttribute(
      'transform',
      `translate(${cx} ${(cy - (it.mob ? 26 : 78) * (1 - cub(Math.min(1, gl * 1.15)))).toFixed(2)}) scale(${Z.toFixed(4)}) translate(${-cx} ${-cy})`,
    );
  }
  it.cuts.forEach((g, j) => {
    const p = it.tl >= 0 ? cub((it.tl - CUT - j * it.EACH) / (it.EACH * 2.1)) : it.seam ? 1 : 0,
      L = it.len,
      [a, b, c] = g.children;
    a.setAttribute('stroke-dashoffset', L * (1 - p));
    const on = p > 0 && p < 1,
      tail = 70 * Math.sin(p * 3.1416);
    b.setAttribute('stroke-dasharray', `${tail} ${L * 2}`);
    b.setAttribute('stroke-dashoffset', -(L * p - tail * 0.5));
    b.style.opacity = on ? 1 : 0;
    const q = Math.min(L, L * p + tail * 0.5),
      X0 = tx * (j + 1),
      Y0 = ty * (j + 1),
      e1 = it.g1;
    c.setAttribute('cx', q < e1 ? X0 + (x1 * q) / e1 : X0 + x1);
    c.setAttribute('cy', q < e1 ? Y0 + (y1 * q) / e1 : Y0 + y1 + q - e1);
    c.style.opacity = on ? 1 : 0;
  });
}
