// ---------- the Projects tab: one template per level ----------
const view = { id: 'autosre', lv: 0, home: 0 };
try {
  const v = +localStorage.getItem('level');
  if (v >= 0 && v < 3) view.lv = v;
} catch (e) {}
const blk = (h3, body, c = '') => `<section class="blk ${c}"><h3 class="q" data-b="type">${h3}</h3>${body}</section>`,
  flow = (a, c = '') =>
    `<ol class="flow ${c}">${a.map(([t, d], i) => `<li class="q" data-b="img"><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol>`;
const NEEDS = {
    autosre: 'You need Git and Python.',
    hermes: 'You need Git, Python and Node.js.',
    forex: 'You need Git and Python 3.11.',
    daemon: 'You need Git and Node.js. Fill in .env.local with your own Supabase keys before the last line.',
    civicpulse: 'You need Git, Node.js and a PostgreSQL database. Fill in .env.local before the database step.',
  },
  runHTML = (id) =>
    `<p class="q" data-b="type">${view.lv ? '' : 'Want to try the real thing? Open a terminal, copy these lines and paste them in. '}${NEEDS[id]}</p><pre class="q" data-b="img"><button type="button" id="copy">Copy</button><code>${esc(INFO[id].p.run)}</code></pre>`;
const TPL = [
  (i) =>
    `<p class="big q" data-b="type">${i.b.line}</p><div class="two">${blk('The problem', `<p class="q" data-b="type">${i.b.problem}</p>`)}${blk('Picture this', `<p class="q" data-b="type">${i.b.like}</p>`)}</div>${blk('Take it apart', isoScene(view.id, 0))}${blk('An example, start to finish', caseHTML(view.id, 0))}${blk('Try it yourself', `<p class="q" data-b="type">${i.b.tryit}</p>`)}${blk('Run it yourself', runHTML(view.id))}${blk('What comes next', nextHTML(view.id))}`,
  (i) =>
    `${blk('Take it apart: what it can do', isoScene(view.id, 1))}${blk('An example, start to finish', caseHTML(view.id, 1))}${blk('What came out of it', `<ul class="res">${i.i.res.map(([t, d]) => `<li class="q" data-b="img"><b>${t}</b><span>${d}</span></li>`).join('')}</ul>`)}${blk('Built with', `<p class="stack q" data-b="img">${i.i.stack.map((t) => `<span>${t}</span>`).join('')}</p>`)}${blk('Run it yourself', runHTML(view.id))}${blk('What comes next', nextHTML(view.id))}`,
  (i) =>
    `${blk('Take it apart: the architecture', isoScene(view.id, 2))}${blk('An example, start to finish', caseHTML(view.id, 2))}${CHART[view.id](ACC[view.id], !big)}${blk('Decisions that mattered', `<dl class="why">${i.p.why.map(([t, d]) => `<div class="q" data-b="img"><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`)}<div class="two">${blk('How it was tested', `<table class="q" data-b="img"><tbody>${i.p.test.map(([t, d]) => `<tr><td>${t}</td><td>${d}</td></tr>`).join('')}</tbody></table>`)}${blk('What comes next', nextHTML(view.id))}</div>${blk('Run it yourself', runHTML(view.id))}`,
];
$('picks').innerHTML =
  '<i class="sl"></i>' + ORDER.map((k) => `<button type="button" data-k="${k}">${INFO[k].name}</button>`).join('');
$('lv').innerHTML = '<i class="sl"></i>' + LV3.map((t, i) => `<button type="button" data-l="${i}">${t}</button>`).join('');
const slide = (box, b) => {
  const i = box.querySelector('.sl');
  box.querySelectorAll('button').forEach((e) => e.setAttribute('aria-pressed', e === b));
  i.style.width = b.offsetWidth + 'px';
  i.style.height = b.offsetHeight + 'px';
  box.scrollTo({ left: b.offsetLeft - (box.clientWidth - b.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' });
  i.style.transform = `translate(${b.offsetLeft}px,${b.offsetTop}px)`;
};
function show(id, lv) {
  const i = INFO[id];
  view.id = id;
  view.lv = lv;
  try {
    localStorage.setItem('level', lv);
  } catch (e) {}
  for (const g of AG)
    if (g.job && $('pv').contains(g.job.el)) {
      finish(g.job);
      g.job = null;
    }
  queue = queue.filter((q) => !$('pv').contains(q.el));
  if (form && form.el.id === 'emblem') form = null;
  $('body').innerHTML =
    `<div class="top"><div><div id="emblem" class="on" aria-hidden="true"></div></div><div><h2 class="q" data-b="type">${i.name}</h2><p class="lead q" data-b="type">${i.tag}</p><p class="acts q" data-b="img"><a class="btn" href="${P(id)[5]}">Open it</a><a class="btn ghost" href="${P(id)[6]}">See the code</a></p></div></div>${TPL[lv](i)}`;
  slide($('picks'), $('picks').querySelector(`[data-k=${id}]`));
  slide($('lv'), $('lv').querySelector(`[data-l="${lv}"]`));
  $('pv').style.setProperty('--acc', ACC[id]);
  mountIso(id, view.lv);
  mountCharts();
  const c = $('copy');
  if (c)
    c.onclick = () =>
      navigator.clipboard.writeText(i.p.run).then(
        () => (c.textContent = 'Copied'),
        () => (c.textContent = 'Select the text'),
      );
  if (still || !ext)
    $('pv')
      .querySelectorAll('.q')
      .forEach((e) => e.classList.replace('q', 'on'));
  else if (live) watch();
}
function openProject(id, lv) {
  closeAsk();
  if (!html.classList.contains('pv')) view.home = scrollY;
  html.classList.add('pv');
  scrollTo({ top: 0, behavior: 'instant' });
  pet.pin = pet.dropped ? pet.pin : 0;
  show(id, lv == null ? view.lv : lv);
  if (location.hash !== '#project-' + id) history.pushState ? (location.hash = 'project-' + id) : 0;
  spy();
}
function leave() {
  if (!html.classList.contains('pv')) return;
  html.classList.remove('pv');
  form = null;
  scr = scrollY;
  spy();
}
$('picks').onclick = (e) => {
  const k = e.target.dataset.k;
  if (k) {
    openProject(k);
  }
};
$('lv').onclick = (e) => {
  const l = e.target.dataset.l;
  if (l != null) {
    show(view.id, +l);
    if (ext && !still)
      hint(['Plain words. No homework.', 'The parts, and how they move.', 'The full engineering view.'][l], 2600);
  }
};
function route() {
  const m = location.hash.match(/^#project-(\w+)$/);
  if (m && INFO[m[1]]) {
    if (!html.classList.contains('pv') || view.id !== m[1]) openProject(m[1]);
  } else if (location.hash === '#projects') openProject(view.id);
  else if (html.classList.contains('pv')) {
    leave();
    const t = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (t) t.scrollIntoView({ behavior: 'instant' });
    else scrollTo({ top: view.home, behavior: 'instant' });
  }
}
addEventListener('hashchange', route);

__NOTES__;
