// ---------- the one-minute tour ----------
let TR = null,
  myn = '';
try {
  myn = localStorage.getItem('visitor') || '';
} catch (e) {}
const inPv = (k, l) => () => openProject(k, l),
  away = () => {
    leave();
    try {
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    } catch (e) {}
  },
  home = (id) => () => {
    away();
    $(id).scrollIntoView({ behavior: 'instant' });
  };
const STOPS = () => [
  [
    home('top'),
    '#top .facts',
    `${myn ? 'Hi ' + myn + '. ' : 'Hi. '}I’m Asta. Sujay is a computer science student in Bengaluru, and this is what he builds. It takes about a minute.`,
  ],
  [
    () => {
      away();
      $('autosre').scrollIntoView({ behavior: 'instant', block: 'center' });
    },
    '#autosre .txt',
    'This is Auto-SRE. When a server freezes, four AI agents argue about the cause, then try the fix on a copy first.',
  ],
  [
    inPv('autosre', 0),
    '#pv .iso',
    'Any project can be sliced open like this. Each slice is one step, and you can click any of them.',
    4200,
  ],
  [
    inPv('hermes', 1),
    '#pv .case',
    'HERMES swaps unsafe packages for safe ones and proves nothing broke. In this example, 598 tests passed before the change, and 598 after.',
  ],
  [
    inPv('forex', 2),
    '#pv .heat',
    'This one forecasts how far a currency may move around big news. The last column is his. The target is 90%.',
  ],
  [inPv('daemon', 0), '#pv .case', 'Daemon Hour ran a live college event. More than 200 people used it, in 25 teams.'],
  [
    inPv('civicpulse', 1),
    '#pv .iso',
    'CivicPulse checks if a road was really repaired. A neighbour has to stand near it and agree.',
    4200,
  ],
  [
    home('skills'),
    '#uni',
    'This loop holds everything he can do. What he builds is on one side, how he leads is on the other, and his projects sit where they cross.',
    4700,
  ],
  [home('about'), '#rail', 'He also leads. He is president of the Mobile App Development Club this year.'],
  [
    home('contact'),
    'footer .m',
    'That’s the tour. If you liked it, his email is right here. Click me any time and ask about anything you saw.',
  ],
];
function tour(S) {
  closeAsk();
  closePane();
  power(1);
  $('hint').style.opacity = 0;
  TR = { i: -1, S: Array.isArray(S) ? S : STOPS(), lv: view.lv, id: 0, pause: 0, snd: 0 };
  $('tour').classList.add('up');
  $('tbar').replaceChildren(...TR.S.map(() => document.createElement('i')));
  $('tsnd').hidden = !TTS;
  $('tsnd').setAttribute('aria-pressed', false);
  tnext(1);
}
const untag = () => {
  PW.tags.forEach((t) => t.b.remove());
  PW.tags = [];
};
function endTour(keep) {
  if (!TR) return;
  TR.id = -1;
  clearTimeout(TR.to);
  if (TTS) TTS.stop();
  try {
    localStorage.setItem('level', TR.lv);
  } catch (e) {}
  if (!keep) view.lv = TR.lv;
  TR = null;
  $('tour').classList.remove('up');
  untag();
  if (!keep) power(0);
}
function tnext(d) {
  const R = TR;
  if (!R) return;
  clearTimeout(R.to);
  if (TTS) TTS.stop();
  const i = R.i + d;
  if (i < 0) return;
  if (i >= R.S.length) return endTour();
  R.i = i;
  const me = ++R.id,
    [go, sl, say, ex = 0] = R.S[i];
  R.pause = 0;
  $('tpau').textContent = 'Pause';
  untag();
  go();
  $('tsay').textContent = say;
  [...$('tbar').children].forEach((e, j) => {
    e.className = j < i ? 'was' : j === i ? 'now' : '';
  });
  $('tcnt').textContent = `${i + 1} / ${R.S.length}`;
  $('tbck').disabled = !i;
  let n = 0;
  const find = () => {
    if (!TR || TR.id !== me) return;
    const e = document.querySelector(sl),
      q =
        e &&
        (e.closest('.q') ||
          [...e.querySelectorAll('.q')].find((x) => {
            const b = x.getBoundingClientRect();
            return b.top < h - 190 && b.bottom > 80;
          }));
    if (!e || (q && n < 28)) {
      if (e && n === 2) {
        const r = e.getBoundingClientRect();
        scrollTo({
          top: scrollY + r.top - Math.max(r.height > h - 330 ? 86 : 150, (h - 150 - r.height) / 2),
          behavior: 'instant',
        });
      }
      n++;
      R.to = setTimeout(find, 150);
      return;
    }
    const sc = e.closest('.scroll');
    if (sc) sc.scrollTo({ left: 1e4, behavior: 'smooth' });
    const r = e.getBoundingClientRect();
    if (r.top < 120 || r.bottom > h - 170)
      scrollTo({ top: scrollY + r.top - Math.max(r.height > h - 330 ? 86 : 150, (h - 150 - r.height) / 2), behavior: 'smooth' });
    const b = mkBox('pin');
    PW.tags = [{ el: e, title: '', text: '', kind: 'text', box: e, where: '', b }];
    const wait = () => {
      R.to = setTimeout(
        () => {
          if (TR && TR.id === me && !TR.pause) tnext(1);
        },
        1500 + say.length * 48 + ex,
      );
    };
    R.wait = wait;
    if (R.snd && TTS)
      TTS.say(say)
        .then(() => {
          if (TR && TR.id === me && !TR.pause) R.to = setTimeout(() => tnext(1), 900);
        })
        .catch(wait);
    else wait();
  };
  R.to = setTimeout(find, 500);
}
$('tnxt').onclick = () => tnext(1);
$('tbck').onclick = () => tnext(-1);
$('tend').onclick = () => endTour();
$('tpau').onclick = () => {
  if (!TR) return;
  TR.pause = !TR.pause;
  $('tpau').textContent = TR.pause ? 'Continue' : 'Pause';
  clearTimeout(TR.to);
  if (TR.pause) {
    if (TTS) TTS.stop();
  } else TR.wait ? (TR.to = setTimeout(() => tnext(1), 900)) : tnext(0);
};
$('tsnd').onclick = () => {
  if (!TR) return;
  TR.snd = !TR.snd;
  $('tsnd').setAttribute('aria-pressed', TR.snd);
  $('tsnd').textContent = TR.snd ? 'Sound on' : 'Sound';
  if (TR.snd) {
    clearTimeout(TR.to);
    tnext(0);
  } else TTS.stop();
};
addEventListener(
  'wheel',
  () => {
    if (TR && !TR.pause) $('tpau').click();
  },
  { passive: true },
);
addEventListener(
  'touchmove',
  (e) => {
    if (TR && !TR.pause && !e.target.closest('#mini,#tour')) $('tpau').click();
  },
  { passive: true },
);
