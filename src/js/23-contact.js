// ---------- contact: a letter desk ----------
const ABOUT = {
  Internship: ['An internship', 'We are looking for an intern and your projects fit.'],
  Project: ['Building something together', 'I have a project in mind and would like to build it with you.'],
  Event: ['A club or college event', 'We are planning an event and would like you involved.'],
  Question: ['A question about your work', 'I saw your site and have a question.'],
  Hello: ['Hello', 'I liked your site and wanted to say hello.'],
};
let ab = 'Internship';
$('abt').innerHTML = Object.keys(ABOUT)
  .map((k) => `<button type="button" aria-pressed="${k === ab}">${k}</button>`)
  .join('');
const letter = () => {
    const n = $('ln').value.trim(),
      m = $('lm').value.trim();
    return `Hi Sujay,\n\n${m || ABOUT[ab][1]}\n\n${n || 'Your name'}`;
  },
  drawL = () => {
    $('lsub').textContent = ABOUT[ab][0];
    $('lbody').textContent = letter();
    const s = $('lsend');
    s.href = `mailto:sujaykrishna111@gmail.com?subject=${encodeURIComponent(ABOUT[ab][0])}&body=${encodeURIComponent(letter())}`;
  };
$('abt').onclick = (e) => {
  if (!e.target.matches('button')) return;
  ab = e.target.textContent;
  [...$('abt').children].forEach((b) => b.setAttribute('aria-pressed', b === e.target));
  drawL();
};
$('ln').oninput = $('lm').oninput = drawL;
$('ln').value = myn;
drawL();
const copyT = (b, t) => {
  const o = b.textContent;
  const ok = () => {
    b.textContent = 'Copied';
    setTimeout(() => (b.textContent = o), 1600);
  };
  navigator.clipboard
    ? navigator.clipboard.writeText(t).then(ok, () => (b.textContent = 'Select it instead'))
    : (b.textContent = 'Select it instead');
};
$('lcopy').onclick = (e) => copyT(e.target, letter());
$('ecopy').onclick = (e) => copyT(e.target, 'sujaykrishna111@gmail.com');
$('lhelp').onclick = async () => {
  const b = $('lhelp'),
    was = $('lm').value.trim();
  b.disabled = true;
  b.textContent = 'Writing…';
  let t = '';
  if (AI)
    try {
      t = await AI(
        letterText(ABOUT[ab][0], was),
        { kind: 'letter', about: ABOUT[ab][0], notes: was.slice(0, 500) },
        () => {},
        new AbortController().signal,
      );
    } catch (e) {}
  $('lm').value = (t || '').trim() || was || ABOUT[ab][1];
  b.disabled = false;
  b.textContent = 'Help me write it';
  drawL();
  if (ext && !still) {
    pointAt($('lbody'), 1.1);
    const L = [];
    for (const [x, y, z, s] of shape($('lbody'), 900)) {
      const a = clock + Math.random() * 0.3;
      L.push([x, y, z, s, a, a + 0.4 + Math.random() * 0.2, a + 0.75 + Math.random() * 0.3]);
    }
    emit(L);
  }
};
const tclock = () => {
  $('ltime').textContent = new Date().toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
  });
};
tclock();
setInterval(tclock, 15000);
$('findex').innerHTML =
  `<div><h3>Latest projects</h3>${ORDER.map((k) => `<a href="#project-${k}">${INFO[k].name}</a>`).join('')}</div><div><h3>On this page</h3><a href="#work">Projects</a><a href="#skills">Skills</a><a href="#about">Leadership</a><a href="#certs">Certificates</a></div><div><h3>Play</h3><button type="button" data-do="tour">Take a quick tour</button><button type="button" data-do="smash">Break the page</button><button type="button" data-do="intro">Replay the opening</button></div><div><h3>Elsewhere</h3><a href="https://github.com/sk101-art">GitHub</a><a href="https://www.linkedin.com/in/sujay-k-8990a941a/">LinkedIn</a><a href="#top">Back to top</a></div>`;
document
  .querySelectorAll('[data-do]')
  .forEach((b) => (b.onclick = () => ({ tour, smash: smashAll, intro: replay })[b.dataset.do]()));
