// ---------- the swarm writes the visitor's name ----------
let naming = 0;
const askName = () => {
  naming = 1;
  $('q').value = '';
  $('q').placeholder = 'Type your first name';
  $('q').focus();
  hint('What should I call you?', 2600);
};
function sayName(s) {
  naming = 0;
  $('hint').style.opacity = 0;
  $('q').placeholder = 'Ask about Sujay, or give an order';
  const n = s
    .replace(/[^\p{L}\p{M} .’'-]/gu, '')
    .trim()
    .slice(0, 16);
  if (!n) return;
  myn = n;
  try {
    localStorage.setItem('visitor', n);
  } catch (e) {}
  $('stage').classList.add('up');
  who = 0;
  const c = $('cast');
  setForm({ el: c, pts: words(n, c.clientWidth, c.clientHeight || h * 0.4) });
  typeOut(`Nice to meet you, ${n}. I’ll remember it on this device.`);
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'btn';
  b.textContent = 'Show me around';
  b.onclick = tour;
  $('go').replaceChildren(b);
}
function extra(s, raw) {
  if (naming) {
    sayName(raw);
    return true;
  }
  if (operate(s, raw)) return true;
  const m = raw.match(/^(?:my name is|i am|i’m|i'm)\s+([\p{L}'’-]{2,16})\W*$/iu);
  if (m) {
    sayName(m[1]);
    return true;
  }
  if (/\btour\b|show me around/.test(s)) {
    tour();
    return true;
  }
  if (/\blights?\b|\b(dark|light|white|black) (mode|theme)\b/.test(s) && s.split(' ').length < 7) {
    lights(/\bdark|\bblack|\boff\b/.test(s) ? 0 : /\blight (mode|theme)|\bwhite|\bon\b/.test(s) ? 1 : undefined);
    return true;
  }
  if (/write my name/.test(s)) {
    askName();
    return true;
  }
  if (/\b(break|smash|destroy)\b.*\b(page|site|it|everything)\b/.test(s)) {
    smashAll();
    return true;
  }
  return false;
}
