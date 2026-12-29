// ---------- waking him: he forms grey and still in the middle. First his size is picked, then a click gives him power ----------
const wakeB = $('wake'),
  pickB = $('pick');
if (matchMedia('(pointer: coarse)').matches) wakeB.firstChild.textContent = 'Tap to power me up';
function setSize(k) {
  sized = k;
  try {
    localStorage.setItem('size', k);
  } catch (e) {}
  document.querySelectorAll('[data-size]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.size === k));
}
pickB.onclick = (e) => {
  const k = e.target.dataset.size;
  if (!k || WK.go) return;
  setSize(k);
  WK.picked = 1;
  WK.wait = performance.now();
  wakeB.classList.add('set');
};
function wake() {
  if (!WK.wait || WK.go) return;
  WK.go = performance.now();
  wakeB.classList.add('gone');
  pickB.classList.add('gone');
}
wakeB.onclick = () => {
  if (WK.picked) return wake();
  // the size comes first, so point at it
  pickB.querySelector(`[data-size=${sized}]`).focus({ preventScroll: true });
  if (pickB.animate) pickB.animate([{ scale: 1 }, { scale: 1.08 }, { scale: 1 }], 320);
};
// keeps the opening's clock still while he waits, then runs the power through him. Gives back the time to draw
function stepWake(now) {
  const p = pet,
    at = SOLID - 0.02;
  t0 = now - at * 1000;
  if (!WK.wait) {
    WK.wait = now;
    wakeB.hidden = pickB.hidden = false;
    wakeB.className = pickB.className = '';
    pickB.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    pickB.querySelector(`[data-size=${sized}]`).focus({ preventScroll: true });
  }
  const tall = p.z * GUIDE.height,
    full = (p.z / SIZE[sized]) * GUIDE.height;
  wakeB.style.top = p.y - tall - 70 + 'px';
  wakeB.style.height = tall + 74 + 'px';
  if (!WK.low || WK.low[0] !== w || WK.low[1] !== h) {
    WK.low = [w, h];
    pickB.style.top = Math.min(h - 118, h / 2 + full / 2 + 22) + 'px';
  }
  // nobody should be stuck here: left alone, he wakes by himself at the usual size
  if (!WK.go && now - WK.wait > 12000) wake();
  if (!WK.go) return at;
  const t = (now - WK.go) / 1000;
  p.charge = Math.min(1, t / 0.7);
  WK.k = Math.min(1, Math.max(0, (t - 0.35) / 0.95));
  if (t > 1.6) {
    Object.assign(WK, { on: 0, wait: 0, go: 0, k: 1, woke: 1 });
    p.charge = 0;
    p.rings = [[-1, SOLID, 0.7, 150], [-1, SOLID + 0.12, 1, 280], [-1, SOLID + 0.26, 1.3, 420]];
    wakeB.hidden = pickB.hidden = true;
  }
  return at;
}
function sleepAgain() {
  thaw();
  Object.assign(WK, { on: 1, wait: 0, picked: 0, go: 0, k: 0, tip: 0, woke: 0, low: null, sig: SOLID + 0.8 });
  tipB.className = 'q';
}

// ---------- the guide button: the first thing he makes. Everything else waits two seconds, so nobody misses it ----------
const tipB = $('tips');
let tipsRead = 0,
  thawT = 0;
try {
  tipsRead = +localStorage.getItem('tips') || 0;
} catch (e) {}
const tipsNew = () => !tipsRead;
// called once, at the moment the page comes alive
function tipsFirst() {
  if (!canAct() || scrollY > 200 || html.classList.contains('pv') || !(WK.woke || tipsNew())) return;
  WK.hold = 1;
  WK.sig = 1e9;
  html.classList.add('hold');
  // whatever happens, the page is never left frozen
  thawT = setTimeout(thaw, 6000);
}
function thaw() {
  clearTimeout(thawT);
  if (!WK.hold) return;
  WK.hold = 0;
  WK.sig = (last - t0) / 1000;
  html.classList.remove('hold');
  if (tipsRead) tipB.classList.remove('lit');
  const now = performance.now();
  for (const q of queue) q.at = now;
}
function showTips() {
  const on = () => (tipB.className = 'on' + (tipsRead && !WK.hold ? '' : ' lit'));
  if (!WK.hold) return on();
  const r = tipB.getBoundingClientRect();
  chestShot([r.left, r.top, r.right, r.bottom], () => {
    on();
    if (!WK.hold) return;
    clearTimeout(thawT);
    thawT = setTimeout(thaw, 2000);
    // his chest is spent, so he keeps both hands on it
    setTimeout(() => WK.hold && pointAt(tipB, 1.35), 640);
  });
}

const HOW = [
  ['Ask about anything', 'Press Asta so his light turns red, then press any text, project or chart. He explains it.', () => power(1), 1],
  ['X-ray a project', 'Press and hold a project screenshot. His beam shows the system behind it. The X-ray button on each project card shows all of it.', () => operate('x-ray hermes', '')],
  ['Fire his chest blast', 'Hold him until he charges, move to aim, then let go. He rebuilds whatever breaks.', () => overload(1), 1],
  ['See the proof', 'He flies you through the strongest results, one by one.', () => tour(PROOF())],
  ['Compare two projects', 'Any two, side by side.', () => versus()],
  ['Light up the skills', 'See which skills a project really used, lit on the map.', () => operate('show skills in hermes', '')],
  ['Snap', 'Half of what is on screen turns to dust. He puts it back.', () => snap(), 1],
  ['Move him', 'Drag him anywhere. Shake him and the page falls apart.', null, 1],
  ['Write to Sujay', 'Rough notes are fine. Asta can tidy them, then fires the letter off.', () => operate('write a letter', '')],
  ['Ask by typing or talking', `Press / to open the question window${EAR ? ', or use its microphone' : ''}. Esc closes any window.`, () => openAsk()],
];
const HW = make('div', 'pane');
HW.id = 'how';
HW.setAttribute('role', 'dialog');
HW.setAttribute('aria-label', 'What you can do here');
{
  const can = ext && !still,
    L = HOW.filter((x) => can || !x[3]);
  HW.innerHTML = `<div class="phead"><h3>What you can do here</h3><button type="button" data-shut>Close</button></div>${can ? `<div class="hsize" role="group" aria-label="Asta’s size"><span>Asta’s size</span>${Object.keys(SIZE).map((k) => `<button type="button" data-size="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</div>` : ''}<ul class="hlist">${L.map(([t, d, f], i) => `<li><div><b>${t}</b><span>${d}</span></div>${f ? `<button type="button" class="btn ghost" data-i="${i}" aria-label="Show me: ${t}">Show me</button>` : ''}</li>`).join('')}</ul>`;
  HW.querySelectorAll('[data-size]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.size === sized));
  HW.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.shut != null) return closePane();
    if (b.dataset.size) return setSize(b.dataset.size);
    closePane();
    L[b.dataset.i][2]();
  };
}
document.body.append(HW);
tipB.onclick = () => {
  if (HW.classList.contains('up')) return closePane();
  tipsRead = 1;
  thaw();
  tipB.classList.remove('lit');
  try {
    localStorage.setItem('tips', 1);
  } catch (e) {}
  openPane(HW);
};
