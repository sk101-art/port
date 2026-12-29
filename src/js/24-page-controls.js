// ---------- page controls ----------
const act = () => (lastMove = performance.now());
addEventListener('pointermove', (e) => {
  if (Math.abs(e.clientX - mx) + Math.abs(e.clientY - my) > 1) lastMouse = performance.now();
  mx = e.clientX;
  my = e.clientY;
  want = 1;
  act();
});
for (const n of ['scroll', 'keydown', 'pointerdown']) addEventListener(n, act, { passive: true });
document.addEventListener('pointerleave', () => (want = 0));
addEventListener('pointerup', (e) => {
  if (e.pointerType !== 'mouse') want = 0;
});
addEventListener('pointercancel', () => (want = 0));
// straight to him, awake, with no opening
const jumpIn = () => {
    Object.assign(WK, { on: 0, wait: 0, go: 0, k: 1 });
    pickB.hidden = wakeB.hidden = true;
    t0 = performance.now() - (SOLID - 0.55) * 1000;
    for (let i = 0; i < N; i++) {
      X[i] = w / 2 + (r1[i] - 0.5) * 90;
      Y[i] = h * 0.92 - r2[i] * 150;
      AL[i] = 0;
    }
  },
  skip = () => {
    if (WK.wait) wake();
    else if (WK.on && !live) jumpIn();
  };
$('skip').onclick = skip;
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!live) skip();
    else if (TR) endTour();
    else {
      closeAsk();
      closeCard();
    }
    $('menu').classList.remove('open');
  }
});
function replay() {
  scrollTo({ top: 0, behavior: 'instant' });
  play(null);
  rebuildAll();
  // the opening is drawn on black. The light comes back by itself once he has landed
  if (LITE.on) {
    LITE.on = 0;
    setLight(0);
    LITE.back = 1;
  }
  for (const g of AG) {
    if (g.job) finish(g.job);
    g.job = null;
  }
  queue = [];
  live = false;
  calling = 0;
  form = null;
  pet.up = 0;
  pet.ready = 0;
  document.querySelectorAll('.done').forEach((e) => e.classList.remove('done'));
  AG.forEach((g) => (g.k = 1));
  $('mini').classList.remove('up');
  document.querySelectorAll('.piece').forEach((p) => p.remove());
  document.querySelectorAll('.wire').forEach((p) => p.classList.remove('wire'));
  document.querySelectorAll('[data-b]').forEach((e) => {
    e.seen = 0;
    e.done = 0;
    e.classList.remove('on');
    e.classList.add('q');
  });
  html.classList.add('intro');
  sleepAgain();
  t0 = performance.now();
}
$('burger').onclick = () => {
  const o = $('menu').classList.toggle('open');
  $('burger').setAttribute('aria-expanded', o);
  if (o) $('menu').classList.add('on');
};
$('menu').onclick = () => {
  $('menu').classList.remove('open');
  $('burger').setAttribute('aria-expanded', false);
};
function movePill() {
  const a = document.querySelector('#menu a.at'),
    p = $('pill');
  if (!a || !big) {
    p.style.opacity = 0;
    return;
  }
  p.style.opacity = 1;
  p.style.width = a.offsetWidth + 'px';
  p.style.transform = `translateX(${a.offsetLeft}px)`;
}
const spots = ['work', 'skills', 'about', 'certs', 'contact'],
  spy = () => {
    let at = '';
    if (html.classList.contains('pv')) at = 'projects';
    else for (const i of spots) if ($(i).getBoundingClientRect().top < h * 0.45) at = i;
    if (!html.classList.contains('pv') && scrollY + h > html.scrollHeight - 60) at = 'contact';
    document.querySelectorAll('#menu a').forEach((a) => a.classList.toggle('at', !!at && a.hash === '#' + at));
    movePill();
  };
addEventListener('scroll', spy, { passive: true });
let sizeT;
addEventListener('resize', () => {
  size();
  if (html.classList.contains('pv')) {
    slide($('picks'), $('picks').querySelector('[aria-pressed=true]'));
    slide($('lv'), $('lv').querySelector('[aria-pressed=true]'));
    if (form && form.el.id === 'emblem') form = null;
    if (iso && iso.el.isConnected) {
      iso.draw();
    }
  }
  clearTimeout(sizeT);
  sizeT = setTimeout(() => {
    if (form && form.el.dataset.form != null) form = null;
  }, 200);
});
size();