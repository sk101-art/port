// ---------- start: runs last, when everything above is ready. A link straight to a project needs all of it ----------

route();
if (still || !ext) {
  html.classList.remove('intro');
  document.querySelectorAll('.q').forEach((e) => e.classList.replace('q', 'on'));
  document.querySelectorAll('.num').forEach((e) => e.classList.add('done'));
  $('mini').style.cssText = 'opacity:0;pointer-events:none';
  if (!ext) {
    const m = $('name');
    m.textContent = 'Sujay K';
    m.style.cssText = 'font:400 64px Badge,sans-serif;aspect-ratio:auto';
  }
}
document.fonts.load('40px Badge').then(() => {
  if (form && form.el.dataset.form != null) form = null;
});
{
  let op = 0;
  try {
    op = localStorage.getItem('opened2');
  } catch (e) {}
  // someone who has seen the opening, or who followed a link to one part of the page, goes straight in
  if ((op || location.hash.length > 1) && ext && !still) jumpIn();
}
// the opening is drawn on black. A saved light theme comes back once he is awake
if (WK.on && LITE.on && ext && !still) {
  LITE.on = 0;
  setLight(0);
  LITE.back = 1;
}
requestAnimationFrame(frame);
