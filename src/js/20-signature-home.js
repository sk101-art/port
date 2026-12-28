// ---------- the signature is where every agent comes from and goes back to ----------
let SG = 0;
{
  const byS = SIG.map((s) => {
    let d = '';
    for (let i = 0; i < s.length; i += 3) d += (i ? 'L' : 'M') + (s[i] / 10).toFixed(1) + ' ' + (s[i + 1] / 10).toFixed(1);
    return d;
  }).join('');
  $('mysign').innerHTML =
    `<defs><linearGradient id="msg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#aeb6c3"/><stop offset=".55" stop-color="#f4f7fc"/><stop offset="1" stop-color="#c3cad6"/></linearGradient></defs><path d="${byS}" fill="none" stroke="url(#msg)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`;
  const b = $('mysign').querySelector('path').getBBox();
  $('mysign').setAttribute('viewBox', `${b.x - 12} ${b.y - 12} ${b.width + 24} ${b.height + 24}`);
  $('name').insertAdjacentHTML(
    'beforeend',
    `<svg id="sigglow" viewBox="62 12.5 1590 715" aria-hidden="true"><path d="${byS}" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  );
}
const bigSign = () => !html.classList.contains('pv') && $('name').getBoundingClientRect().bottom > 110;
let HM = null,
  HT = -1;
function homeAt(i) {
  if (HT !== last) {
    HT = last;
    const e = bigSign() ? $('sigglow') : $('mysign');
    HM = e.getScreenCTM();
  }
  const q = PEN[(((i + 0.5) / M) * PEN.length) | 0];
  return HM ? [HM.a * q[0] + HM.e, HM.d * q[1] + HM.f] : [60, 40];
}
// true while an agent still waits inside the glowing signature before it leaves
function hold(g, now) {
  if (g.k > 0.05) {
    g.lv = 0;
    return false;
  }
  if (!g.lv) {
    g.lv = now;
    SG = Math.max(SG, now + 1150);
  }
  return now - g.lv < 430 + (g.i % 8) * 45;
}
function tickSign(now) {
  const bs = bigSign(),
    on = SG > now && live;
  $('mysign').classList.toggle('up', !bs);
  $('dock').classList.toggle('glow', on && !bs);
  $('sigglow').classList.toggle('glow', on && bs);
}
if (still || !ext) {
  const f = () => $('mysign').classList.toggle('up', !bigSign());
  f();
  addEventListener('scroll', f, { passive: true });
  addEventListener('hashchange', () => setTimeout(f, 50));
}
