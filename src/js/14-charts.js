// ---------- the Pro charts ----------
const say2 = (t) => `data-say="${esc(t).replace(/"/g, '&quot;')}"`;
const sv = (w, h2, b, l) => `<svg viewBox="0 0 ${w} ${h2}" role="img" aria-label="${l}">${b}</svg>`,
  lbl = (x, y, t, c = '#c9ced8', a = 'start', z = 15, b = '') =>
    `<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" font-size="${z}" ${b}>${esc(t)}</text>`;
const fig = (title, body, note, first) =>
  `<section class="blk fig"><h3 class="q" data-b="type">${title}</h3><div class="plot q" data-b="img">${body}<p class="read" aria-live="polite" data-base="${first}">${first}</p></div><p class="src q" data-b="type">${note}</p></section>`;
function squarify(items, x, y, w0, h0) {
  const out = [];
  items = items.slice().sort((a, b) => b[1] - a[1]);
  const tot = items.reduce((s, i) => s + i[1], 0);
  let sc = (w0 * h0) / tot,
    row = [];
  const worst = (r, side) => {
    const s = r.reduce((p, c) => p + c[1] * sc, 0);
    return Math.max(
      ...r.map((i) => {
        const a = i[1] * sc;
        return Math.max((side * side * a) / (s * s), (s * s) / (side * side * a));
      }),
    );
  };
  const lay = (r) => {
    const s = r.reduce((p, c) => p + c[1] * sc, 0);
    if (w0 >= h0) {
      const cw = s / h0;
      let yy = y;
      r.forEach((i) => {
        const hh = (i[1] * sc) / cw;
        out.push([i, x, yy, cw, hh]);
        yy += hh;
      });
      x += cw;
      w0 -= cw;
    } else {
      const ch = s / w0;
      let xx = x;
      r.forEach((i) => {
        const ww = (i[1] * sc) / ch;
        out.push([i, xx, y, ww, ch]);
        xx += ww;
      });
      y += ch;
      h0 -= ch;
    }
  };
  for (const i of items) {
    const side = Math.min(w0, h0);
    if (!row.length || worst([...row, i], side) <= worst(row, side)) row.push(i);
    else {
      lay(row);
      row = [i];
    }
  }
  if (row.length) lay(row);
  return out;
}
const CHART = {
  autosre: (a, m) => {
    const D = [
        ['Frozen service', [30.02, 27.04, 23.57], [61.18, 67.59, 46.41]],
        ['Slow payments', [12.09, 16.17, 16.39], [53.45, 51.46, 51.38]],
        ['Database pool full', [27.18, 25.14, 21.21], [101.35, 114, 118.69]],
      ],
      W = m ? 380 : 1120,
      H = m ? 420 : 360,
      x0 = m ? 12 : 190,
      X = (v) => x0 + (v / 125) * (W - x0 - 20);
    let b = '';
    for (let v = 0; v <= 120; v += m ? 40 : 20)
      b += `<path d="M${X(v)} 20V${H - 34}" stroke="#2a2e36"/>` + lbl(X(v), H - 12, v + ' s', '#9aa1ae', 'middle', 14);
    D.forEach(([n, s, l], i) => {
      const y = m ? 64 + i * 116 : 62 + i * 98;
      b += lbl(m ? x0 : x0 - 16, m ? y - 28 : y + 16, n, '#eef1f6', m ? 'start' : 'end', 16);
      [
        [s, '3B model', a, 0],
        [l, '7B model', MD, 30],
      ].forEach(([v, nm, c, dy]) => {
        const q = v.slice().sort((p, r) => p - r),
          lo = q[0],
          hi = q[2],
          md = q[1],
          yy = y + dy;
        b += `<g ${say2(`${n}, ${nm}: ${lo} to ${hi} seconds, middle ${md}. All three runs picked the right service and fix.`)}><rect x="${X(lo) - 14}" y="${yy - 13}" width="${X(hi) - X(lo) + 28}" height="26" fill="#0000"/><path d="M${X(lo)} ${yy}H${X(hi)}M${X(lo)} ${yy - 8}V${yy + 8}M${X(hi)} ${yy - 8}V${yy + 8}" stroke="${c}" stroke-width="2"/><rect x="${X((lo + md) / 2)}" y="${yy - 9}" width="${Math.max(3, X((md + hi) / 2) - X((lo + md) / 2))}" height="18" fill="${c}" opacity=".35"/><path d="M${X(md)} ${yy - 11}V${yy + 11}" stroke="#fff" stroke-width="3"/>${v.map((t) => `<circle cx="${X(t)}" cy="${yy}" r="5" fill="${c}" stroke="#0b0c0f"/>`).join('')}</g>`;
      });
    });
    return fig(
      'The small model is faster, and just as right',
      `<p class="key"><i style="background:${a}"></i>qwen2.5:3b <i style="background:${MD}"></i>qwen2.5:7b</p>` +
        sv(W, H, b, 'Seconds per debate for two models over three faults'),
      '18 debates on a laptop with a 4 GB RTX 3050. Dots are single runs, the white line is the middle one. From results/gpu_benchmark.json.',
      'Seconds to finish one debate. Tap or point at a row to read it.',
    );
  },
  hermes: (a, m) => {
    const W = m ? 380 : 1120,
      H = m ? 560 : 430,
      cols = m ? [6, 122, 236] : [8, 420, 800],
      bw = m ? 14 : 20,
      k = (H - 110) / 24,
      V = [
        ['Safe to merge', 4, '#c3cad6'],
        ['Breaks tests', 2, '#ffffff'],
        ['Sent to a person', 18, MD],
      ],
      Z = [
        ['No tests to judge with', 8],
        ['Would not install or build', 6],
        ['Tests already failing', 2],
        ['Already fixed on new installs', 1],
        ['Clashes with another package', 1],
      ];
    let b = '',
      y = 10,
      yy = [],
      sy = 10;
    b +=
      `<rect x="${cols[0]}" y="10" width="${bw}" height="${24 * k}" fill="#fff"/>` +
      lbl(cols[0] + bw + 8, 34, '24 fixes', '#fff', 'start', m ? 15 : 18) +
      lbl(cols[0] + bw + 8, 54, 'tested', '#c9ced8');
    const ribbon = (x1, y1, x2, y2, t, c, s) =>
      `<path class="rb" ${say2(s)} d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}V${y2 + t}C${(x1 + x2) / 2} ${y2 + t} ${(x1 + x2) / 2} ${y1 + t} ${x1} ${y1 + t}Z" fill="${c}"/>`;
    V.forEach(([n, v, c], i) => {
      b +=
        ribbon(cols[0] + bw, sy, cols[1], y, v * k, c, `${v} of 24: ${n.toLowerCase()}.`) +
        `<rect x="${cols[1]}" y="${y}" width="${bw}" height="${v * k}" fill="${c}"/>` +
        lbl(
          cols[1] + bw + 8,
          y + Math.min((v * k) / 2 + 5, 24),
          (m ? ['Safe', 'Breaks', 'Person'][i] : n) + ' ' + v,
          '#fff',
          'start',
          m ? 13 : 16,
        );
      yy.push(y);
      sy += v * k;
      y += v * k + 28;
    });
    let z = yy[2] - 60,
      s2 = yy[2];
    Z.forEach(([n, v]) => {
      b +=
        ribbon(cols[1] + bw, s2, cols[2], z, v * k, MD, `${v} went to a person: ${n.toLowerCase()}.`) +
        `<rect x="${cols[2]}" y="${z}" width="${bw}" height="${v * k}" fill="#8d95a4"/>`;
      const ws = m
          ? (
              {
                'Would not install or build': 'Would not install',
                'Already fixed on new installs': 'Already fixed anyway',
                'Clashes with another package': 'Package clash',
              }[n] || n
            ).split(' ')
          : [n],
        l = m ? [ws.slice(0, 2).join(' '), ws.slice(2).join(' ')] : [n + ' ' + v];
      l.forEach(
        (t, q) =>
          (b += lbl(
            cols[2] + bw + 6,
            z + Math.max(12, (v * k) / 2 + 4) + q * 14 - (m ? 6 : 0),
            t,
            '#dfe3ea',
            'start',
            m ? 11.5 : 15,
          )),
      );
      s2 += v * k;
      z += v * k + (m ? 22 : 18);
    });
    return fig(
      'When it cannot prove a fix, it says so',
      sv(W, H, b, 'Flow of 24 tested fixes to their verdicts'),
      'Every fix test on 31 public repositories. Band width is the number of fixes. From docs/BENCHMARK.md.',
      'Most fixes went to a person, with the reason written down. Tap or point at a band.',
    );
  },
  forex: (a, m) => {
    const D = [
        ['This project', -12.5, -16.4, -8.4, 1],
        ['Conditional conformal', 2, -2.9, 7.6],
        ['Plain ACI', 20, 11.2, 28.5],
        ['SPCI', 21.4, 12.8, 29.7],
        ['Conformal PID', 21.7, 12.9, 30.4],
      ],
      W = m ? 380 : 1120,
      H = m ? 380 : 310,
      x0 = m ? 14 : 230,
      X = (v) => x0 + ((v + 20) / 54) * (W - x0 - 20),
      st = m ? 64 : 50;
    let b = `<rect x="${X(-20)}" y="14" width="${X(0) - X(-20)}" height="${H - 52}" fill="${a}" opacity=".09"/>`;
    for (let v = -20; v <= 30; v += 10)
      b +=
        `<path d="M${X(v)} 14V${H - 38}" stroke="${v ? '#2a2e36' : '#dfe3ea'}"/>` +
        lbl(X(v), H - 14, (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '%', '#9aa1ae', 'middle', 14);
    D.forEach(([n, v, l, h2, me], i) => {
      const y = (m ? 52 : 40) + i * st,
        c = me ? a : MD,
        f = (q) => (q < 0 ? '−' : '+') + Math.abs(q) + '%';
      b +=
        `<g ${say2(`${n}: ${f(v)}, and with 95% confidence between ${f(l)} and ${f(h2)}. Lower is better.`)}><rect x="${X(-20)}" y="${y - 22}" width="${X(34) - X(-20)}" height="44" fill="#0000"/>` +
        lbl(m ? X(-20) + 2 : x0 - 16, m ? y - 14 : y + 5, n, me ? '#fff' : '#c9ced8', m ? 'start' : 'end', m ? 14 : 16) +
        `<path d="M${X(l)} ${y}H${X(h2)}M${X(l)} ${y - 7}V${y + 7}M${X(h2)} ${y - 7}V${y + 7}" stroke="${c}" stroke-width="3"/><rect x="${X(v) - 7}" y="${y - 7}" width="14" height="14" transform="rotate(45 ${X(v)} ${y})" fill="${c}"/></g>`;
    });
    const T = [
      ['EUR/USD', 25, 39.6, 72.9, 83.3],
      ['GBP/USD', 35.4, 47.9, 70.8, 91.7],
      ['USD/JPY', 35.4, 43.8, 72.9, 83.3],
      ['AUD/USD', 41.2, 68.4, 75.4, 89.5],
      ['USD/CHF', 27.1, 43.8, 64.6, 89.6],
    ];
    return (
      fig(
        'The only method that clearly beat the baseline',
        sv(W, H, b, 'Change in score against the baseline with 95 percent intervals'),
        'Change in news-hour score against session/news ACI, 4,081 event hours, 2014–2019. Bars are 95% intervals. From PRIMARY_TEST.json.',
        'Left of the white line is better. Tap or point at a method.',
      ) +
      `<section class="blk fig"><h3 class="q" data-b="type">On the biggest news, its range held far more often</h3><div class="scroll q" data-b="img"><table class="heat"><thead><tr><th>Pair</th><th>Plain ACI</th><th>Conditional</th><th>News ACI</th><th>This project</th></tr></thead><tbody>${T.map(
        (r) =>
          `<tr><th>${r[0]}</th>${r
            .slice(1)
            .map((v) => `<td style="--v:${v}">${v.toFixed(1)}%</td>`)
            .join('')}</tr>`,
      ).join(
        '',
      )}</tbody></table></div><p class="src q" data-b="type">Share of top-tier event hours inside the range, 15-minute horizon. Target is 90%. EUR/GBP had no events in this tier. From results/holdout_backward/REPORT.md.</p></section>`
    );
  },
  daemon: (a, m) =>
    tree(
      [
        [
          'Screens',
          4139,
          [
            ['Admin console', 1305],
            ['Team arena', 660],
            ['Rapid fire', 466],
            ['Team manager', 328],
            ['Evaluation', 326],
            ['Other parts', 1054],
          ],
          a,
        ],
        [
          'Pages and API',
          2717,
          [
            ['Pages', 1035],
            ['Control API', 871],
            ['Other APIs', 811],
          ],
          '#c9d0db',
        ],
        [
          'Game logic',
          1161,
          [
            ['Game rules', 311],
            ['Sand clock', 225],
            ['Sign-in guard', 82],
            ['Other logic', 543],
          ],
          '#8a93a3',
        ],
      ],
      m,
      'Half the app is what people touch',
      'Lines of code in src/, by area. 8,017 in all, counted from the repository.',
      'The admin console alone is the largest single part. Tap or point at a block.',
    ),
  civicpulse: (a, m) =>
    tree(
      [
        [
          'components',
          25497,
          [
            ['Officer desk', 6302],
            ['Citizen', 3983],
            ['Authority', 2991],
            ['Map', 2683],
            ['Layout', 2042],
            ['Intelligence', 1835],
            ['Public pages', 1569],
            ['Evidence', 922],
            ['Settings', 893],
            ['Other screens', 2277],
          ],
          a,
        ],
        [
          'lib',
          21566,
          [
            ['AI and guardrails', 3007],
            ['Outside data', 2464],
            ['Safe routing', 2045],
            ['Issues', 1857],
            ['Traffic', 1663],
            ['Jobs', 1627],
            ['Intelligence', 1105],
            ['Audit log', 855],
            ['Desk', 720],
            ['Priority Index', 671],
            ['Evidence', 665],
            ['Other logic', 4887],
          ],
          '#c9d0db',
        ],
        [
          'app',
          14118,
          [
            ['API routes', 8146],
            ['Citizen pages', 2698],
            ['Sign-in', 1068],
            ['Public site', 803],
            ['Other pages', 1403],
          ],
          '#8a93a3',
        ],
      ],
      m,
      'Where 62,000 lines go',
      'Lines of TypeScript and CSS in src/, by area. Counted from the repository; hooks and context (1,542 lines) are left out.',
      'The officer desk is the biggest screen; AI is a small, fenced part. Tap or point at a block.',
    ),
};
function tree(T, m, ti, note, first) {
  const nm = { components: 'Screens', lib: 'Logic', app: 'Pages and API' },
    W = m ? 380 : 1120,
    H = m ? 640 : 480;
  let b = '';
  squarify(T, 0, 0, W, H).forEach(([t, x, y, w0, h0]) => {
    b += lbl(x + 6, y + 17, `${nm[t[0]] || t[0]} ${t[1].toLocaleString('en')}`, '#fff', 'start', 15, 'font-weight="500"');
    squarify(t[2], x + 2, y + 25, w0 - 6, h0 - 31).forEach(([c, X, Y, w1, h1], j) => {
      b += `<rect class="arc" x="${X + 1}" y="${Y + 1}" width="${Math.max(1, w1 - 2)}" height="${Math.max(1, h1 - 2)}" rx="3" fill="${t[3]}" opacity="${(1 - j * 0.045).toFixed(2)}" ${say2(`${c[0]}: ${c[1].toLocaleString('en')} lines, in ${(nm[t[0]] || t[0]).toLowerCase()}.`)}/>`;
      if (w1 > c[0].length * 7.4 + 12 && h1 > 24)
        b += lbl(X + 8, Y + 20, c[0], '#0b0c0f', 'start', 14, 'font-weight="500" pointer-events="none"');
    });
  });
  return fig(ti, sv(W, H, b, 'Treemap of the code by area'), note, first);
}
function mountCharts() {
  $('pv')
    .querySelectorAll('.plot')
    .forEach((p) => {
      const r = p.querySelector('.read');
      p.onpointermove = p.onclick = (e) => {
        const g = e.target.closest('[data-say]');
        r.textContent = g ? g.dataset.say : r.dataset.base;
        p.querySelectorAll('.hot').forEach((x) => x.classList.remove('hot'));
        if (g) g.classList.add('hot');
      };
      p.onpointerleave = () => {
        r.textContent = r.dataset.base;
        p.querySelectorAll('.hot').forEach((x) => x.classList.remove('hot'));
      };
    });
}
