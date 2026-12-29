// ---------- layout ----------
const WRITE = 0.7,
  LONG = 2.9,
  GO = 4.1,
  FOLD = 6.9,
  SOLID = FOLD + 2.7;
// the opening stops here until someone picks his size and wakes him. k is how far the power has spread through him, 0 to 1.
// hold keeps the rest of the page from being built while he shows the guide button. sig is when the signature is written again
const WK = { on: 1, wait: 0, picked: 0, go: 0, k: 0, tip: 0, woke: 0, hold: 0, sig: SOLID + 0.8 };
let w,
  h,
  dpr,
  big,
  B,
  G0,
  KO0,
  G = [0, 0, 1, 1],
  KO = [0, 0],
  t0 = performance.now(),
  last = 0,
  mx = 0,
  my = 0,
  want = 0,
  tx = 0,
  ty = 0,
  live = false,
  calling = 0,
  lastMove = 0,
  scr = scrollY,
  who = 0;
function size() {
  w = html.clientWidth;
  h = innerHeight;
  big = w > 860;
  dpr = Math.min(devicePixelRatio || 1, 2);
  cv.width = w * dpr;
  cv.height = h * dpr;
  cv.style.width = w + 'px';
  cv.style.height = h + 'px';
  const H = Math.min(h * (big ? 0.97 : 0.8), w * (big ? 0.72 : 1.32));
  B = [w / 2, big ? h - H : (h - H) * 0.45, H];
  // the signature starts in the top left corner and runs edge to edge; on a phone the K drops to its own line
  const tall = w < h * 0.9;
  KO0 = tall ? [-900, 640] : [0, 0];
  const x0 = 54,
    x1 = tall ? 1080 : 1652,
    y1 = tall ? 1300 : 730,
    sx = (w * 1.0) / (x1 - x0),
    sy = Math.min((h * (tall ? 0.8 : 0.985)) / (y1 - 14), sx * 1.25);
  G0 = [
    -x0 * sx + w * 0.002,
    (tall ? h * 0.08 : h * 0.012) - 14 * sy + Math.max(0, (h * (tall ? 0.8 : 0.985) - sy * (y1 - 14)) / 2),
    sx,
    sy,
  ];
  movePill();
}
function slot() {
  const r = $('name').getBoundingClientRect(),
    k = Math.min(r.width / 1590, r.height / 715);
  return [r.left + r.width / 2 - 857 * k, r.top + r.height / 2 - 370 * k, k, k];
}
