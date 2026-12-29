// ---------- Asta the operator: things he does on the page, all worked out here, without asking the AI ----------
const make = (tag, cls, inner = '') => {
    const e = document.createElement(tag);
    e.className = cls;
    e.innerHTML = inner;
    return e;
  },
  pickP = (s) => Object.keys(PN).filter((k) => PN[k].test(s) || s.includes(INFO[k].name.toLowerCase())),
  panes = () => document.querySelector('.pane.up');
// ---------- his bigger windows ----------
function openPane(e) {
  closeAsk();
  closeCard();
  if (TR) endTour();
  const was = panes();
  if (was && was !== e) was.classList.remove('up');
  const fresh = !e.classList.contains('up');
  e.classList.add('up');
  $('hint').style.opacity = 0;
  if (fresh) forge(e);
}
function closePane() {
  const e = panes();
  if (!e) return;
  unforge(e);
  e.classList.remove('up');
}
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closePane();
  // a slash opens the question window from anywhere
  if (e.key === '/' && live && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName)) {
    e.preventDefault();
    openAsk();
  }
});
addEventListener('hashchange', closePane);

// ---------- proof: a flight through the evidence ----------
const PROOF = () => [
  [inPv('autosre', 1), '#pv .res', 'First proof: Auto-SRE. It named the right service and the right fix in 18 of 18 test incidents, and blocked all 6 destructive plans.'],
  [inPv('hermes', 1), '#pv .res', 'Second: HERMES. It ran on 31 real repositories, and one check stopped an update that would have broken 104 tests.'],
  [inPv('daemon', 1), '#pv .res', 'Third, and the hardest to fake: Daemon Hour. More than 200 people used it live on the day, in 25 teams.'],
  [home('contact'), 'footer .m', 'That is the evidence. He is a student until 2028 with no job history yet, so judge him on these. His email is right here.'],
];

// ---------- compare: two projects side by side ----------
const VS = make('div', 'pane'),
  vs = ['autosre', 'hermes'];
VS.id = 'versus';
VS.setAttribute('role', 'dialog');
VS.setAttribute('aria-label', 'Compare two projects');
function drawVs() {
  const side = (k, n) => {
      const i = INFO[k];
      return `<div class="vcol"><label class="hid" for="vs${n}">Project ${n + 1}</label><select id="vs${n}" data-n="${n}">${ORDER.map((o) => `<option value="${o}"${o === k ? ' selected' : ''}>${INFO[o].name}</option>`).join('')}</select><p class="vtag">${i.tag}</p><p class="vnum">${i.i.res[0][0]}</p><p class="vsay">${i.i.res[0][1]}</p><h4>The problem</h4><p>${i.b.problem}</p><h4>The choice that mattered</h4><p>${i.p.why[0][0]}. ${i.p.why[0][1]}</p><button type="button" class="btn ghost" data-go="${k}">Open ${i.name}</button></div>`;
    },
    // "React 19" and "React" are the same tool
    base = (t) => t.toLowerCase().replace(/[\s\d.]+$/, ''),
    both = INFO[vs[0]].i.stack.filter((t) => INFO[vs[1]].i.stack.some((x) => base(x) === base(t)));
  VS.innerHTML = `<div class="phead"><h3>Side by side</h3><button type="button" data-shut>Close</button></div><div class="vgrid">${side(vs[0], 0)}${side(vs[1], 1)}</div><p class="vboth">${both.length ? 'Built with in both: ' + both.join(', ') + '.' : 'They share no tools at all: two different kinds of problem.'}</p>`;
}
function versus(a, b) {
  if (a) vs[0] = a;
  if (b) vs[1] = b;
  if (vs[0] === vs[1]) vs[1] = ORDER.find((k) => k !== vs[0]);
  drawVs();
  openPane(VS);
}
VS.onchange = (e) => {
  const n = +e.target.dataset.n;
  vs[n] = e.target.value;
  if (vs[0] === vs[1]) vs[1 - n] = ORDER.find((k) => k !== vs[n]);
  drawVs();
  $('vs' + n).focus();
  if (canAct()) {
    pointAt(VS, 0.6);
    finishWith(VS.querySelectorAll('.vcol')[n]);
  }
};
VS.onclick = (e) => {
  const k = e.target.dataset.go;
  if (e.target.dataset.shut != null) closePane();
  if (k) {
    closePane();
    openProject(k);
  }
};

// lights chosen skills on the map and dims the rest
let litT = 0;
function lightSkills(L) {
  closePane();
  closeAsk();
  closeCard();
  goto('uni')();
  UN.want = new Set(L);
  uGo(-1);
  clearTimeout(litT);
  litT = setTimeout(() => (UN.want = null), 30000);
  setTimeout(() => {
    pet.rings = [[-1, (last - t0) / 1000, 0.8, 120]];
    hint(L.length > 1 ? `${L.length} of them, lit up. The rest are resting.` : 'There it is.', 5000);
  }, 1500);
}
document.body.append(VS);

// ---------- X-ray: his beam burns through a screenshot to the architecture behind it ----------
document.querySelectorAll('.plate').forEach((pl) => {
  const x = make('span', 'xray', `<b>${INFO[pl.id].name}, inside</b><span class="xl">${PROL[pl.id].map(([t, d]) => `<span><b>${esc(t)}</b><i>${esc(d)}</i></span>`).join('')}</span>`);
  x.setAttribute('aria-hidden', 'true');
  pl.querySelector('.slab').append(x, make('span', 'xh', 'Hold to X-ray'));
  const b = make('button', 'xr', 'X-ray');
  b.type = 'button';
  b.setAttribute('aria-pressed', 'false');
  b.onclick = () => {
    const on = !x.classList.contains('full');
    x.classList.toggle('full', on);
    x.setAttribute('aria-hidden', !on);
    b.setAttribute('aria-pressed', on);
    if (on) burn(pl.querySelector('.slab'), 0.9);
  };
  pl.querySelector('.l').append(b);
});
const XR = { el: null, t: 0, on: 0, skip: 0, sx: 0, sy: 0 };
function burn(slab, s) {
  if (!canAct()) return;
  play({
    step(t) {
      const b = slab.getBoundingClientRect();
      if (s ? t > s : !XR.on) return null;
      return { at: beside(b, s ? mid(b)[1] : my), aim: s ? mid(b) : [mx, my] };
    },
  });
}
addEventListener('pointerdown', (e) => {
  const s = !PW.on && e.pointerType === 'mouse' && e.button === 0 && e.target.closest && e.target.closest('.slab');
  XR.skip = 0;
  if (s) Object.assign(XR, { el: s, t: performance.now(), sx: e.clientX, sy: e.clientY });
});
addEventListener('dragstart', (e) => e.target.closest && e.target.closest('.slab') && e.preventDefault());
const xrOff = () => {
  if (XR.on) {
    XR.skip = 1;
    XR.el.querySelector('.xray').classList.remove('look');
  }
  XR.on = 0;
  XR.el = null;
};
addEventListener('pointerup', xrOff);
addEventListener('pointercancel', xrOff);
addEventListener('blur', xrOff);

// ---------- going into a project: his chest opens the way ----------
document.addEventListener(
  'click',
  (e) => {
    const t = e.target.closest ? e.target : document.body;
    if (XR.skip && t.closest('.slab')) {
      XR.skip = 0;
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    if (OV.skip && t.closest('#mini')) {
      OV.skip = 0;
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    const a = !PW.on && t.closest('.plate .l a[href^="#project-"]');
    if (!a || !canAct() || e.ctrlKey || e.metaKey || e.shiftKey || ACT.s) return;
    e.preventDefault();
    const r = a.closest('.plate').querySelector('.slab').getBoundingClientRect(),
      c = [mid(r)[0], Math.max(80, Math.min(h - 60, mid(r)[1]))];
    chestShot([r.left, r.top, r.right, r.bottom], () => {
      const g = make('div', 'gate');
      g.style.left = c[0] + 'px';
      g.style.top = c[1] + 'px';
      document.body.append(g);
      setTimeout(() => (location.hash = a.hash), 260);
      setTimeout(() => g.remove(), 900);
    });
  },
  true,
);

// ---------- sending the letter: it folds into him, and he fires it into the sky ----------
$('lsend').addEventListener('click', (e) => {
  if (!canAct() || ACT.s) return;
  e.preventDefault();
  const href = $('lsend').href,
    pl = document.querySelector('.plq'),
    b = pl.getBoundingClientRect(),
    at = beside(b, mid(b)[1]),
    up = [at[0] > w / 2 ? -80 : w + 80, -160];
  let sent = 0,
    gone = 0;
  const post = () => {
    if (!sent) location.href = href;
    sent = 1;
  };
  play({
    step(t, dt, now, T) {
      const p = pet;
      if (t > 1.9) return null;
      if (t > 0.35 && !gone) {
        gone = 1;
        unforge(pl);
        pl.classList.add('away');
      }
      p.charge = t < 1 ? Math.min(1, t / 0.9) : toward(p.charge, 0, dt * 20);
      p.blast = t > 1 && t < 1.55 ? toward(p.blast, 1, dt * 26) : toward(p.blast, 0, dt * 10);
      if (t > 1.05 && !p.shot_) {
        p.shot_ = 1;
        p.rings = [[-1, T, 0.5, 50]];
        const L = [];
        for (let i = 0; i < 260; i++) {
          const s = clock + Math.random() * 0.4;
          L.push([up[0] + (Math.random() - 0.5) * 120, up[1] + (Math.random() - 0.5) * 90, 2, 1, s, s + 0.45, s + 0.46, 1, 2]);
        }
        emit(L);
      }
      return { at, aim: t < 0.9 ? mid(b) : up };
    },
    end() {
      Object.assign(pet, { charge: 0, blast: 0, shot_: 0 });
      pl.classList.remove('away');
      post();
    },
  });
});

// ---------- overload: hold him, aim, let go. Whatever the chest beam crosses breaks, and he builds it again ----------
const OV = { t: 0, on: 0, k: 0, skip: 0, aim: null };
const inSight = () =>
  [...document.querySelectorAll('main [data-b].on,#pv [data-b].on,footer [data-b].on')].filter((e) => {
    const r = e.getBoundingClientRect();
    return r.width && r.bottom > 70 && r.top < h && !e.pc_ && !e.parentElement.closest('[data-b].on');
  });
// the pieces a beam from a to b passes through, or that stand close to where it lands
function inPath(a, b) {
  const far = Math.hypot(b[0] - a[0], b[1] - a[1]),
    n = Math.max(2, Math.ceil(far / 14)),
    gap = (r, x, y) => Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
  return inSight().filter((e) => {
    const r = e.getBoundingClientRect();
    if (gap(r, b[0], b[1]) < (big ? 90 : 50)) return true;
    for (let i = 0; i < n; i++) if (gap(r, a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n) < 22) return true;
    return false;
  });
}
// with nobody aiming, he picks the biggest thing in sight that is not right behind him
function mark() {
  let best = null,
    top = 0;
  for (const e of inSight()) {
    const r = e.getBoundingClientRect(),
      y0 = Math.max(80, r.top),
      y1 = Math.min(h - 20, r.bottom),
      m = [(Math.max(0, r.left) + Math.min(w, r.right)) / 2, (y0 + y1) / 2],
      v = (Math.min(w, r.right) - Math.max(0, r.left)) * Math.max(0, y1 - y0) * (Math.hypot(m[0] - pet.x, m[1] - pet.y) < 120 ? 0.2 : 1);
    if (v > top) {
      top = v;
      best = m;
    }
  }
  return best || [w / 2, h * 0.42];
}
function overload(auto) {
  if (!canAct()) return;
  let t1 = 0,
    ph = 0,
    hit = 0,
    c = mark();
  const at = auto ? beside({ left: c[0] - 60, right: c[0] + 60, top: c[1] - 60, bottom: c[1] + 60 }, c[1]) : [pet.x, pet.y];
  OV.on = auto ? 0 : 1;
  OV.aim = null;
  if (!auto) hint('Aim me, then let go.', 2600);
  play({
    step(t, dt, now, T) {
      const p = pet;
      t1 += dt;
      if (!ph) {
        if (OV.aim) c = OV.aim;
        OV.k = p.charge = Math.min(1, t1 / 1.1);
        p.dim = toward(p.dim || 0, LITE.on ? 0.14 : 0.6, dt * 3);
        if (now - TALK.em > 45) {
          TALK.em = now;
          drain([0, h * 0.2, w, h], big ? 16 : 8, 0.05);
        }
        if (auto ? t1 > 1.25 : !OV.on) {
          // let go too early: the power just fades
          if (OV.k < 0.55) return null;
          ph = 1;
          t1 = 0;
          p.rings = [[-1, T, 0.6, 90], [1, T + 0.05, 0.9, 200], [1, T + 0.18, 1.1, 300]];
        }
      } else {
        p.charge = toward(p.charge, 0, dt * 18);
        p.blast = toward(p.blast, t1 < 0.6 ? 1 : 0, dt * (t1 < 0.6 ? 28 : 10));
        p.dim = toward(p.dim, 0, dt * 4);
        if (t1 > 0.09 && !hit) {
          hit = 1;
          const L = inPath(srcAt(2), c);
          if (L.length) {
            smash(L, c[0], c[1]);
            hint('I broke it, so I fix it.', 3000);
          }
        }
        if (t1 > 1.05) return null;
      }
      return { at, aim: c };
    },
    end() {
      Object.assign(pet, { charge: 0, blast: 0, dim: 0 });
      OV.on = OV.k = 0;
      OV.aim = null;
    },
  });
}
$('mini').addEventListener('pointerdown', () => {
  OV.t = performance.now();
  OV.skip = 0;
});
for (const n of ['pointerup', 'pointercancel'])
  $('mini').addEventListener(n, () => {
    OV.t = 0;
    if (OV.on) OV.skip = 1;
    OV.on = 0;
  });
$('mini').addEventListener('contextmenu', (e) => e.preventDefault());

// ---------- voice: talk to him, and he answers aloud with his chest light following the words ----------
const EAR = window.SpeechRecognition || window.webkitSpeechRecognition,
  mic = $('mic');
let spoken = 0;
if (!EAR) mic.remove();
else
  mic.onclick = () => {
    if (mic.rec) return mic.rec.stop();
    const r = (mic.rec = new EAR()),
      q = $('q'),
      was = q.placeholder;
    r.lang = navigator.language || 'en-IN';
    r.interimResults = true;
    mic.setAttribute('aria-pressed', 'true');
    q.placeholder = 'Listening…';
    let s = '';
    r.onresult = (e) => (q.value = s = [...e.results].map((x) => x[0].transcript).join(' '));
    r.onerror = (e) => hint(/not-allowed|service/.test(e.error) ? 'I can’t hear you. The microphone is blocked for this site.' : 'I didn’t catch that. Try again?', 4000);
    r.onend = () => {
      mic.rec = null;
      mic.setAttribute('aria-pressed', 'false');
      q.placeholder = was;
      if (s.trim()) {
        spoken = 1;
        q.value = '';
        answer(s);
      }
    };
    try {
      r.start();
    } catch (e) {
      r.onend();
    }
  };
// called when an answer has been fully written
function sayAloud(s) {
  if (!spoken || !('speechSynthesis' in window)) return;
  spoken = 0;
  const u = new SpeechSynthesisUtterance(s);
  u.onstart = () => (pet.talks = 1);
  u.onboundary = () => (pet.beat = 1);
  u.onend = u.onerror = () => (pet.talks = 0);
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

// ---------- he notices ----------
const NOTE = { el: null, t: 0, n: 0, ck: 0, met: 0, said: new Set() },
  offer = (say, run, ms = 9000) => {
    pet.offer = { run, till: performance.now() + ms };
    hint(say, ms);
  };
let spot = '',
  guest = '';
try {
  spot = localStorage.getItem('spot') || '';
} catch (e) {}
// a link made for one reader, such as ?for=Acme, is greeted by name
try {
  guest = (new URLSearchParams(location.search).get('for') || '').replace(/[^\p{L}\p{M}\p{N} .&’'-]/gu, '').trim().slice(0, 18);
} catch (e) {}
function welcome() {
  const hr = new Date().getHours(),
    hi = hr < 5 ? 'Still up? ' : hr < 12 ? 'Good morning. ' : hr < 17 ? 'Good afternoon. ' : 'Good evening. ';
  if (guest) {
    $('ask').classList.add('up');
    $('stage').classList.add('up');
    who = 0;
    const c = $('cast');
    setForm({ el: c, pts: words(guest, c.clientWidth, c.clientHeight || h * 0.4) });
    const buttons = [
      ['Show me proof he can ship', () => tour(PROOF())],
      ['Look around', closeAsk],
    ];
    const W = writer($('said'), () => {
      $('go').replaceChildren(
        ...buttons.map(([t, f], i) => {
          const b = make('button', 'btn' + (i ? ' ghost' : ''), t);
          b.type = 'button';
          b.onclick = () => {
            closeAsk();
            f();
          };
          return b;
        }),
      );
      finishWith($('go'));
    });
    W.set(`${hi}This visit is for ${guest}. I’m Asta, and I can show you what Sujay has built.`);
    W.end();
    return;
  }
  const name = spot.startsWith('project-') ? (INFO[spot.slice(8)] || {}).name : { skills: 'his skills', about: 'his leadership', certs: 'the certificates', contact: 'the letter desk' }[spot];
  if (name && !location.hash && scrollY < 80) offer(`${hi}Last time you stopped at ${name}. Click me to go back there.`, () => (spot.startsWith('project-') ? openProject(spot.slice(8)) : goto(spot)()));
}
function tickOps(dt, now) {
  const p = pet;
  if (p.talks || p.beat > 0.01) p.beat = Math.max(p.talks ? 0.25 : 0, (p.beat || 0) - dt * 4);
  // a long press on a screenshot turns the X-ray on
  if (XR.el && !XR.on && now - XR.t > 320 && Math.hypot(mx - XR.sx, my - XR.sy) < 40) {
    XR.on = 1;
    XR.el.querySelector('.xray').classList.add('look');
    burn(XR.el, 0);
  }
  if (XR.on) {
    const b = XR.el.querySelector('.shot').getBoundingClientRect(),
      s = XR.el.querySelector('.xray').style;
    s.setProperty('--mx', mx - b.left + 'px');
    s.setProperty('--my', my - b.top + 'px');
  }
  if (OV.t && !OV.on && !p.drag && !ACT.s && now - OV.t > 420) overload(0);
  if (OV.on && p.drag) play(null);
  if (!WK.tip && now - t0 > (SOLID + 0.4) * 1000) {
    WK.tip = 1;
    showTips();
  }
  if (p.ready && !NOTE.met) {
    NOTE.met = 1;
    if (!TR) welcome();
  }
  if (now - NOTE.ck < 700) return;
  NOTE.ck = now;
  const at = html.classList.contains('pv') ? 'project-' + view.id : (document.querySelector('#menu a.at') || { hash: '' }).hash.slice(1);
  if (at && at !== 'work') {
    try {
      localStorage.setItem('spot', at);
    } catch (e) {}
  }
  // someone reading the same thing for a while is offered a hand, three times at most
  const calm_ = !PW.on && !TR && !panes() && !ACT.s && !$('ask').classList.contains('up') && NOTE.n < 3 && now - lastMove < 40000,
    o = calm_ && (html.classList.contains('pv') || at) && info(document.elementFromPoint(w * 0.36, h * 0.46));
  if (!o || o.el !== NOTE.el || now - (p.scrolled || 0) < 900) {
    NOTE.el = o ? o.el : null;
    NOTE.t = now;
  } else if (now - NOTE.t > 15000 && !NOTE.said.has(o.title)) {
    NOTE.said.add(o.title);
    NOTE.n++;
    offer(`Shall I explain “${o.title}”? Click me.`, () => {
      power(1);
      tagIt(o);
    });
  }
}
// ---------- where he may stand without covering anything ----------
const ROOM = { t: -1e9, at: null, key: '' };
function roomy(at) {
  const z = pet.z,
    now = performance.now();
  if (at[2] === 2 || still) return at;
  if (now - ROOM.t < 500 && ROOM.at) return ROOM.at;
  ROOM.t = now;
  const R = [];
  for (const e of document.querySelectorAll('.slab.on,.on:is(p,h2,h3,li,a,button,div.txt,table,pre,canvas),.on :is(p,h3,h4,a,button,li,b),#nav a,#nav button')) {
    if (e.closest('#card,#ask,.pane,#tour') || e.id === 'ucv') continue;
    const q = e.getBoundingClientRect();
    if (q.width && q.bottom > 0 && q.top < h) R.push(q);
  }
  // how many square pixels of content his body would hide
  const hides = (x, y) => {
    const l = x - z * 13,
      r = x + z * 13,
      t = y - z * GUIDE.height,
      b = y - 3;
    return R.reduce((s, q) => s + Math.max(0, Math.min(r, q.right) - Math.max(l, q.left)) * Math.max(0, Math.min(b, q.bottom) - Math.max(t, q.top)), 0);
  };
  // staying put beats a slightly better place, so he does not wander
  const was = ROOM.at,
    cost = (x, y) => hides(x, y) + Math.hypot(x - at[0], y - at[1]) * 0.4 + (was ? Math.hypot(x - was[0], y - was[1]) * 0.6 : 0);
  let best = [at[0], at[1]],
    bc = cost(at[0], at[1]);
  for (let y = Math.max(GUIDE.height * z + 84, h * 0.4); y <= h - 12; y += Math.max(40, (h * 0.6 - 12) / 6))
    for (let x = z * 15; x <= w - z * 15; x += Math.max(34, (w - z * 30) / 16)) {
      const c = cost(x, y);
      if (c < bc) {
        bc = c;
        best = [x, y];
      }
    }
  return (ROOM.at = best);
}

// ---------- orders he understands without the AI ----------
function operate(s, raw) {
  const P = pickP(s);
  if (/(proof|evidence|prove).*(ship|build|deliver|real)|^show me (the )?(proof|evidence)/.test(s)) return closeAsk(), tour(PROOF()), true;
  if (/^compare two/.test(s)) return versus(), true;
  if (P.length === 2 && /compare|\bvs\b|versus|side by side/.test(s)) return versus(P[0], P[1]), true;
  if (/skills?|tools?|stack/.test(s) && P.length === 1 && /light|show|highlight|which|what/.test(s)) {
    const L = UNI.filter((u) => u.s > 0).flatMap((u) => u.k.filter((k) => usedIn(k).includes(INFO[P[0]].name)));
    if (L.length) return lightSkills(L), true;
  }
  const one = s.match(/^(?:light up|highlight|show me|find)\s+(?:his\s+)?(.{1,30}?)(?: skills?)?[.!?]*$/),
    k = one && UNI.filter((u) => u.s).flatMap((u) => u.k).find((x) => x.toLowerCase() === one[1]);
  if (k) return lightSkills([k]), true;
  if (/^(snap|snap your fingers)[.!]*$/.test(s)) return snap(), true;
  if (/^(overload|full power|power up|show me your power)[.!]*$/.test(s)) return closeAsk(), overload(1), true;
  if (/x-?ray/.test(s)) {
    const id = P[0] || 'autosre';
    closeAsk();
    if (html.classList.contains('pv')) leave();
    $(id).scrollIntoView({ block: 'center', behavior: 'instant' });
    setTimeout(() => {
      const b = $(id).querySelector('.xr');
      if (b.getAttribute('aria-pressed') !== 'true') b.click();
    }, 900);
    return true;
  }
  if (/^(write|draft|start).*(letter|email|mail)/.test(s)) {
    goto('contact')();
    setTimeout(() => $('lm').focus({ preventScroll: true }), 900);
    return true;
  }
  return false;
}
// half of what is on screen, chosen at random, turns to dust. He puts it back
function snap() {
  closeAsk();
  closeCard();
  const E = inSight(),
    half = E.sort(() => Math.random() - 0.5).slice(0, Math.ceil(E.length / 2));
  if (!half.length || !canAct()) return;
  hint('Perfectly balanced. Don’t worry, I’ll fix it.', 4200);
  chestShot([w / 2 - 60, h / 2 - 60, w / 2 + 60, h / 2 + 60], () => smash(half, w / 2, h / 2));
}

// the AI may suggest one action on a line of its own. Only these are allowed, and only as a button
function doBtns(s) {
  const m = s.match(/^\s*DO:\s*(\w+)\s*(.*)$/m);
  if (!m) return [];
  const a = m[2].trim(),
    P = a.split(/[\s,]+/).filter((k) => INFO[k]),
    known = UNI.filter((u) => u.s).flatMap((u) => u.k),
    L = a.split(',').map((x) => known.find((k) => k.toLowerCase() === x.trim().toLowerCase())).filter(Boolean);
  const all = {
    lights: () => [/dark/.test(a) ? 'Turn the lights off' : 'Turn the lights on', () => lights(/dark/.test(a) ? 0 : 1)],
    compare: () => P.length > 1 && P[0] !== P[1] && [`Put ${INFO[P[0]].name} and ${INFO[P[1]].name} side by side`, () => versus(P[0], P[1])],
    skills: () => L.length && [`Light up ${L.slice(0, 3).join(', ')}${L.length > 3 ? ' and more' : ''}`, () => lightSkills(L)],
    proof: () => ['Fly me through the proof', () => tour(PROOF())],
    letter: () => ['Write to him', () => operate('write a letter', '')],
  };
  const b = Object.hasOwn(all, m[1]) && all[m[1]]();
  return b ? [b] : [];
}
const goBtns = (s) =>
  [...doBtns(s), ...placeBtns(s)].map(([t, f]) => [
    t,
    () => {
      closeCard();
      f();
    },
  ]);

// ---------- small courtesies ----------
const title_ = document.title;
document.addEventListener('visibilitychange', () => (document.title = document.hidden ? 'Asta is holding your place' : title_));
// a tired battery or a slow machine gets half the grains
if (navigator.getBattery)
  navigator
    .getBattery()
    .then((b) => {
      const f = () => (LOW.bat = !b.charging && b.level < 0.2 ? 1 : 0);
      f();
      b.onlevelchange = b.onchargingchange = f;
    })
    .catch(() => {});
document.querySelectorAll('#proof button').forEach((b) => (b.onclick = () => openProject(b.dataset.k)));
