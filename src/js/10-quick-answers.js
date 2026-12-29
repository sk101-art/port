// ---------- what Mini knows ----------
const goto = (id) => () => {
    closeAsk();
    if (html.classList.contains('pv')) {
      leave();
      try {
        history.replaceState(null, '', '#' + id);
      } catch (e) {}
    }
    $(id).scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
  },
  P = (k) => PROJECTS.find((p) => p[0] === k);
const pj = (k, say) => ({
  icon: k,
  say,
  go: [
    ['Explain it', () => openProject(k)],
    ['Open it', P(k)[5]],
  ],
});
const KNOW = [
  [
    /asta|your name|who are you|suit|hero/,
    {
      word: 'ASTA',
      say: `I’m Asta. ${GUIDE.hello} 24 agents follow my lead. Click me to power me up, then click anything on the page and ask.`,
      go: [['See his projects', () => openProject('autosre')]],
    },
  ],
  [
    /who|about (him|sujay|you)|introduce|^sujay|^hi\b|hello|hey/,
    {
      who: 1,
      say: 'Sujay K. B.E. Computer Science at New Horizon College of Engineering, Bengaluru, 2024–2028. He builds AI agents, forecasting models and web apps.',
      go: [['See his projects', () => openProject('autosre')]],
    },
  ],
  [
    /sre|incident|debate|hackathon|sandbox/,
    pj(
      'autosre',
      'Auto-SRE. Four agents argue over why a server broke, then test the fix in a sandbox. 18 of 18 test incidents right, 6 of 6 destructive plans blocked. Sujay built all of it.',
    ),
  ],
  [
    /hermes|package|security|vulnerab/,
    pj(
      'hermes',
      'HERMES. It fixes unsafe packages and proves each fix. Run on 31 real repositories, it caught one update that would have broken 104 tests.',
    ),
  ],
  [
    /forex|fx|currency|forecast|trading|market/,
    pj(
      'forex',
      'FX Move Forecast. It predicts a range for how far a currency could move. The range held 90% of the time over 4,081 event hours.',
    ),
  ],
  [
    /daemon|platform|200/,
    pj('daemon', 'Daemon Hour. The live platform behind a college tech event, used by more than 200 people in 25 teams on the day.'),
  ],
  [
    /civic|road|pothole/,
    pj('civicpulse', 'CivicPulse. Road damage and repairs, with evidence signed on the phone that took it. 686 tests passing.'),
  ],
  [
    /project|work|built|portfolio|best/,
    {
      word: 'NEW',
      say: 'His latest projects: Auto-SRE, HERMES, FX Move Forecast, Daemon Hour and CivicPulse. Name one, or open Projects and pick how deep you want to go.',
      go: [['Open Projects', () => openProject('autosre')]],
    },
  ],
  [
    /skill|stack|language|tech|know|python/,
    {
      word: '24',
      say: 'The 24 cursors that built this page are named after what he builds with: ' + AGENTS.slice(0, 8).join(', ') + ' and more.',
      go: [
        ['See the skill map', goto('skills')],
        ['Call the agents', () => order('call')],
      ],
    },
  ],
  [
    /club|lead|president|college|stem|mad/,
    {
      word: 'MAD',
      say: 'He is President of the Mobile App Development Club for 2026–27, was its Secretary in 2025–26, and led the STEM Club in 2024–25. Before that he was School Captain in class 10.',
      go: [['See the timeline', goto('about')]],
    },
  ],
  [
    /cert|sap|mongo|dataiku|nptel|course/,
    {
      word: 'SAP',
      say: 'SAP Certified Generative AI Developer, five MongoDB skill badges, Dataiku Agent Builder, Generative AI Practitioner and Core Designer, NPTEL Cloud Computing, and more.',
      go: [['See certificates', goto('certs')]],
    },
  ],
  [
    /contact|email|mail|hire|reach|linkedin|talk/,
    {
      word: '@',
      say: 'sujaykrishna111@gmail.com',
      go: [
        ['Email him', 'mailto:sujaykrishna111@gmail.com'],
        ['LinkedIn', 'https://www.linkedin.com/in/sujay-k-8990a941a/'],
      ],
    },
  ],
  [/cgpa|gpa|marks|grade/, { word: 'CV', say: 'That is on his résumé. Ask him for a copy.', go: [['Contact him', goto('contact')]] }],
  [
    /experience|intern|job/,
    {
      word: '2028',
      say: 'He is still a student, graduating in 2028. The projects here are his proof of work.',
      go: [['See them', goto('work')]],
    },
  ],
];
const CHIPS = [
  'Show me proof he can ship',
  'Compare two projects',
  'Take the tour',
  'Write my name',
  'Break the page',
  'Switch the lights',
  'Who is Sujay?',
  'Explain HERMES simply',
  'His skills',
  'College life',
  'Call the agents',
  'Replay the intro',
];
$('chips').innerHTML = CHIPS.map((c) => `<button type="button">${c}</button>`).join('');
// everything he says on the big screen is written by his own hands
const typeOut = (s) => {
  const W = writer($('said'), () => sayAloud(s));
  W.set(s);
  W.end();
};
const openAsk = () => {
  closeCard();
  closePane();
  if (!$('ask').classList.contains('up')) {
    $('ask').classList.add('up');
    forge($('ask'));
  }
  $('hint').style.opacity = 0;
  pet.said = 1;
  pet.sleep = 0;
  pet.wave = (last - t0) / 1000 + 1.6;
  if (big) setTimeout(() => $('q').focus({ preventScroll: true }), 60);
};
const closeStage = () => {
    if (PW.busy) stopAsk();
    $('stage').classList.remove('up');
    who = 0;
    form = null;
    hush();
  },
  closeAsk = () => {
    naming = 0;
    if ($('ask').classList.contains('up')) unforge($('ask'));
    closeStage();
    $('ask').classList.remove('up');
  };
function order(k) {
  if (k === 'call') {
    closeAsk();
    calling = performance.now() + 12000;
    hint('They’re with you for 12 seconds.', 3000);
  }
  if (k === 'replay') {
    closeAsk();
    replay();
  }
  if (k === 'dance') {
    closeStage();
    pet.dance = (last - t0) / 1000 + 5;
    0;
  }
}
function answer(s) {
  const raw = s.trim();
  s = raw.toLowerCase();
  if (!s) return;
  if (extra(s, raw)) return;
  if (/danc/.test(s)) return order('dance');
  if (/call|agents? come|summon/.test(s)) return order('call');
  if (/replay|intro\b|again/.test(s)) return order('replay');
  const lv = /begin|simple|easy/.test(s) ? 0 : /inter/.test(s) ? 1 : /\bpro\b|expert|deep/.test(s) ? 2 : -1,
    pk = [
      ['autosre', /sre/],
      ['hermes', /hermes/],
      ['forex', /fx|forex/],
      ['daemon', /daemon/],
      ['civicpulse', /civic/],
    ].find((p) => p[1].test(s));
  if (lv >= 0 && pk) return openProject(pk[0], lv);
  if ((AI || QUICK.some((x) => x[0].test(s))) && !CHIPS.some((c) => c.toLowerCase() === s) && s.split(' ').length > 2) {
    who = 0;
    form = null;
    $('stage').classList.add('up');
    $('said').textContent = 'Thinking…';
    $('go').replaceChildren();
    setForm({ el: $('cast'), pts: words('...', $('cast').clientWidth, $('cast').clientHeight || h * 0.4) });
    stopAsk();
    let fin = '';
    const out = writer($('said'), () => {
      sayAloud($('said').textContent);
      tell(fin);
    });
    think(
      s,
      [],
      (pk && pk[0]) || (html.classList.contains('pv') ? view.id : undefined),
      (t) => out.set(t),
      (f) => {
        fin = f;
        out.end();
      },
    );
    const tell = (f) => {
        $('go').replaceChildren(
          ...[
            ...follow(f).map((x) => [
              x,
              () => {
                $('stage').classList.contains('up') || openAsk();
                answer(x);
              },
              1,
            ]),
            ...goBtns(f),
          ].map(([t, g]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'btn';
            b.textContent = t;
            b.onclick = () => {
              closeAsk();
              g();
            };
            return b;
          }),
        );
        const k = pk ? pk[0] : null,
          c = $('cast');
        setForm({
          el: c,
          pts: k ? sample(c.clientWidth, c.clientHeight, ICON[k]) : words('ASTA', c.clientWidth, c.clientHeight),
        });
        finishWith($('go'));
      };
    return;
  }
  const a = (KNOW.find((k) => k[0].test(s)) || [
    0,
    { word: '?', say: 'I don’t have that one. Try a project, his skills, clubs, certificates or how to reach him.', go: [] },
  ])[1];
  $('stage').classList.add('up');
  typeOut(a.say);
  pet.wave = (last - t0) / 1000 + 1.4;
  $('go').replaceChildren(
    ...(a.go || []).map(([t, f], i) => {
      const e = document.createElement(typeof f === 'string' ? 'a' : 'button');
      e.className = 'btn' + (i ? ' ghost' : '');
      e.textContent = t;
      if (typeof f === 'string') e.href = f;
      else {
        e.type = 'button';
        e.onclick = f;
      }
      return e;
    }),
  );
  who = a.who ? 1 : 0;
  if (a.who) form = null;
  else {
    const c = $('cast').getBoundingClientRect(),
      W = c.width,
      H = c.height || h * 0.4;
    setForm({ el: $('cast'), pts: a.icon ? sample(W, H, ICON[a.icon]) : words(a.word, W, H) });
  }
}
{
  const m = $('mini');
  let sx = 0,
    sy = 0,
    moved = 0;
  m.addEventListener('pointerdown', (e) => {
    sx = e.clientX;
    sy = e.clientY;
    mx = sx;
    my = sy;
    moved = 0;
    pet.ox = mx - pet.x;
    pet.oy = my - pet.y;
    m.setPointerCapture(e.pointerId);
    m.dataset.d = 1;
  });
  m.addEventListener('pointermove', (e) => {
    if (!m.dataset.d) return;
    // once he is charging, moving the pointer aims him instead of carrying him
    if (OV.on) {
      if (OV.aim || Math.hypot(e.clientX - sx, e.clientY - sy) > 24) OV.aim = [e.clientX, e.clientY];
      return;
    }
    if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) > 6) {
      moved = 1;
      pet.drag = 1;
      pet.said = 1;
      m.classList.add('held');
      $('hint').style.opacity = 0;
    }
    if (moved) shake(e.clientX);
  });
  const up = () => {
    delete m.dataset.d;
    if (pet.drag) {
      pet.drag = 0;
      pet.visit = 0;
      pet.dropped = 1;
      pet.pin = [Math.max(30, Math.min(w - 30, pet.x)), Math.max(100, Math.min(h - 6, pet.y))];
      pet.wave = (last - t0) / 1000 + 1.2;
      m.classList.remove('held');
    }
  };
  m.addEventListener('pointerup', up);
  m.addEventListener('pointercancel', up);
  m.onclick = () => {
    if (moved) {
      moved = 0;
      return;
    }
    const o = pet.offer;
    pet.offer = null;
    if (o && performance.now() < o.till) {
      $('hint').style.opacity = 0;
      return o.run();
    }
    if ($('ask').classList.contains('up')) closeAsk();
    else power(!PW.on);
  };
}
document.querySelectorAll('[data-ask]').forEach((b) => (b.onclick = openAsk));
$('chips').onclick = (e) => {
  if (e.target.matches('button')) answer(e.target.textContent);
};
$('f').onsubmit = (e) => {
  e.preventDefault();
  answer($('q').value);
  $('q').value = '';
};
$('shut').onclick = closeAsk;
