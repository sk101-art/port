// ---------- two galaxies, one loop: what he builds, how he leads, and the projects where they meet ----------
const UNI = [
  {
    s: 1,
    t: 'Languages',
    c: 'The words he thinks in',
    k: ['Python', 'Java', 'C', 'SQL', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    s: 1,
    t: 'Machine learning',
    c: 'Teaching a machine from examples',
    k: [
      'PyTorch',
      'Deep learning',
      'scikit-learn',
      'LightGBM',
      'Hugging Face Transformers',
      'Sentence Transformers',
      'NLP',
      'NumPy',
      'pandas',
      'Thompson sampling',
      'Forecasting',
    ],
  },
  {
    s: 1,
    t: 'Agents and LLMs',
    c: 'Models that plan, argue and use tools',
    k: [
      'Multi-agent systems',
      'LangGraph',
      'LangChain',
      'MCP',
      'RAG',
      'Tool use',
      'Prompt engineering',
      'Generative AI',
      'Embeddings',
      'Hybrid search',
      'Knowledge graphs',
      'Ollama',
      'Gemini',
    ],
  },
  {
    s: 1,
    t: 'Proof',
    c: 'Checking a claim before making it',
    k: [
      'LLM evaluation',
      'Benchmarks',
      'Experiment design',
      'Ablations',
      'Conformal prediction',
      'Bootstrap',
      'Recall@k and MRR',
      'Statistics',
      'Probability',
      'Linear algebra',
    ],
  },
  {
    s: 1,
    t: 'Safe AI',
    c: 'Making sure a clever system cannot do harm',
    k: ['Guardrails', 'Human in the loop', 'Grounding checks', 'Allowlisting', 'Privacy', 'AI safety'],
  },
  {
    s: 1,
    t: 'Data',
    c: 'Where everything is remembered',
    k: ['PostgreSQL', 'SQLite', 'Redis', 'MongoDB', 'ChromaDB', 'PostGIS', 'Prisma', 'Supabase', 'Vector search'],
  },
  {
    s: 1,
    t: 'Web apps',
    c: 'What people actually touch',
    k: [
      'React',
      'Next.js',
      'FastAPI',
      'Streamlit',
      'Pydantic',
      'REST APIs',
      'Realtime apps',
      'Progressive web apps',
      'Playwright',
    ],
  },
  {
    s: 1,
    t: 'Shipping',
    c: 'Getting it running, and keeping it running',
    k: [
      'Docker',
      'GitHub Actions',
      'GitLab CI',
      'CI/CD',
      'Git',
      'Linux',
      'Prometheus',
      'Grafana',
      'OpenTelemetry',
      'NATS',
      'RabbitMQ',
      'SAP AI Core',
      'n8n',
    ],
  },
  {
    s: -1,
    t: 'Leadership',
    c: 'Going first, and owning the result',
    k: [
      'Team building',
      'Decision making',
      'Delegation',
      'Accountability',
      'Setting direction',
      'Mentoring juniors',
      'Taking initiative',
    ],
    w: 'School Captain, STEM Club President, MAD Club President',
  },
  {
    s: -1,
    t: 'Speaking',
    c: 'Making a room listen',
    k: ['Public speaking', 'Debating', 'Persuasion', 'Hosting', 'Storytelling', 'Presenting', 'Thinking on his feet'],
    w: 'Winner, Turn Coat Competition, SARGAM 2024, and runner-up, Tech Debate, Quantum X 2026',
  },
  {
    s: -1,
    t: 'Events',
    c: 'Turning a plan into a full hall',
    k: [
      'Event planning',
      'Game design',
      'Logistics',
      'Running a live room',
      'Crowd handling',
      'Time management',
      'Working under pressure',
    ],
    w: 'Daemon Hour, Git Out, Appsylum, Lost Satellite, Quantum X',
  },
  {
    s: -1,
    t: 'Teamwork',
    c: 'Better together than alone',
    k: ['Collaboration', 'Listening', 'Giving feedback', 'Resolving conflict', 'Coordination', 'Empathy'],
    w: 'Running MAD Club and its live events',
  },
  {
    s: -1,
    t: 'Creativity',
    c: 'Ideas nobody asked for yet',
    k: ['Idea generation', 'Design sense', 'Content planning', 'Creative direction', 'World building'],
    w: 'Daemon Hour’s sand clock, App of the Week, Builder’s Asylum',
  },
  {
    s: -1,
    t: 'Character',
    c: 'What stays when it gets hard',
    k: ['Discipline', 'Service', 'Resilience', 'Responsibility', 'Consistency', 'Adaptability'],
    w: 'Presidential-level Scout, and posts held from class 6 to class 12',
  },
  {
    s: -1,
    t: 'Curiosity',
    c: 'Needing to know how it works',
    k: [
      'Problem solving',
      'Critical thinking',
      'First principles',
      'Physics',
      'Mathematics',
      'Space',
      'Fast learning',
      'Research',
    ],
    w: 'He tests what his projects claim before he publishes it',
  },
  {
    s: 0,
    t: 'Where they meet',
    c: 'Projects that needed both sides',
    k: ORDER.map((k) => INFO[k].name),
    w: 'Daemon Hour is the clearest one: he led the event, and built the thing it ran on',
  },
];
const UB = 0.44,
  UL = (t, o = 0) => {
    const x = Math.cos(t),
      y = UB * Math.sin(2 * t);
    if (!o) return [x, y];
    let a = -Math.sin(t),
      b = 2 * UB * Math.cos(2 * t);
    const d = Math.hypot(a, b) || 1;
    return [x - (b / d) * o, y + (a / d) * o];
  };
{
  const R = UNI.filter((u) => u.s > 0),
    L = UNI.filter((u) => u.s < 0);
  R.forEach((u, i) => (u.p = UL(-1.16 + (2.32 * i) / (R.length - 1), 0)));
  L.forEach((u, i) => (u.p = UL(Math.PI + 1.14 - (2.28 * i) / (L.length - 1), 0)));
  UNI[UNI.length - 1].p = [0, 0];
  UNI.forEach((u, j) => {
    const n = u.k.length,
      m = n > 6 ? Math.round(n * 0.36) : 0;
    u.o = u.k.map((k, i) => (i < m ? [0.62, (i / m) * 6.283 + j, 1] : [1, ((i - m) / (n - m)) * 6.283 + j * 1.7, -0.6]));
  });
}
$('skills').innerHTML =
  `<h2 class="q" data-b="type">Skills</h2><p class="lead q" data-b="type" id="skillsay">Two galaxies, one loop. On one side, what I build. On the other, how I lead. My projects sit where they cross.</p><div id="uni" class="q" data-b="img"><canvas id="ucv" role="img" aria-label="A map of skills shaped like an infinity loop. Every system on it is also listed below."></canvas><div id="uzoom"><button type="button" id="uin" aria-label="Zoom in">+</button><button type="button" id="uout" aria-label="Zoom out">−</button></div><p id="utip" aria-hidden="true"></p></div><div id="upan" class="q" data-b="img" aria-live="polite"></div>`;
const UN = { z: 1, x: 0, y: 0, tz: 1, tx: 0, ty: 0, f: -1, hv: null, mx: -1, my: -1, T: 0, D: null, port: 0, S: 1, W: 0, H: 0 },
  ucv = $('ucv'),
  ux = ucv.getContext('2d');
const uR = 0.056,
  uRs = (u) => (u.s ? uR : uR * (UN.port ? 2 : 2.7)),
  uP = (p) => (UN.port ? [p[1], p[0]] : p),
  uXY = (x, y) => [UN.W / 2 + (x - UN.x) * UN.S * UN.z, UN.H / 2 + (y - UN.y) * UN.S * UN.z];
const uPl = (u, i) => {
  const [r, a, d] = u.o[i],
    q = a + UN.T * 0.055 * d,
    c = uP(u.p),
    R0 = uRs(u),
    A = R0 * r * (UN.port ? 0.95 : 1.75),
    B_2 = R0 * r * (UN.port ? 1.65 : 0.95);
  return [c[0] + Math.cos(q) * A, c[1] + Math.sin(q) * B_2];
};
const uFit = (i = 0) => {
  const R0 = uRs(UNI[i < 0 ? 0 : i]);
  return Math.min((UN.W * 0.35) / (R0 * (UN.port ? 0.95 : 1.75) * UN.S), (UN.H * 0.35) / (R0 * (UN.port ? 1.65 : 0.95) * UN.S));
};
const usedIn = (k) => {
  const q = k.toLowerCase().replace('hugging face ', ''),
    P = ORDER.filter((i) => [...INFO[i].i.stack, ...PROL[i].flat(), ...INFO[i].p.why.flat()].join(' ').toLowerCase().includes(q));
  return P.length
    ? 'Used in ' +
        P.map((i) => INFO[i].name)
          .join(', ')
          .replace(/, ([^,]*)$/, ' and $1') +
        '.'
    : '';
};
function uPanel() {
  const p = $('upan');
  if (UN.f < 0) {
    const col = (s, t) =>
      `<div><h3>${t}</h3><div class="ubt">${UNI.map((u, i) => (u.s === s ? `<button type="button" data-i="${i}">${u.t}</button>` : '')).join('')}</div></div>`;
    p.innerHTML = `<div class="ucols">${col(-1, 'How I lead')}${col(0, 'The centre')}${col(1, 'What I build')}</div>`;
    return;
  }
  const u = UNI[UN.f];
  p.innerHTML = `<div class="usys"><div><h3>${u.t}</h3><p>${u.c}.</p></div><p class="ukl">${u.k.join(', ')}.</p><p class="uwh">${u.w ? (u.s ? 'Shown by: ' : '') + u.w + '.' : ''}</p><div class="ubt"><button type="button" data-i="${(UN.f + UNI.length - 1) % UNI.length}">Previous</button><button type="button" data-i="${(UN.f + 1) % UNI.length}">Next</button><button type="button" data-i="-1">See the whole loop</button></div></div>`;
}
function uGo(i) {
  UN.f = i;
  if (i < 0) {
    UN.tz = 1;
    UN.tx = UN.ty = 0;
  } else {
    const c = uP(UNI[i].p);
    UN.tz = uFit(i);
    UN.tx = c[0];
    UN.ty = c[1];
  }
  UN.snap = 0;
  uPanel();
  ucv.style.touchAction = i < 0 ? 'pan-y' : 'none';
  if (still) drawUni(0.03, 1);
}
$('upan').onclick = (e) => {
  const b = e.target.closest('[data-i]');
  if (b) uGo(+b.dataset.i);
};
uPanel();
function uHit(x, y) {
  let b = null,
    bd = 1e9;
  UNI.forEach((u, j) => {
    const c = uP(u.p),
      [X, Y] = uXY(c[0], c[1]);
    if ((UN.z > 2.4 || (!u.s && !UN.port)) && Math.abs(X - UN.W / 2) < UN.W && Math.abs(Y - UN.H / 2) < UN.H)
      u.k.forEach((k, i) => {
        const [a, d] = uXY(...uPl(u, i)),
          e = Math.hypot(a - x, d - y);
        if (e < 30 && e < bd) {
          bd = e;
          b = { u: j, i, x: a, y: d, r: 22 };
        }
      });
    const e = Math.hypot(X - x, Y - y);
    const R = UN.z > 2.4 ? 34 : !u.s ? 26 : Math.max(34, uRs(u) * 1.1 * UN.S * UN.z);
    if (e < R && e + 6 < bd && !(b && b.i != null)) {
      bd = e;
      b = { u: j, x: X, y: Y, r: Math.min(R, 60) };
    }
  });
  return b;
}
const uInfo = (x, y) => {
  const r = ucv.getBoundingClientRect(),
    t = uHit(x - r.left, y - r.top);
  if (!t) return null;
  const u = UNI[t.u],
    k = t.i != null ? u.k[t.i] : '';
  return {
    title: k || u.t,
    text: k
      ? `${k}, a skill in his "${u.t}" group (${u.c}). ${usedIn(k)}`
      : `${u.t}: ${u.c}. Skills: ${u.k.join(', ')}. ${u.w || ''}`,
    box: {
      getBoundingClientRect: () => {
        const q = ucv.getBoundingClientRect(),
          v = t.i != null ? uXY(...uPl(u, t.i)) : uXY(...uP(u.p)),
          R = t.r;
        return {
          left: q.left + v[0] - R,
          right: q.left + v[0] + R,
          top: q.top + v[1] - R,
          bottom: q.top + v[1] + R,
          width: 2 * R,
          height: 2 * R,
        };
      },
    },
  };
};
{
  const P = new Map();
  let mv = 0,
    pd = 0;
  const lim = () => {
    UN.tz = Math.max(1, Math.min(uFit() * 1.8, UN.tz));
    if (UN.tz < 1.06) {
      UN.tz = 1;
      UN.tx = UN.ty = 0;
      if (UN.f >= 0) {
        UN.f = -1;
        uPanel();
      }
    }
    const m = (1 - 1 / UN.tz) * 1.15 + 0.02;
    UN.tx = Math.max(-m, Math.min(m, UN.tx));
    UN.ty = Math.max(-m, Math.min(m, UN.ty));
    ucv.style.touchAction = UN.tz > 1.05 ? 'none' : 'pan-y';
  };
  const zoomAt = (f, x, y) => {
    const o = UN.tz;
    UN.tz = Math.max(1, Math.min(uFit() * 1.8, o * f));
    const wx = UN.tx + (x - UN.W / 2) / (UN.S * o),
      wy = UN.ty + (y - UN.H / 2) / (UN.S * o);
    UN.tx = wx - (x - UN.W / 2) / (UN.S * UN.tz);
    UN.ty = wy - (y - UN.H / 2) / (UN.S * UN.tz);
    lim();
    if (UN.tz > 3) {
      let b = -1,
        bd = 0.09;
      UNI.forEach((u, i) => {
        const c = uP(u.p),
          d = Math.hypot(c[0] - UN.tx, c[1] - UN.ty);
        if (d < bd) {
          bd = d;
          b = i;
        }
      });
      if (b >= 0 && b !== UN.f) {
        UN.f = b;
        uPanel();
      }
    }
    if (still) drawUni(0.03, 1);
  };
  const at = (e) => {
    const r = ucv.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  ucv.addEventListener(
    'wheel',
    (e) => {
      const nw = performance.now();
      if (!e.ctrlKey && UN.tz <= 1.05) {
        if (nw - (UN.wl || 0) < 260) {
          UN.wl = nw;
          e.preventDefault();
        }
        return;
      }
      UN.wl = nw;
      e.preventDefault();
      e.stopPropagation();
      zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.011 : 0.0022)), ...at(e));
    },
    { passive: false },
  );
  ucv.onpointerdown = (e) => {
    P.set(e.pointerId, at(e));
    mv = 0;
    if (P.size === 2) {
      const [a, b] = [...P.values()];
      pd = Math.hypot(a[0] - b[0], a[1] - b[1]);
    }
  };
  ucv.onpointermove = (e) => {
    const q = at(e);
    UN.mx = q[0];
    UN.my = q[1];
    const o = P.get(e.pointerId);
    if (!o) {
      if (e.pointerType === 'mouse') ucv.style.cursor = uHit(...q) ? 'pointer' : UN.tz > 1.05 ? 'grab' : 'default';
      return;
    }
    mv += Math.hypot(q[0] - o[0], q[1] - o[1]);
    P.set(e.pointerId, q);
    if (P.size === 2) {
      const [a, b] = [...P.values()],
        d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (pd) zoomAt(d / pd, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
      pd = d;
      mv = 99;
    } else if (UN.tz > 1.05 && mv > 5) {
      if (!ucv.hasPointerCapture(e.pointerId)) ucv.setPointerCapture(e.pointerId);
      UN.tx -= (q[0] - o[0]) / (UN.S * UN.tz);
      UN.ty -= (q[1] - o[1]) / (UN.S * UN.tz);
      lim();
    }
  };
  const end = (e) => {
    P.delete(e.pointerId);
    pd = 0;
    if (e.pointerType !== 'mouse') UN.mx = -1;
  };
  ucv.onpointerup = ucv.onpointercancel = end;
  ucv.onpointerleave = (e) => {
    UN.mx = -1;
    if (!P.has(e.pointerId) || e.pointerType !== 'mouse') P.delete(e.pointerId);
  };
  ucv.onclick = (e) => {
    if (mv > 8) return;
    const t = uHit(...at(e));
    if (!t) {
      if (UN.f >= 0) uGo(-1);
      return;
    }
    if (t.i != null && t.u === UNI.length - 1 && UN.f === t.u) {
      openProject(ORDER[t.i]);
      return;
    }
    if (t.u !== UN.f) uGo(t.u);
  };
  $('uin').onclick = () => {
    if (UN.tz < 1.05) {
      let i = UN.last == null ? 2 : (UN.last + 1) % UNI.length;
      UN.last = i;
      uGo(i);
    } else zoomAt(1.5, UN.W / 2, UN.H / 2);
  };
  $('uout').onclick = () => {
    if (UN.f >= 0 || UN.tz < 2) uGo(-1);
    else zoomAt(1 / 1.6, UN.W / 2, UN.H / 2);
  };
}
function uSize() {
  const r = ucv.getBoundingClientRect(),
    D = Math.min(2, devicePixelRatio || 1);
  if (!r.width || (UN.W === r.width && UN.H === r.height)) return;
  UN.W = r.width;
  UN.H = r.height;
  UN.port = r.width < 700 ? 1 : 0;
  UN.S = UN.port ? Math.min(UN.H * 0.43, (UN.W * 0.37) / UB) : Math.min(UN.W * 0.43, (UN.H * 0.4) / UB);
  ucv.width = UN.W * D;
  ucv.height = UN.H * D;
  UN.dpr = D;
  const n = UN.port ? 2300 : 5200;
  UN.D = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    let g = 0;
    for (let q = 0; q < 4; q++) g += Math.random();
    UN.D[i * 4] = Math.random() * 6.283;
    UN.D[i * 4 + 1] = (g / 4 - 0.5) * (Math.random() < 0.8 ? 0.17 : 0.42);
    UN.D[i * 4 + 2] = 0.35 + Math.random() * 0.9;
    UN.D[i * 4 + 3] = Math.random();
  }
  if (!UN.sp) {
    const mk = (s, f) => {
      const c = document.createElement('canvas');
      c.width = c.height = s;
      f(c.getContext('2d'), s);
      return c;
    };
    UN.sp = mk(96, (c, s) => {
      const g = c.createRadialGradient(s * 0.36, s * 0.3, s * 0.02, s * 0.5, s * 0.5, s * 0.48);
      g.addColorStop(0, '#fff');
      g.addColorStop(0.28, '#c9d0db');
      g.addColorStop(0.66, '#6a7280');
      g.addColorStop(1, '#1d2026');
      c.fillStyle = g;
      c.beginPath();
      c.arc(s / 2, s / 2, s * 0.47, 0, 7);
      c.fill();
    });
    UN.gl = mk(128, (c, s) => {
      const g = c.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      g.addColorStop(0, 'rgba(255,255,255,.95)');
      g.addColorStop(0.12, 'rgba(244,247,252,.55)');
      g.addColorStop(0.4, 'rgba(195,202,214,.14)');
      g.addColorStop(1, 'rgba(195,202,214,0)');
      c.fillStyle = g;
      c.fillRect(0, 0, s, s);
    });
  }
  if (UN.f >= 0) {
    UN.tz = uFit(UN.f);
  }
}
// debris: small nodes tied to every planet, a woven cloud round the crossing, and threads from each project to the systems it draws on
const TIES = {
    autosre: ['Teamwork', 'Curiosity'],
    hermes: ['Curiosity', 'Character'],
    forex: ['Curiosity'],
    daemon: ['Events', 'Leadership', 'Creativity', 'Teamwork'],
    civicpulse: ['Character', 'Leadership'],
  },
  UC = UNI.length - 1;
const uTies = ORDER.map((k, i) =>
  [
    ...UNI.map((u, j) => (u.s > 0 && u.k.filter((x) => usedIn(x).includes(INFO[k].name)).length > 0 ? j : -1)).filter(
      (j) => j >= 0,
    ),
    ...TIES[k].map((t) => UNI.findIndex((u) => u.t === t)),
  ].map((j) => [i, j, Math.random()]),
);
UNI.forEach((u, j) => {
  const m = u.s ? 5 : 9;
  u.d = u.k.map(() =>
    Array.from({ length: m }, () => [
      (0.1 + Math.random() * 0.34) * (u.s ? 1 : 0.62),
      Math.random() * 6.283,
      (Math.random() - 0.5) * 0.5,
      0.5 + Math.random() * 0.8,
    ]),
  );
});
const WEB = [0, 1, 2].map((sh) => {
  const n = [90, 150, 190][sh],
    N0 = [];
  for (let i = 0; i < n; i++) {
    const r = [0.2, 0.62, 1.04][sh] + (Math.random() + Math.random() - 0.6) * [0.3, 0.4, 0.56][sh],
      a = Math.random() * 6.283;
    N0.push([Math.abs(r) * Math.cos(a), Math.abs(r) * Math.sin(a), 0.5 + Math.random() * 1.1]);
  }
  const L = [];
  N0.forEach((p, i) => {
    N0.map((q2, k) => [Math.hypot(p[0] - q2[0], p[1] - q2[1]), k])
      .filter((x) => x[1] !== i)
      .sort((x, y) => x[0] - y[0])
      .slice(0, 3)
      .forEach((x) => {
        if (x[1] > i || Math.random() < 0.35) L.push([i, x[1]]);
      });
  });
  return { n: N0, l: L, w: [0.05, -0.028, 0.017][sh] };
});
const DISC = Array.from({ length: 620 }, () => {
  const q = Math.pow(Math.random(), 0.6);
  return [0.1 + q * 0.34, Math.random() * 6.283, 0.1 / (0.16 + q), Math.random()];
});
// ---------- power: the swarm builds the loop, but it has no life until his chest beam hits the crossing ----------
// front is how far the power has spread from the crossing: 0 is dead, above 1.2 everything runs. surge is the extra rush just after the hit
const UP = { front: still || !ext ? 9 : 0, surge: 0, ph: 0, t: 0, wait: 0, sd: 0, em: 0 },
  uFar = (x) => Math.asin(Math.min(1, Math.abs(x))) * 0.6366,
  // life at a point of the loop, and the bright edge of the wave as it passes
  uLife = (x) => Math.max(0, Math.min(1, (UP.front - uFar(x)) / 0.16)),
  uEdge = (x) => (UP.front > 1.4 || UP.front <= 0 ? 0 : Math.max(0, 1 - Math.abs(UP.front - 0.08 - uFar(x)) / 0.15));
// runs the scene once each time the loop is built: fly over, pull back and charge, push out and fire, let it run
function uniShow(dt, now, T) {
  const p = pet,
    el = $('uni'),
    ease = (v, to, k) => v + (to - v) * Math.min(1, dt * k),
    calm = () => {
      p.charge = ease(p.charge, 0, 7);
      p.blast = ease(p.blast, 0, 7);
      p.dim = ease(p.dim || 0, 0, 5);
      return null;
    };
  UP.surge = Math.max(0, UP.surge - dt / 2.6);
  if (!el.classList.contains('on')) {
    UP.front = UP.surge = UP.ph = UP.wait = 0;
    return calm();
  }
  if (UP.front > 0) UP.front = Math.min(9, UP.front + dt * (0.34 + UP.front * 0.55));
  if (UP.front > 1.4) UP.front = 9;
  // while it is being built, both hands follow the edge that is appearing
  const job = AG.find((g) => g.job && g.job.el === el);
  if (job) {
    calm();
    const b = el.getBoundingClientRect(),
      k = job.job.ph === 2 && job.job.len ? Math.min(1, job.job.t / job.job.len) : 0;
    return { aim: [b.left + b.width / 2, Math.max(60, Math.min(h - 40, b.top + b.height * (0.12 + 0.76 * k)))] };
  }
  if (UP.front >= 9 && !UP.ph) return calm();
  const r = ucv.getBoundingClientRect(),
    q = uXY(0, 0),
    core = [r.left + q[0], r.top + q[1]],
    seen = r.width > 0 && core[1] > 150 && core[1] < h - 30 && core[0] > 0 && core[0] < w,
    asking = $('ask').classList.contains('up') || TR || (PW.on && card.classList.contains('up'));
  UP.t += dt;
  const go = (ph) => {
    UP.ph = ph;
    UP.t = 0;
  };
  if (UP.ph < 3 && (!seen || p.drag)) {
    UP.ph = UP.wait = 0;
    return calm();
  }
  // up and to one side of the crossing, so the beam leaves his chest and never passes his legs
  if (!UP.ph) {
    UP.sd = p.x > core[0] ? 1 : -1;
    go(1);
  }
  const dx = Math.min(r.width * 0.3, 250),
    at = asking ? null : [Math.max(p.z * 16, Math.min(w - p.z * 16, core[0] + UP.sd * dx)), Math.max(p.z * GUIDE.height + 78, core[1] - 95)],
    out = { at, aim: core };
  if (UP.ph === 1) {
    calm();
    if (asking ? UP.t > 1.4 : (Math.hypot(p.x - at[0], p.y - at[1]) < 16 && UP.t > 0.35) || UP.t > 3.2) go(2);
    // hands down while he flies there
    return { at };
  }
  if (UP.ph === 2) {
    p.charge = Math.min(1, UP.t / 1.35);
    p.dim = ease(p.dim || 0, 0.62, 3.2);
    // the dead loop gives up its last grains: they stream off it and into his chest
    if (UP.t < 1.05 && now - UP.em > 40) {
      UP.em = now;
      const L = [];
      for (let i = 0; i < (big ? 34 : 18); i++) {
        const c = uP(UL(Math.random() * 6.283, (Math.random() - 0.5) * 0.12)),
          v = uXY(c[0], c[1]),
          t1 = clock + 0.45 + Math.random() * 0.35;
        L.push([r.left + v[0], r.top + v[1], 1.6, 1, clock, t1, t1, 0, 3]);
      }
      emit(L);
    }
    if (UP.t > 1.6) {
      p.rings = [[-1, T + 0.26, 0.5, 34], [1, T + 0.3, 1.0, 120], [1, T + 0.46, 1.2, 190], [1, T + 0.7, 1.5, 280]];
      go(3);
    }
  } else if (UP.ph === 3) {
    p.charge = ease(p.charge, 0, 16);
    // a thin line finds the crossing first, then the whole reactor lets go down it
    p.blast = UP.t < 0.26 ? ease(p.blast, 0.2, 30) : UP.t < 2.3 ? ease(p.blast, 1, 24) : ease(p.blast, 0, 9);
    p.dim = ease(p.dim || 0, UP.t < 0.3 ? 0.7 : 0, UP.t < 0.3 ? 9 : 2.2);
    // the kick pushes him back along the beam
    if (at && UP.t > 0.26 && UP.t < 2.3) {
      at[0] += UP.sd * 20;
      at[1] -= 9;
    }
    if (UP.t > 0.34 && UP.front <= 0) {
      UP.front = 0.02;
      UP.surge = 1;
    }
    // swarm agents ride the beam into the crossing and carry the power out along both sides
    if (UP.t > 0.26 && UP.t < 2.2 && now - UP.em > 40) {
      UP.em = now;
      const L = [],
        reach = Math.min(1, UP.front + 0.12);
      for (let i = 0; i < (big ? 46 : 24); i++) {
        const a = Math.PI / 2 + (Math.random() - 0.5) * Math.PI * reach + (Math.random() < 0.5 ? Math.PI : 0),
          c = uP(UL(a, (Math.random() - 0.5) * 0.09)),
          v = uXY(c[0], c[1]),
          t1 = clock + 0.34 + Math.random() * 0.34;
        L.push([r.left + v[0], r.top + v[1], 1.2 + Math.random() * 1.1, 1, clock, t1, t1 + 0.12 + Math.random() * 0.2, 0, 2]);
      }
      emit(L);
    }
    // once the beam has died away he lowers his arms, so his palms never light up here
    if (UP.t > 2.6) out.aim = null;
    if (UP.t > 3) go(0);
  }
  return out;
}
function uWeave(c, S, zz, hv, pa) {
  const ce = uP([0, 0]),
    [X0, Y0] = uXY(ce[0], ce[1]),
    R0 = uRs(UNI[UC]) * S,
    ax = UN.port ? 0.95 : 1.75,
    ay = UN.port ? 1.65 : 0.95,
    W = UN.W,
    H_ = UN.H,
    foc = UN.f === UC,
    hp = hv && hv.u === UC && hv.i != null ? hv.i : -1,
    hs = hv && hv.u !== UC ? hv.u : UN.f >= 0 && UN.f !== UC ? UN.f : -1;
  // threads with small signals running along them
  for (const T3 of uTies)
    for (const [i, j, ph] of T3) {
      const a = uXY(...uPl(UNI[UC], i)),
        b = uXY(...uP(UNI[j].p)),
        lit = hp === i || hs === j,
        mx_ = (a[0] + b[0]) / 2,
        my_ = (a[1] + b[1]) / 2,
        bend = 0.16 + ph * 0.12,
        cx = mx_ + (b[1] - a[1]) * bend * (ph > 0.5 ? 1 : -1),
        cy = my_ - (b[0] - a[0]) * bend * (ph > 0.5 ? 1 : -1),
        lf = uLife(UNI[j].p[0]);
      if (Math.max(a[0], b[0], cx) < 0 || Math.min(a[0], b[0], cx) > W) continue;
      // before the power comes a thread is only a row of dashes
      c.setLineDash(lf < 0.5 ? [3, 11] : []);
      c.globalAlpha = (lit ? 0.85 : hp >= 0 || hs >= 0 ? 0.07 : foc ? 0.34 : 0.27) * (0.42 + 0.58 * lf) + 0.4 * uEdge(UNI[j].p[0]);
      c.strokeStyle = '#dfe5ef';
      c.lineWidth = lit ? 1.5 : 0.8;
      c.beginPath();
      c.moveTo(a[0], a[1]);
      c.quadraticCurveTo(cx, cy, b[0], b[1]);
      c.stroke();
      c.setLineDash([]);
      for (let g = 0; g < (lf < 0.5 ? 0 : lit || UP.surge > 0.1 ? 3 : 1); g++) {
        const q = (UN.T * 0.13 + ph + g / 3) % 1,
          m = 1 - q,
          x = m * m * a[0] + 2 * m * q * cx + q * q * b[0],
          y = m * m * a[1] + 2 * m * q * cy + q * q * b[1];
        c.globalAlpha = lit ? 1 : 0.62;
        c.fillStyle = '#fff';
        c.beginPath();
        c.arc(x, y, lit ? 2.2 : 1.4, 0, 6.3);
        c.fill();
      }
    }
  // the woven cloud
  const L0 = uLife(0);
  if (X0 > -R0 * 3 && X0 < W + R0 * 3 && Y0 > -R0 * 3 && Y0 < H_ + R0 * 3) {
    const st = (UN.port ? 2 : 1) * (L0 < 0.5 ? 3 : 1);
    for (let s = 0; s < 3; s++) {
      const w = WEB[s],
        q = UN.T * w.w,
        C = Math.cos(q),
        Z = Math.sin(q),
        P = w.n.map((p) => [X0 + (p[0] * C - p[1] * Z) * R0 * ax, Y0 + (p[0] * Z + p[1] * C) * R0 * ay]);
      c.globalAlpha = [0.5, 0.36, 0.25][s] * (0.4 + 0.6 * L0 + 0.7 * UP.surge);
      c.strokeStyle = '#c3cad6';
      c.lineWidth = 0.7;
      c.beginPath();
      for (let k = 0; k < w.l.length; k += st) {
        const [a, b] = w.l[k];
        c.moveTo(P[a][0], P[a][1]);
        c.lineTo(P[b][0], P[b][1]);
      }
      c.stroke();
      c.fillStyle = '#eef1f6';
      for (const hi of [0, 1]) {
        c.globalAlpha = (hi ? 0.95 : 0.5) * (0.24 + 0.76 * L0);
        c.beginPath();
        P.forEach((p, i) => {
          if (w.n[i][2] > 1.15 !== !!hi || (L0 < 0.5 && i % 2)) return;
          const r = w.n[i][2] * (0.75 + Math.pow(zz, 0.55) * 0.42);
          c.moveTo(p[0] + r, p[1]);
          c.arc(p[0], p[1], r, 0, 6.3);
        });
        c.fill();
      }
    }
    // a bright disc turning round the core
    const g2 = R0 * (1.5 + UP.surge * 1.5);
    c.globalAlpha = 0.85 * L0;
    c.drawImage(UN.gl, X0 - g2 * ax * 0.62, Y0 - g2 * ay * 0.62, g2 * ax * 1.24, g2 * ay * 1.24);
    for (const hi of [0, 1]) {
      c.fillStyle = hi ? '#fff' : '#aeb6c4';
      c.globalAlpha = (hi ? 0.92 : 0.6) * (0.2 + 0.8 * L0);
      c.beginPath();
      for (const p of DISC) {
        if (L0 < 0.5 && p[3] % 0.1 > 0.045) continue;
        if (p[3] > 0.7 !== !!hi) continue;
        const a = p[1] + UN.T * p[2] * 1.1,
          x = X0 + Math.cos(a) * p[0] * R0 * ax,
          y = Y0 + Math.sin(a) * p[0] * R0 * ay,
          r = (0.45 + p[3] * 0.55) * (0.7 + Math.pow(zz, 0.5) * 0.4);
        c.rect(x - r / 2, y - r / 2, r, r);
      }
      c.fill();
    }
  }
  // debris tied to each planet
  UNI.forEach((u, j) => {
    const cc = uP(u.p),
      [X, Y] = uXY(cc[0], cc[1]),
      R1 = uRs(u) * S;
    if (X + R1 * 2.4 < 0 || X - R1 * 2.4 > W || Y + R1 * 2.4 < 0 || Y - R1 * 2.4 > H_) return;
    const lf = uLife(u.p[0]),
      dim = (UN.f >= 0 && UN.f !== j ? 0.4 : 1) * (0.34 + 0.66 * lf),
      st = (UN.port && zz < 2 ? 2 : 1) * (lf < 0.5 ? 2 : 1);
    c.strokeStyle = '#c3cad6';
    c.lineWidth = 0.7;
    const dots = [];
    c.globalAlpha = (0.2 + 0.12 * pa) * dim;
    c.beginPath();
    u.k.forEach((k, i) => {
      const [x, y] = uXY(...uPl(u, i));
      c.moveTo(X, Y);
      c.lineTo(x, y);
      const n = uXY(...uPl(u, (i + 1) % u.k.length));
      if (u.o[i][0] === u.o[(i + 1) % u.k.length][0]) {
        c.moveTo(x, y);
        c.lineTo((x + n[0]) / 2 + (y - n[1]) * 0.12, (y + n[1]) / 2 + (n[0] - x) * 0.12);
        c.lineTo(n[0], n[1]);
        dots.push((x + n[0]) / 2 + (y - n[1]) * 0.12, (y + n[1]) / 2 + (n[0] - x) * 0.12, 0.9);
      }
      let px = x,
        py = y;
      for (let d = 0; d < u.d[i].length; d += st) {
        const [r, a, w, z] = u.d[i][d],
          q = a + UN.T * w * 0.35,
          dx = x + Math.cos(q) * r * R1 * ax * 0.8,
          dy = y + Math.sin(q) * r * R1 * ay * 0.9;
        c.moveTo(d % 3 ? px : x, d % 3 ? py : y);
        c.lineTo(dx, dy);
        px = dx;
        py = dy;
        dots.push(dx, dy, z);
      }
    });
    c.stroke();
    c.globalAlpha = 0.78 * dim;
    c.fillStyle = '#dfe3ea';
    c.beginPath();
    const g = 0.45 + Math.pow(zz, 0.6) * 0.42;
    for (let i = 0; i < dots.length; i += 3) {
      const r = dots[i + 2] * g;
      c.moveTo(dots[i] + r, dots[i + 1]);
      c.arc(dots[i], dots[i + 1], r, 0, 6.3);
    }
    c.fill();
  });
  c.globalAlpha = 1;
}
const sst = (a, b, x) => {
  x = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
function drawUni(dt, all) {
  uSize();
  const r = ucv.getBoundingClientRect();
  if (!UN.W || (!all && (r.bottom < 0 || r.top > h || !$('uni').classList.contains('on')))) return;
  // nothing turns until the power comes; the surge spins everything up before it settles
  UN.T += dt * uLife(0) * (1 + UP.surge * 5);
  const K = all ? 1 : Math.min(1, dt * 2.9),
    lz = Math.log(UN.z) + (Math.log(UN.tz) - Math.log(UN.z)) * K;
  UN.z = Math.exp(lz);
  const zz = UN.z,
    kk = all ? 1 : Math.min(1, dt * (UN.tz > UN.z * 1.02 ? 4.4 : 2.7));
  UN.x += (UN.tx - UN.x) * kk;
  UN.y += (UN.ty - UN.y) * kk;
  const c = ux,
    W = UN.W,
    H_ = UN.H,
    D = UN.dpr,
    S = UN.S * zz;
  c.setTransform(D, 0, 0, D, 0, 0);
  c.clearRect(0, 0, W, H_);
  // star dust that never stops going round: square on the side he builds, round on the side he leads
  const B4 = [[], [], [], []],
    d = UN.D,
    n = d.length / 4;
  for (let i = 0; i < n; i++) {
    const o = i * 4;
    const lf = uLife(Math.cos(d[o])),
      eg = uEdge(Math.cos(d[o]));
    d[o] += dt * 0.016 * (1.4 - d[o + 2] * 0.6) * lf * (1 + UP.surge * 9);
    // half built: gaps in the loop, and most of the dust still missing
    if (lf < 0.5 && (d[o + 3] > 0.5 || Math.sin(d[o] * 11 + 1) + Math.sin(d[o] * 17) * 0.6 < -0.35)) continue;
    const t = d[o],
      p = UL(t, d[o + 1] * (1 + eg * 0.9)),
      q = UN.port ? [p[1], p[0]] : p,
      par = 1 + (d[o + 2] - 0.8) * 0.1,
      X = W / 2 + (q[0] - UN.x * par) * S,
      Y = H_ / 2 + (q[1] - UN.y * par) * S;
    if (X < -3 || X > W + 3 || Y < -3 || Y > H_ + 3) continue;
    const tw = 0.72 + 0.28 * Math.sin(UN.T * 1.7 + d[o + 3] * 40),
      b = lf < 0.5 ? 0 : Math.min(3, Math.max(0, ((1 - Math.abs(d[o + 1]) * 6) * 4 * d[o + 2] * tw + eg * 3 + UP.surge * 0.8) | 0));
    B4[b].push(X, Y, p[0] > 0 ? 1 : 0, d[o + 2] * (1 + eg * 0.9));
  }
  const gz = Math.min(1.9, Math.pow(zz, 0.33));
  B4.forEach((L, b) => {
    c.fillStyle = ['rgba(150,160,178,.34)', 'rgba(180,189,204,.5)', 'rgba(212,219,230,.68)', 'rgba(248,250,253,.9)'][b];
    c.beginPath();
    for (let i = 0; i < L.length; i += 4) {
      const s = (0.62 + L[i + 3] * 0.62) * gz;
      if (L[i + 2]) c.rect(L[i] - s * 0.8, L[i + 1] - s * 0.8, s * 1.6, s * 1.6);
      else {
        c.moveTo(L[i] + s, L[i + 1]);
        c.arc(L[i], L[i + 1], s, 0, 6.3);
      }
    }
    c.fill();
  });
  const hv = UN.mx >= 0 ? uHit(UN.mx, UN.my) : null,
    pa = sst(2.2, 4.2, zz);
  uWeave(c, S, zz, hv, pa);
  const ga = 1 - sst(1.15, 2.1, zz);
  if (ga > 0.01) {
    const lt = uLife(0.62);
    c.globalAlpha = ga * (0.5 + 0.5 * lt);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const fs = UN.port ? 17 : Math.min(30, W * 0.026);
    c.font = `400 ${fs}px Badge,sans-serif`;
    c.fillStyle = '#fff';
    c.lineWidth = 10;
    c.strokeStyle = 'rgba(6,7,9,.9)';
    c.lineJoin = 'round';
    for (const [s, t] of [
      [-1, 'How I lead'],
      [1, 'What I build'],
    ]) {
      const p = uP([s * 0.62, 0]),
        [X, Y] = uXY(p[0], p[1]);
      c.strokeText(t, X, Y);
      c.fillText(t, X, Y);
    }
    c.globalAlpha = 1;
  }
  // names stay clear of the zoom buttons in the corner
  const clear = (x, y, half) => !(x + half > W - 108 && y > H_ - 76),
    // skills he was asked to light up, and the room their names already take
    WT = UN.want,
    taken = [];
  UNI.forEach((u, j) => {
    const ce = uP(u.p),
      [X, Y] = uXY(ce[0], ce[1]),
      A = uRs(u) * (UN.port ? 0.95 : 1.75) * S,
      E = uRs(u) * (UN.port ? 1.65 : 0.95) * S;
    if (X + A < -60 || X - A > W + 60 || Y + E < -60 || Y - E > H_ + 60) return;
    const on = (hv && hv.u === j) || UN.f === j,
      lf = uLife(u.p[0]),
      eg = uEdge(u.p[0]),
      dimm = (UN.f >= 0 && UN.f !== j ? 0.45 : 1) * (on ? 1 : 0.55 + 0.45 * lf);
    c.globalAlpha = dimm * (on ? 0.42 : 0.2) + eg * 0.5;
    c.strokeStyle = '#c3cad6';
    c.lineWidth = 1;
    const m = u.k.length > 6;
    for (const q of m ? [0.62, 1] : [1]) {
      c.beginPath();
      c.ellipse(X, Y, A * q, E * q, 0, j * 1.3, j * 1.3 + (lf < 1 ? 3.4 + lf * 2.9 : 7));
      c.stroke();
    }
    c.globalAlpha = Math.min(1, dimm * lf + eg);
    const gs = (on ? 62 : 46) * (u.s ? 1 + eg * 2.4 : 2.6 + UP.surge * 2.2) * Math.pow(zz, 0.38);
    c.drawImage(UN.gl, X - gs / 2, Y - gs / 2, gs, gs);
    const cs = (u.s ? 10 : 21 + Math.sin(UN.T * 1.3) * 1.2) * Math.pow(zz, 0.62);
    c.globalAlpha = dimm * (0.4 + 0.6 * lf);
    c.drawImage(UN.sp, X - cs / 2, Y - cs / 2, cs, cs);
    u.k.forEach((k, i) => {
      const [x, y] = uXY(...uPl(u, i)),
        h2 = hv && hv.u === j && hv.i === i,
        hot = WT && WT.has(k),
        s = (hot ? 15 + 3 * Math.sin(UN.T * 4 + i) : h2 ? 7 : 4.6) * (u.s ? 1 : 1.9) * Math.pow(zz, u.s ? 0.72 : 0.5);
      c.globalAlpha = hot ? 1 : dimm * (0.45 + 0.55 * lf) * (WT ? 0.18 : 1);
      if (hot) c.drawImage(UN.gl, x - s * 1.7, y - s * 1.7, s * 3.4, s * 3.4);
      c.drawImage(UN.sp, x - s / 2, y - s / 2, s, s);
      let pl = u.s || UN.port ? pa : Math.max(pa, 0.92);
      if (WT && pa < 0.5) pl = hot ? 1 : 0;
      if (pl > 0.02 && x > -80 && x < W + 80) {
        c.globalAlpha = pl * dimm;
        c.font = `500 ${UN.port ? 13 : h2 ? 17 : 15}px Text,sans-serif`;
        c.textAlign = 'center';
        c.textBaseline = 'top';
        const w2 = c.measureText(k).width / 2,
          tx_ = Math.max(w2 + 6, Math.min(W - w2 - 6, x));
        if (!clear(tx_, y + s / 2 + 4, w2)) return;
        if (hot) {
          c.globalAlpha = 1;
          if (taken.some(([a, b, d]) => Math.abs(a - tx_) < d + w2 + 6 && Math.abs(b - y) < 17)) return;
          taken.push([tx_, y, w2]);
        }
        c.lineWidth = 4;
        c.strokeStyle = 'rgba(5,6,8,.85)';
        c.strokeText(k, tx_, y + s / 2 + 4);
        c.fillStyle = h2 ? '#fff' : '#dfe3ea';
        c.fillText(k, tx_, y + s / 2 + 4);
      }
    });
    const la = u.s
      ? (1 - sst(3, 5.2, zz)) * dimm + sst(3, 5.2, zz) * (UN.f === j ? 1 : 0)
      : UN.f === j && zz > 2
        ? 1
        : (1 - sst(1.3, 2, zz)) * dimm;
    if (la > 0.02 && !(WT && zz < 2.4) && clear(X, u.s ? Y + E + 5 : Y - E, 60)) {
      c.globalAlpha = la;
      const big_ = u.s ? zz > 2.6 : zz > 1.6;
      c.font = `500 ${UN.port ? (big_ ? 17 : 12.5) : big_ ? 21 : on ? 16.5 : 15}px Text,sans-serif`;
      c.textAlign = 'center';
      c.textBaseline = big_ ? 'bottom' : 'top';
      const ty_ = big_ ? Y - cs / 2 - 6 : u.s ? Y + E + 5 : Y - E - (UN.port ? 30 : 34),
        w2 = c.measureText(u.t).width / 2,
        tx_ = Math.max(w2 + 4, Math.min(W - w2 - 4, X));
      c.lineWidth = 5;
      c.strokeStyle = 'rgba(5,6,8,.8)';
      c.strokeText(u.t, tx_, ty_);
      c.fillStyle = on ? '#fff' : '#d3d9e3';
      c.fillText(u.t, tx_, ty_);
    }
    c.globalAlpha = 1;
  });
  const tip = $('utip');
  let tx = '';
  if (hv && hv.i != null && (zz > 2.4 || !UNI[hv.u].s))
    tx = UNI[hv.u].s === 0 ? 'Click to open this project' : usedIn(UNI[hv.u].k[hv.i]);
  else if (zz < 1.2)
    tx = big
      ? 'Click a system to fly in. Point at a project to see what it is made of.'
      : 'Tap a system to fly in. Pinch to zoom.';
  if (tip.textContent !== tx) tip.textContent = tx;
}
const uniShape = (cap) => {
  uSize();
  const r = ucv.getBoundingClientRect(),
    o = [],
    n = Math.min(2200, (cap * 1.6) | 0);
  for (let i = 0; i < n; i++) {
    let g = 0;
    for (let q = 0; q < 4; q++) g += Math.random();
    const p = uP(UL(Math.random() * 6.283, (g / 4 - 0.5) * 0.16)),
      X = r.left + r.width / 2 + p[0] * UN.S,
      Y = r.top + r.height / 2 + p[1] * UN.S;
    if (Y > -60 && Y < h + 160) o.push([X, Y, 1.2, 0.45 + Math.random() * 0.55]);
  }
  return o;
};
if (still || !ext) {
  setTimeout(() => drawUni(0.03, 1), 60);
  addEventListener('resize', () => drawUni(0.03, 1));
}
