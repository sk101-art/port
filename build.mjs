// Builds the site from src/ and knowledge/. No packages needed, only Node 20 or newer.
//   node build.mjs            writes dist/ and api/_brain.js
//   node build.mjs --single   also writes dist/single.html, one file with everything inside it
import { readFileSync, writeFileSync, readdirSync, mkdirSync, cpSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = dirname(fileURLToPath(import.meta.url));
// Git on Windows may hand out CRLF line endings; everything below expects LF
const read = (p) => readFileSync(join(root, p), 'utf8').replace(/\r\n/g, '\n');
const TABS = ['home', 'skills', 'leadership', 'certificates', 'contact'];

// ---------- knowledge: the same files feed the page and Asta ----------
export function loadKnowledge() {
  const projects = readdirSync(join(root, 'knowledge/projects'))
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(read(`knowledge/projects/${f}`)))
    .sort((a, b) => a.order - b.order);
  const pair = (list, a = 'title', b = 'text') => list.map((x) => [x[a], x[b]]);
  const INFO = {}, PROL = {}, USE = {}, NEXT = {}, DEEP = {};
  for (const p of projects) {
    INFO[p.id] = {
      name: p.name, tag: p.tagline, home: p.summary, does: p.highlights, by: p.credit,
      b: { line: p.beginner.line, problem: p.beginner.problem, like: p.beginner.comparison, steps: pair(p.beginner.steps), tryit: p.beginner.try },
      i: { does: pair(p.intermediate.features), res: pair(p.intermediate.results, 'value'), stack: p.intermediate.stack },
      p: { why: pair(p.pro.decisions), test: pair(p.pro.tests, 'name', 'result'), run: p.run.join('\n') },
    };
    PROL[p.id] = pair(p.pro.architecture);
    USE[p.id] = [p.example.title, p.example.steps.map((s) => [s.title, s.plain, s.technical])];
    NEXT[p.id] = pair(p.next);
    DEEP[p.id] = p.astaNotes;
  }
  const NOTES = TABS.map((t) => read(`knowledge/${t}.md`).trim()).join('\n\n');
  // ready answers: knowledge/answers/<tab or project>.md, in "Q:" and "A:" pairs
  const FAQ = readdirSync(join(root, 'knowledge/answers')).filter((f) => f.endsWith('.md')).sort().flatMap((f) =>
    [...read(`knowledge/answers/${f}`).matchAll(/^Q: (.+)\nA: (.+)$/gm)].map((m) => [f.slice(0, -3), m[1].trim(), m[2].trim()]));
  // his manner: knowledge/voice.md
  const VOICE = {};
  for (const s of read('knowledge/voice.md').split(/\n(?=## )/).slice(1)) {
    const m = s.match(/^## (\w+)(?: \((\d+) words\))?\n([\s\S]*)$/);
    if (m) VOICE[m[1]] = [Number(m[2]) || 65, m[3].trim()];
  }
  return { INFO, PROL, USE, NEXT, DEEP, FAQ, VOICE, NOTES, ORDER: projects.map((p) => p.id) };
}

// ---------- the guide: one folder in src/guides/, chosen in site.config.json ----------
export const GUIDES = readdirSync(join(root, 'src/guides'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
export function loadGuide(id = process.env.GUIDE || JSON.parse(read('site.config.json')).guide) {
  if (!GUIDES.includes(id)) throw new Error(`No guide called "${id}". Choose one of: ${GUIDES.join(', ')}`);
  const set = JSON.parse(read(`src/guides/${id}/guide.json`));
  for (const k of ['name', 'about', 'hello', 'grains', 'detail', 'size', 'height']) if (set[k] == null) throw new Error(`src/guides/${id}/guide.json is missing "${k}"`);
  return { id, set, body: read(`src/guides/${id}/body.js`) };
}
const G = loadGuide();
// the source says Asta everywhere; the guide's own name is put in here
const named = (s, name = G.set.name) => (name === 'Asta' ? s : s.replace(/\bAsta\b/g, () => name).replace(/\bASTA\b/g, () => name.toUpperCase()));

const K = loadKnowledge();
const consts = (keys) => keys.map((k) => `const ${k} = ${JSON.stringify(K[k])};`).join('\n');
const brain = named(read('src/shared/asta-brain.js'));

// ---------- what the server function needs, worked out once ----------
export function serverBrain() {
  const all = consts(['INFO', 'PROL', 'USE', 'NEXT', 'DEEP', 'FAQ', 'VOICE', 'NOTES', 'ORDER']);
  const know = new Function(`${all}\n${brain}\nreturn KB();`)();
  return `// Made by build.mjs from knowledge/ and src/shared/asta-brain.js. Edit those, not this file.\nexport const KNOW = ${JSON.stringify(know)};\n${brain}\nexport { askText, letterText, vet, pickNotes, kindOf, nearest };\n`;
}

// ---------- the page ----------
export function script(guide = G) {
  const js = `const GUIDE = ${JSON.stringify(guide.set)};\n${guide.body}\n` + readdirSync(join(root, 'src/js')).sort().map((f) => read(`src/js/${f}`)).join('\n');
  const parts = {
    __PROJECTS__: consts(['INFO', 'PROL', 'USE', 'NEXT', 'ORDER']),
    __NOTES__: `${consts(['NOTES', 'DEEP', 'FAQ', 'VOICE'])}\n${brain}`,
    __SIGNATURE__: read('src/data/signature.json').trim(),
    __THUMBS__: read('src/data/thumbs.json').trim(),
    __PORTRAIT__: read('src/data/portrait.b64').trim(),
  };
  const out = js.replace(/__(PROJECTS|NOTES|SIGNATURE|THUMBS|PORTRAIT)__/g, (t) => parts[t]);
  return named(`{\n${out}\n}\n`, guide.set.name);
}

const TITLE = 'Sujay K';
const DESC = 'Question it. Break it. Build it better. The latest projects, skills and leadership of Sujay K, a computer science student in Bengaluru.';

function head(url) {
  const person = { '@context': 'https://schema.org', '@type': 'Person', name: TITLE, email: 'mailto:sujaykrishna111@gmail.com', url: url || undefined, address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' }, affiliation: 'New Horizon College of Engineering', sameAs: ['https://github.com/sk101-art', 'https://www.linkedin.com/in/sujay-k-8990a941a/'] };
  return `<meta charset="utf-8">
<title>${TITLE}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${DESC}">
<meta name="theme-color" content="#07080a">
<meta property="og:type" content="website"><meta property="og:title" content="${TITLE}"><meta property="og:description" content="${DESC}">
${url ? `<meta property="og:url" content="${url}/"><meta property="og:image" content="${url}/img/share.jpg"><meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="${url}/">` : ''}
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(person)}</script>`;
}

// people without JavaScript, and search engines, still get the facts
function plain() {
  const list = K.ORDER.map((k) => `<li><strong>${K.INFO[k].name}</strong>: ${K.INFO[k].home}</li>`).join('');
  return `<noscript><style>html.intro *{visibility:visible!important}</style><main style="max-width:44em;margin:auto;padding:24px"><h1>${TITLE}</h1><p>${DESC}</p><h2>Latest projects</h2><ul>${list}</ul><p><a href="mailto:sujaykrishna111@gmail.com">sujaykrishna111@gmail.com</a></p></main></noscript>`;
}

export function build({ single = false } = {}) {
  const dist = join(root, 'dist');
  rmSync(dist, { recursive: true, force: true });
  mkdirSync(dist, { recursive: true });
  cpSync(join(root, 'public'), dist, { recursive: true });
  const css = read('src/site.css'), js = script(), body = named(read('src/page.html').trim());
  const tag = (s) => createHash('sha256').update(s).digest('hex').slice(0, 10);
  const cssName = `site.${tag(css)}.css`, jsName = `site.${tag(js)}.js`;
  writeFileSync(join(dist, cssName), css);
  writeFileSync(join(dist, jsName), js);
  const host = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) || '';
  const url = host.replace(/\/$/, '');
  const fonts = ['michroma', 'schibsted-400', 'schibsted-500', 'schibsted-800'].map((f) => `<link rel="preload" href="fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('');
  const page = (h, end) => `<!DOCTYPE html>\n<html lang="en" class="intro"><head>${h}</head>\n${body.replace(/<\/body>\s*(<\/html>)?\s*$/, '')}${end}\n</body></html>\n`;
  writeFileSync(join(dist, 'index.html'), page(`${head(url)}\n${fonts}\n<link rel="stylesheet" href="${cssName}">`, `${plain()}\n<script src="${jsName}"></script>`));
  writeFileSync(join(root, 'api/_brain.js'), serverBrain());
  if (single) {
    const b64 = (p) => readFileSync(join(root, 'public', p)).toString('base64');
    const css1 = css.replace(/url\(fonts\/([\w-]+)\.woff2\)/g, (_, f) => `url(data:font/woff2;base64,${b64(`fonts/${f}.woff2`)})`);
    const js1 = js.replace(/img\/atlas\.jpg/g, `data:image/jpeg;base64,${b64('img/atlas.jpg')}`);
    writeFileSync(join(dist, 'single.html'), page(`<meta charset="utf-8"><title>${TITLE}</title>\n<meta name="claude:search" content="Personal website of Sujay K, a computer science student in Bengaluru, with his latest projects, a skills universe shaped like an infinity loop, a leadership timeline, certificates, and ${G.set.name}, ${G.set.about} who answers questions about anything on the page.">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<style>${css1}</style>`, `<script>${js1}</script>`));
  }
  return { css: css.length, js: js.length };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const r = build({ single: process.argv.includes('--single') });
  console.log(`guide: ${G.id} (${G.set.name})`);
  console.log(`built dist/  (${Math.round(r.js / 1024)} KB script, ${Math.round(r.css / 1024)} KB styles)`);
}
