// ---------- power-up: point at anything on the page and ask about it ----------
const PW = { on: 0, k: 0, t: -9, tags: [], hist: [], hov: null, busy: 0, seq: 0, r: null },
  card = $('card'),
  cq = $('cq'),
  cans = $('cans');
let kb = null,
  AI = null,
  TTS = null;
if (window.claude && claude.use) {
  claude
    .use('sample')
    .then((f) => {
      if (f) AI = (p, o, on, sig) => f(p, { onText: (u) => on(u.text), signal: sig, cache: false, effort: 'medium' }).then((r) => r.text);
    })
    .catch(() => {});
  claude
    .use('tts')
    .then((t) => {
      if (t) {
        TTS = { say: (s) => t.speak(s), stop: () => t.stop() };
        $('clis').hidden = false;
      }
    })
    .catch(() => {});
} else {
  if (/^https?:/.test(location.href))
    AI = async (p, o, on, sig) => {
      const r = await fetch('/api/asta', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(o),
        signal: sig,
      });
      if (!r.ok || !/text\/plain/.test(r.headers.get('content-type') || ''))
        throw {
          code: r.status === 429 ? 'rate_limited' : r.status === 404 || r.status === 501 || r.ok ? 'not_granted' : 'upstream_error',
        };
      const rd = r.body.getReader(),
        d = new TextDecoder();
      let s = '';
      for (;;) {
        const { done, value } = await rd.read();
        if (done) break;
        s += d.decode(value, { stream: true });
        on(s);
      }
      return s;
    };
  if ('speechSynthesis' in window) {
    TTS = {
      say: (s) =>
        new Promise((ok) => {
          const u = new SpeechSynthesisUtterance(s);
          u.onend = u.onerror = ok;
          speechSynthesis.cancel();
          speechSynthesis.speak(u);
        }),
      stop: () => speechSynthesis.cancel(),
    };
    $('clis').hidden = false;
  }
}
const squash = (s) => (s || '').replace(/\s+/g, ' ').trim(),
  shortT = (s) => {
    s = squash(s);
    if (s.length <= 44) return s;
    const c = s.slice(0, 44);
    return c.slice(0, c.lastIndexOf(' ')).replace(/[,.;:]$/, '') + '…';
  };
function where(el) {
  const pv = el.closest('#pv'),
    pl = el.closest('.plate');
  if (pv) {
    const b = el.closest('.blk'),
      h3 = b && b.querySelector('h3');
    return [INFO[view.id].name, LV3[view.lv] + ' view', h3 && h3 !== el ? squash(h3.textContent) : ''].filter(Boolean).join(', ');
  }
  if (pl) return `${INFO[pl.id].name}, on the home page`;
  const s = el.closest('section,footer'),
    h2 = s && s.querySelector('h2');
  return h2 ? squash(h2.textContent) + ' section' : 'Top of the page';
}
// which piece of information is under the pointer; design, controls and links return nothing
function info(t) {
  if (!t || !t.closest || t.closest('#ask,#stage,#card,#mini,#nav,#bar,#tour,.pull,.ctl')) return null;
  const out = (el, title, text, kind, box) => ({
    el,
    title: shortT(title),
    text: squash(text).slice(0, 600),
    kind,
    box: box || el,
    where: where(el),
  });
  const st = t.closest('.steps button'),
    wn = t.closest('.win');
  if (st || (wn && iso)) {
    const i = +(st || wn).dataset.i;
    if (i < 0) return out(wn, INFO[view.id].name, INFO[view.id].b.line, 'project', wn.querySelector('.face'));
    const [a, b] = layers(view.id, view.lv)[i];
    return out(st || wn, a, `${a}: ${b}`, 'layer', st || wn.querySelector('.face'));
  }
  if (t.closest('a,button,input,label')) return null;
  const sy = t.closest('[data-say]');
  if (sy) {
    const s = sy.dataset.say;
    return out(sy, s.split(':')[0], s, 'number');
  }
  if (t.id === 'ucv') {
    const f = uInfo(mx, my);
    return f ? { el: t, title: shortT(f.title), text: f.text, kind: 'skill', box: f.box, where: 'Skills section' } : null;
  }
  const tr = t.closest('tbody tr');
  if (tr) {
    const c = [...tr.children].map((e) => squash(e.textContent)),
      hd = [...tr.closest('table').querySelectorAll('thead th')].map((e) => squash(e.textContent));
    return out(tr, c[0], c.map((v, i) => (hd[i] ? `${hd[i]}: ${v}` : v)).join(', '), 'number');
  }
  const sk = t.closest('.stack span');
  if (sk) return out(sk, sk.textContent, `${squash(sk.textContent)}, used in ${INFO[view.id].name}`, 'skill');
  const el = t.closest('.case li,.next li,.why>div,.res li,.tags li,#sev li,.sdet p,.does li,.facts span,pre,h2,h3,h4,p,.key,dt,dd');
  if (!el || !squash(el.textContent)) return null;
  if (el.closest('svg')) return null;
  const b = el.querySelector('b,dt'),
    k = el.closest('.case')
      ? 'story'
      : el.closest('.next')
        ? 'next'
        : el.closest('.res')
          ? 'number'
          : el.closest('.tags,.scale')
            ? 'life'
            : /^H\d$/.test(el.tagName)
              ? 'head'
              : 'text';
  let tx = el.innerText;
  if (k === 'head') {
    const s = el.closest('.blk,.plate,section');
    if (s) tx = s.innerText;
  }
  const f1 = (k === 'life' && [...el.querySelectorAll('*')].find((e) => !e.children.length && squash(e.textContent))) || 0,
    ft = k === 'life' && [...el.childNodes].find((n) => n.nodeType === 3 && squash(n.data));
  return out(el, b ? b.textContent : ft ? ft.data : f1 ? f1.textContent : el.textContent, tx, k);
}
const QS = {
  layer: ['Explain it like I’m ten', 'Why is this part needed?', 'What happens before and after it?'],
  number: ['What does this number mean?', 'Is that good?', 'How was it measured?'],
  skill: ['What is it?', 'Where did he use it?', 'Why pick this one?'],
  story: ['Say it more simply', 'What if it goes wrong here?', 'Which part does this job?'],
  next: ['Why do this next?', 'What would it change?', 'How hard is it?'],
  life: ['What is this about?', 'How does it fit with his projects?'],
  head: ['Sum this up', 'What should I look at first?', 'Why does it matter?'],
  project: ['What is it, in one breath?', 'What was the hard part?', 'Who would use it?'],
  text: ['Say it more simply', 'Why does it matter?', 'Give me an example'],
};
const flat = (el) => {
  const r = el.getBoundingClientRect();
  return [Math.max(3, Math.min(w - 20, r.left - 6)), r.top - 6, Math.min(w - 3, Math.max(20, r.right + 6)), r.bottom + 6];
};
const mkBox = (c) => {
    const e = document.createElement('div');
    e.className = 'tagb ' + c;
    e.append(document.createElement('i'));
    document.body.append(e);
    return e;
  },
  hbox = mkBox('hov');
const place = (e, r, s) => {
  e.style.transform = `translate(${r[0]}px,${r[1]}px)`;
  e.style.width = r[2] - r[0] + 'px';
  e.style.height = r[3] - r[1] + 'px';
  if (s != null && e.firstChild.textContent !== s) e.firstChild.textContent = s;
  e.classList.toggle('low', r[3] > h - 46);
};
function power(on) {
  if (!on && TR) {
    endTour();
    return;
  }
  if (!!PW.on === !!on) return;
  PW.on = on ? 1 : 0;
  PW.t = performance.now();
  html.classList.toggle('power', !!on);
  $('mini').setAttribute('aria-pressed', !!on);
  PW.hov = null;
  if (on) {
    closeAsk();
    pet.said = 1;
    pet.sleep = 0;
    pet.wave = (last - t0) / 1000 + 1.1;
    $('aura').classList.remove('go');
    void $('aura').offsetWidth;
    $('aura').classList.add('go');
    hint(want || big ? 'Point at anything and click it.' : 'Tap anything you want to know about.', 5200);
    const cx = pet.x,
      cy = pet.y - 24 * pet.z,
      L = [];
    for (let i = 0; i < 420; i++) {
      const q = (i / 420) * 6.283,
        R = ((i % 3 ? 58 : 74) * pet.z) / 2 + Math.random() * 3;
      L.push([
        cx + Math.cos(q) * R,
        cy + Math.sin(q) * R * 0.98,
        1.3,
        0.95,
        clock + Math.random() * 0.16,
        clock + 0.42 + (i / 420) * 0.3,
        clock + 1.05 + Math.random() * 0.5,
        1,
      ]);
    }
    emit(L);
  } else {
    stopAsk();
    PW.tags.forEach((t) => t.b.remove());
    PW.tags = [];
    card.classList.remove('up');
    hint('Back to normal.', 1400);
    if (TTS) TTS.stop();
  }
}
function tagIt(o) {
  if (PW.busy) stopAsk();
  if (TR) endTour(1);
  const old = PW.tags.findIndex((t) => t.el === o.el && t.title === o.title);
  if (old >= 0) {
    PW.tags[old].b.remove();
    PW.tags.splice(old, 1);
    if (!PW.tags.length) card.classList.remove('up');
    else drawCard();
    return;
  }
  if (PW.tags.length > 2) PW.tags.shift().b.remove();
  o.b = mkBox('pin');
  PW.tags.push(o);
  PW.flash = performance.now();
  const r = flat(o.box),
    L = [],
    per = 2 * (r[2] - r[0] + r[3] - r[1]),
    n = Math.min(420, (per / 3) | 0);
  for (let i = 0; i < n; i++) {
    let d = (i / n) * per,
      x,
      y;
    const W = r[2] - r[0],
      H = r[3] - r[1];
    if (d < W) {
      x = d;
      y = 0;
    } else if ((d -= W) < H) {
      x = W;
      y = d;
    } else if ((d -= H) < W) {
      x = W - d;
      y = H;
    } else {
      x = 0;
      y = H - (d - W);
    }
    L.push([r[0] + x, r[1] + y, 1.4, 1, clock + Math.random() * 0.1, clock + 0.34 + (i / n) * 0.22, clock + 0.75 + Math.random() * 0.2]);
  }
  emit(L);
  const fresh = !card.classList.contains('up');
  cans.textContent = '';
  $('casked').textContent = '';
  $('cgo').replaceChildren();
  if (o.kind === 'layer' && iso) {
    const i = layers(view.id, view.lv).findIndex((x) => shortT(x[0]) === o.title);
    if (i >= 0) iso.pick(i, 1);
  }
  drawCard();
  if (fresh) putCard(r);
  card.classList.add('up');
  hint('', 0);
  $('hint').style.opacity = 0;
  if (big) setTimeout(() => cq.focus({ preventScroll: true }), 260);
}
function putCard(r) {
  if (!big) {
    card.style.cssText = '';
    return;
  }
  const W = 392,
    H = Math.min(card.offsetHeight || 300, h - 160),
    gap = 22;
  let x = r[2] + gap,
    y = r[1];
  if (x + W > w - 16) x = r[0] - gap - W;
  if (x < 16) {
    x = Math.max(16, Math.min(w - W - 16, (r[0] + r[2]) / 2 - W / 2));
    y = r[3] + gap + pet.z * 50;
    if (y + H > h - 16) y = Math.max(180, h - H - 20);
  }
  card.style.left = x + 'px';
  card.style.top = Math.max(80 + pet.z * 52, Math.min(h - Math.max(H, 330) - 16, y)) + 'px';
}
const chipsFor = (L) =>
  $('cqs').replaceChildren(
    ...L.map((s) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = s;
      b.onclick = () => {
        if (s !== 'Break it') return askCard(s);
        const t = PW.tags[PW.tags.length - 1],
          e = t.el.closest('[data-b]'),
          r = flat(t.box);
        untag();
        card.classList.remove('up');
        if (e) smash([e], (r[0] + r[2]) / 2, (r[1] + r[3]) / 2);
      };
      return b;
    }),
  );
function drawCard() {
  $('ctags').replaceChildren(
    ...PW.tags.map((t) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = t.title;
      b.setAttribute('aria-label', 'Remove ' + t.title);
      b.onclick = () => tagIt(t);
      return b;
    }),
  );
  const T = PW.tags,
    many = T.length > 1,
    q = many ? ['How do these connect?', 'Compare them simply', 'Which was harder to build?'] : QS[T[T.length - 1].kind];
  chipsFor(ext && !still && !many ? [...q, 'Break it'] : q);
  cq.placeholder = many ? 'Ask about these' : 'Ask about this';
  $('cadd').textContent = T.length < 3 ? 'Click something else to add it.' : '';
}
let ctl = null,
  wr = 0;
const stopAsk = () => {
  if (ctl) ctl.abort();
  ctl = null;
  PW.busy = 0;
  PW.seq++;
  clearInterval(wr);
  card.classList.remove('think');
};
const clean = (s) =>
  s
    .replace(/\n?\s*G?O?:?\s*$/, (m) => (/GO/.test(m) ? '' : m))
    .replace(/\n?\s*GO:[\s\S]*$/, '')
    .replace(/\*\*|^#+ /gm, '')
    .trim();
function goBtns(s) {
  const m = s.match(/GO:\s*(\w+)(?:\s+([012]))?/);
  if (!m) return [];
  const k = m[1];
  if (INFO[k]) {
    const l = m[2] == null ? view.lv : +m[2];
    return [
      [
        `Take me to ${INFO[k].name}, ${LV3[l]}`,
        () => {
          power(0);
          openProject(k, l);
        },
      ],
    ];
  }
  const S = {
    work: 'the projects',
    skills: 'his skills',
    about: 'his leadership timeline',
    certs: 'the certificates',
    contact: 'his contact details',
  };
  return S[k]
    ? [
        [
          `Take me to ${S[k]}`,
          () => {
            power(0);
            goto(k)();
          },
        ],
      ]
    : [];
}
// without an AI connection he looks the answer up in the same facts
function lookUp(q, tags, pid) {
  kb = kb || KB();
  const kind = kindOf(q, PW.hist);
  if (!tags.length) {
    if (kind === 'hello') return 'Hello. Ask me about any project, or click something on the page and I will explain it.';
    if (kind === 'thanks') return 'Glad it helped. Auto-SRE is a good place to go next.';
    if (kind === 'bye') return 'Goodbye, and thanks for looking around.';
  }
  // a ready answer that clearly matches beats loose facts
  const best = nearest(kb.faq, q + ' ' + tags.map((t) => t.title).join(' '), pid ? [pid] : [], 1)[0];
  if (best && best[0] > (tags.length ? 0.95 : 0.6)) return best[1][2];
  const kids = /\bten\b|simpl|breath|\bsum\b/.test(q.toLowerCase()),
    lv = view.lv,
    N = [];
  if (pid) {
    const i = INFO[pid];
    for (const l of DEEP[pid]) N.push(['why hard good proof different', l.replace(/^[^:]+: /, '')]);
    N.push([i.name, i.b.line], ['like', i.b.like], ['problem needed why matter', i.b.problem]);
    for (const a of kids || !lv ? [i.b.steps] : lv === 1 ? [i.i.does, i.p.why] : [PROL[pid], i.p.why]) N.push(...a);
    for (const u of USE[pid][1]) N.push([u[0], kids || lv < 2 ? u[1] : u[2]]);
  } else {
    kb = kb || KB();
    for (const k of ORDER) N.push([INFO[k].name, INFO[k].home]);
    for (const t in kb.tab) for (const l of kb.tab[t].split('\n').slice(1)) N.push([t, l]);
  }
  const stop =
      /^(what|this|that|does|with|about|these|them|simply|explain|more|like|here|have|from|they|part|happens|before|after|was|were)$/,
    W = [...new Set((q + ' ' + tags.map((t) => t.title + ' ' + t.text).join(' ')).toLowerCase().match(/[a-z0-9-]{4,}/g) || [])].filter(
      (x) => !stop.test(x),
    ),
    own = tags.map((t) => t.text).join(' ');
  const top = N.map(([t, s]) => {
    const l = (t + ' ' + s).toLowerCase();
    const n = W.reduce((n, x) => n + (l.includes(x) ? 1 : 0), 0);
    return [n < (tags.length ? 2 : 1) ? 0 : n / (5 + l.length / 90), s];
  })
    .filter((x) => x[0] > 0 && !own.includes(x[1]))
    .sort((a, b) => b[0] - a[0])
    .slice(0, tags.length ? 1 : 2)
    .map((x) => x[1]);
  if (tags.length)
    return [
      ...tags.map((t) => t.text.replace(/^[^:.]{2,40}: (?=[A-Z])/, tags.length > 1 ? t.title + ': ' : '').replace(/([^.!?])$/, '$1.')),
      ...top,
      ...(pid && kids ? [INFO[pid].b.like] : []),
    ]
      .join(' ')
      .slice(0, 700);
  return top.length ? top.join(' ') : 'I don’t have that written down. You can email Sujay at sujaykrishna111@gmail.com.';
}
// step 1: answers already given on this device, and facts that need no AI
const AC = (() => {
  let m = {};
  try {
    m = JSON.parse(localStorage.getItem('asta2') || '{}');
  } catch (e) {}
  return {
    get: (k) => m[k],
    set(k, v) {
      m[k] = v;
      const K = Object.keys(m);
      if (K.length > 60) delete m[K[0]];
      try {
        localStorage.setItem('asta2', JSON.stringify(m));
      } catch (e) {}
    },
  };
})();
const QUICK = [
  [
    /^(what('?s| is) )?(his |the )?(e-?mail|email address|mail id)\b|how (do|can) i (contact|reach|email)/,
    'The best way is email: sujaykrishna111@gmail.com. The Contact section can write the first draft with you.\nNEXT: Is he open to internships? | What should I look at first?\nGO: contact',
  ],
  [/linkedin/, 'He is on LinkedIn at linkedin.com/in/sujay-k-8990a941a.\nGO: contact'],
  [/^(what('?s| is) )?(his )?github|where.*(his |the )code\b/, 'All his code is at github.com/sk101-art.\nGO: work'],
  [/\bcgpa\b|\bgpa\b|marks|percentage/, 'That is on his resume. Email him and he can send it: sujaykrishna111@gmail.com.'],
];
const NMS = {
  skills: 'his skills',
  leadership: 'his posts and events',
  certificates: 'his certificates',
  contact: 'how to reach him',
};
// what he shows while he works depends on what was asked
const THINKS = {
  compare: 'Weighing one against the other',
  why: 'Finding the real reason',
  how: 'Putting the steps in order',
  proof: 'Checking the numbers',
  weak: 'Looking for the honest answer',
  hire: 'Picking the best evidence',
  choose: 'Choosing one for you',
  doubt: 'Testing your point',
  confused: 'Finding a simpler way to say it',
  more: 'Going one level deeper',
};
async function think(q, tags, pid, on, done, step = () => {}) {
  kb = kb || KB();
  const me = ++PW.seq,
    o = {
      q: q.slice(0, 400),
      tags: tags.map((t) => ({ title: t.title, text: t.text, where: t.where })),
      pid,
      lv: pid ? view.lv : 0,
      hist: PW.hist.slice(-6),
    };
  PW.busy = 1;
  PW.think = performance.now();
  ctl = new AbortController();
  const A = askText(kb, o),
    nm = (k) => (INFO[k] ? INFO[k].name : NMS[k]),
    key = [q.toLowerCase().replace(/[^a-z0-9 ]/g, ''), o.tags.map((t) => t.title).join('+'), pid || '', o.lv].join('~');
  let s = '',
    how = 'ai';
  if (tags.length) step(`Looking at ${tags.map((t) => t.title).join(' and ')}`);
  setTimeout(
    () => {
      if (me === PW.seq && PW.busy && A.notes.length) step(`Reading ${A.notes.map(nm).join(' and ')}`);
    },
    tags.length ? 650 : 50,
  );
  setTimeout(() => {
    if (me === PW.seq && PW.busy) step(THINKS[A.kind] || 'Choosing what matters');
  }, 2300);
  const quick = QUICK.find((x) => x[0].test(q.toLowerCase().trim())),
    old = AC.get(key);
  if (quick) {
    how = 'notes';
    s = quick[1];
    await new Promise((k) => setTimeout(k, 350));
  } else if (old) {
    s = old;
    await new Promise((k) => setTimeout(k, 500));
  } else if (AI)
    try {
      s = await AI(
        A.text,
        o,
        (t) => {
          if (me === PW.seq) {
            s = t;
            const v = vet(t, A.facts + ' ' + q, 0).text;
            if (v) on(v);
          }
        },
        ctl.signal,
      );
    } catch (e) {
      const c = e && e.code;
      if (me !== PW.seq || c === 'cancelled') return;
      if (/not_granted|disabled|not_declared|removed/.test(c || '')) AI = null;
      s = '';
      if (c === 'refused') {
        how = 'notes';
        s = 'I can’t answer that one. Ask me anything about Sujay’s work.';
      }
    }
  else await new Promise((k) => setTimeout(k, 600));
  if (me !== PW.seq) return;
  const v = vet(s, A.facts + ' ' + q + ' ' + (quick ? s : ''), 1);
  let t = v.text;
  if (t.length < 12) {
    t = lookUp(q, tags, pid);
    how = 'notes';
    s = t;
  } else if (how === 'ai' && !old && !v.cut && !o.hist.length) AC.set(key, s);
  PW.busy = 0;
  on(t);
  PW.hist.push({ q: o.q, a: t });
  if (PW.hist.length > 8) PW.hist.shift();
  $('cnote').textContent = how === 'ai' ? 'AI, checked against Sujay’s notes. It can still slip.' : 'Straight from Sujay’s notes.';
  done(s);
}
const follow = (s) =>
  ((s.match(/NEXT:\s*(.+)/) || [])[1] || '')
    .split('|')
    .map((x) => x.replace(/^[\s\d.)-]+/, '').trim())
    .filter((x) => x.length > 5 && x.length < 70)
    .slice(0, 3);
function askCard(q) {
  q = squash(q);
  if (!q || !PW.tags.length) return;
  stopAsk();
  cq.value = '';
  card.classList.add('think');
  cans.textContent = '';
  $('cstep').textContent = '';
  $('casked').textContent = q;
  $('cgo').replaceChildren();
  if (TTS) TTS.stop();
  let full = '',
    n = 0,
    fin = null;
  const pid = html.classList.contains('pv') ? view.id : (PW.tags.map((t) => t.el.closest('.plate')).find(Boolean) || {}).id,
    rg = document.createRange();
  // letters are written at a steady pace, each few of them landing from the lead arrow
  wr = setInterval(() => {
    if (n < full.length) {
      card.classList.remove('think');
      n = Math.min(full.length, n + Math.max(2, ((full.length - n) / 26) | 0));
      cans.textContent = full.slice(0, n);
      cans.scrollTop = 1e5;
      const tn = cans.firstChild;
      if (tn && ext && !still) {
        rg.setStart(tn, Math.max(0, n - 3));
        rg.setEnd(tn, n);
        const r = rg.getBoundingClientRect(),
          L = [];
        if (r.width)
          for (let i = 0; i < 9; i++)
            L.push([
              r.right + Math.random() * 26,
              r.top + Math.random() * r.height,
              1.05,
              0.95,
              clock,
              clock + 0.22 + Math.random() * 0.12,
              clock + 0.42 + Math.random() * 0.1,
              1,
            ]);
        emit(L);
      }
    } else if (fin != null) {
      clearInterval(wr);
      if (PW.tags.length < 2) {
        const f = follow(fin);
        if (f.length) chipsFor([...f, ...(ext && !still ? ['Break it'] : [])]);
      }
      $('cgo').replaceChildren(
        ...goBtns(fin).map(([t, f]) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'btn';
          b.textContent = t;
          b.onclick = f;
          return b;
        }),
      );
    }
  }, 32);
  think(
    q,
    PW.tags,
    pid,
    (t) => (full = t),
    (s) => {
      fin = s;
      card.classList.remove('think');
    },
    (m) => {
      $('cstep').textContent = m;
    },
  );
}
$('cf').onsubmit = (e) => {
  e.preventDefault();
  askCard(cq.value);
};
$('coff').onclick = () => power(0);
$('clis').onclick = () => {
  const s = cans.textContent;
  if (TTS && s) TTS.say(s).catch(() => {});
};
// while powered, a click on information tags it; links and buttons keep working
const sel = () => {
  const s = getSelection(),
    t = squash(String(s));
  if (t.length < 3 || t.length > 500 || !s.rangeCount) return null;
  const n = s.getRangeAt(0).commonAncestorContainer,
    el = n.nodeType === 1 ? n : n.parentElement;
  if (!el || el.closest('#card,#ask,#nav,#stage')) return null;
  return { el, title: shortT(t), text: t, kind: 'text', box: s.getRangeAt(0).cloneRange(), where: where(el) };
};
document.addEventListener(
  'pointerdown',
  (e) => {
    if (PW.on && e.target.closest && e.target.closest('.nd,.win') && info(e.target)) e.stopPropagation();
  },
  true,
);
document.addEventListener(
  'click',
  (e) => {
    if (!PW.on) return;
    const s = e.target.closest && e.target.closest('#card,#mini,#nav,#ask,#tour') ? null : sel(),
      o = s || info(e.target);
    if (!o) return;
    e.stopPropagation();
    e.preventDefault();
    if (s) getSelection().removeAllRanges();
    tagIt(o);
  },
  true,
);
addEventListener('hashchange', () => {
  if (PW.on) {
    PW.tags.forEach((t) => t.b.remove());
    PW.tags = [];
    stopAsk();
    card.classList.remove('up');
  }
});
function tickPower(dt, now) {
  PW.k += ((PW.on ? 1 : 0) - PW.k) * Math.min(1, dt * (PW.on ? 5 : 3.5));
  const z = pet.z,
    au = $('aura');
  au.style.transform = `translate(${pet.x}px,${pet.y - 26 * z}px)`;
  au.style.opacity = PW.k < 0.01 ? 0 : PW.k * (PW.busy ? 1 : 0.72 + Math.sin(now * 0.003) * 0.14);
  if (!PW.on) return;
  if (iso && PW.tags.length) {
    iso.auto = 0;
    iso.user = now;
  }
  if (big && PW.tags.length) {
    const b = card.offsetTop + card.offsetHeight - h + 12;
    if (b > 0) card.style.top = Math.max(78, card.offsetTop - b) + 'px';
  }
  for (let i = PW.tags.length; i--;) {
    const t = PW.tags[i];
    if (t.el.isConnected) place(t.b, flat(t.box), t.title);
    else {
      t.b.remove();
      PW.tags.splice(i, 1);
      PW.tags.length ? drawCard() : card.classList.remove('up');
    }
  }
  const lt = PW.tags[PW.tags.length - 1];
  PW.r = lt ? flat(lt.box) : null;
  PW.tags.forEach((t) => t.b.classList.toggle('scan', !!PW.busy));
  let o = null;
  if (want && !TR && !pet.drag && !(getSelection() + '').length) {
    const e = document.elementFromPoint(mx, my);
    if (e !== PW.over || now - (PW.ot || 0) > 250) {
      PW.over = e;
      PW.ot = now;
      PW.hov = info(e);
    }
    o = PW.hov;
    if (o && (!o.el.isConnected || PW.tags.some((t) => t.el === o.el && t.title === o.title))) o = null;
  }
  hbox.classList.toggle('up', !!o);
  if (o) {
    place(hbox, flat(o.box), 'Ask about “' + o.title + '”');
    html.classList.add('canask');
  } else html.classList.remove('canask');
  PW.aim = o ? flat(o.box) : null;
  if (PW.busy && lt && now - (PW.em || 0) > 70 && PW.r[3] > 0 && PW.r[1] < h) {
    PW.em = now;
    const r = PW.r,
      L = [],
      yy = (now / 900) % 1,
      y = r[1] + (r[3] - r[1]) * yy;
    for (let i = 0; i < 34; i++)
      L.push([
        r[0] + Math.random() * (r[2] - r[0]),
        y + (Math.random() - 0.5) * 5,
        1.15,
        1,
        clock,
        clock + 0.3 + Math.random() * 0.1,
        clock + 0.46 + Math.random() * 0.2,
      ]);
    emit(L);
  }
}
