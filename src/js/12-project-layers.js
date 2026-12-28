// ---------- what each level's board is sliced into ----------
const layers = (id, lv) => (lv === 2 ? PROL[id] : lv === 1 ? INFO[id].i.does : INFO[id].b.steps);
const caseHTML = (id, lv) =>
  `<p class="casehead q" data-b="type">${USE[id][0]}</p><ol class="case">${USE[id][1].map(([t, p, x]) => `<li class="q" data-b="img"><b>${t}</b><span>${lv === 2 ? x : p}</span>${lv === 1 ? `<small>${x}</small>` : ''}</li>`).join('')}</ol>`;
const nextHTML = (id) =>
  `<ul class="next">${NEXT[id].map(([t, d]) => `<li class="q" data-b="img"><b>${t}</b><span>${d}</span></li>`).join('')}</ul>`;
