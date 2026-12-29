// POST /api/asta. Asta's connection to Gemini. Keys live in the host's settings and never reach the browser.
import { KNOW, askText, letterText } from './_brain.js';

const env = (k) => process.env[k] || '';
const URL_ = () => env('GEMINI_URL') || 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions';
const keys = () => ['GEMINI_API_KEY_1', 'GEMINI_API_KEY_2', 'GEMINI_API_KEY_3', 'GEMINI_API_KEY'].map(env).map((k) => k.trim()).filter((k, i, a) => k && a.indexOf(k) === i);
// light models only: quick, and generous on the free plan. The older one has its own limits, so it is the backup
const models = () => (env('GEMINI_MODELS') || 'gemini-3.5-flash-lite,gemini-3.1-flash-lite').split(',').map((m) => m.trim()).filter(Boolean);

const LIMIT = { perMinute: 8, body: 12000, question: 400, tags: 3, firstWord: 12000, cached: 200 };
const resting = new Map(); // "model:key number" -> time it may be used again
const visitors = new Map(); // visitor -> times of recent questions
const answers = new Map(); // question -> finished answer
let turn = 0;

export const config = { maxDuration: 30 };

const text = (body, status = 200) => new Response(body, { status, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
const cut = (s, n) => String(s ?? '').slice(0, n);
const list = (a, n) => (Array.isArray(a) ? a.slice(-n) : []);

function sameSite(req) {
  try {
    return new URL(req.headers.get('origin')).host === (req.headers.get('x-forwarded-host') || req.headers.get('host'));
  } catch {
    return false;
  }
}

function tooFast(req) {
  const who = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown', now = Date.now();
  const recent = (visitors.get(who) || []).filter((t) => now - t < 60000);
  if (recent.length >= LIMIT.perMinute) return true;
  recent.push(now);
  if (visitors.size > 5000) visitors.clear();
  visitors.set(who, recent);
  return false;
}

// how long a key rests after a refusal
function rest(status, body) {
  if (status === 429) return /per ?day/i.test(body) ? 3600000 : 60000;
  if (status === 400 || status === 401 || status === 403 || status === 404) return 600000;
  return 15000;
}

// reads Gemini's event stream and hands back plain words
function reader(body) {
  const from = body.getReader(), dec = new TextDecoder();
  let buf = '';
  return {
    stop: () => from.cancel().catch(() => {}),
    async next() {
      for (;;) {
        const { done, value } = await from.read();
        if (done) return null;
        buf += dec.decode(value, { stream: true });
        let out = '', i;
        while ((i = buf.indexOf('\n')) >= 0) {
          const line = buf.slice(0, i).trim();
          buf = buf.slice(i + 1);
          if (!line.startsWith('data:') || line.endsWith('[DONE]')) continue;
          try {
            out += JSON.parse(line.slice(5)).choices?.[0]?.delta?.content || '';
          } catch {
            /* a broken line is skipped */
          }
        }
        if (out) return out;
      }
    },
  };
}

// tries every key on the best model, then every key on the backup model
async function connect(prompt) {
  const K = keys(), start = turn++;
  for (const model of models()) {
    for (let n = 0; n < K.length; n++) {
      const i = (start + n) % K.length, slot = `${model}:${i + 1}`;
      if ((resting.get(slot) || 0) > Date.now()) continue;
      const stop = new AbortController(), timer = setTimeout(() => stop.abort(), LIMIT.firstWord);
      try {
        const r = await fetch(URL_(), {
          method: 'POST', signal: stop.signal,
          headers: { 'content-type': 'application/json', authorization: `Bearer ${K[i]}` },
          body: JSON.stringify({ model, stream: true, reasoning_effort: 'low', temperature: 0.7, max_tokens: 2000, messages: prompt }),
        });
        if (!r.ok || !r.body) {
          resting.set(slot, Date.now() + rest(r.status, await r.text().catch(() => '')));
          console.warn(`asta: ${slot} refused with ${r.status}`);
          continue;
        }
        const words = reader(r.body), first = await words.next();
        if (first) return { words, first };
      } catch {
        resting.set(slot, Date.now() + 15000);
        console.warn(`asta: ${slot} did not answer`);
      } finally {
        clearTimeout(timer);
      }
    }
  }
  return null;
}

export async function POST(req) {
  if (!sameSite(req)) return text('Not allowed', 403);
  if (!keys().length) return text('No key is set', 501);
  const raw = await req.text();
  if (raw.length > LIMIT.body) return text('Too long', 413);
  let o;
  try {
    o = JSON.parse(raw);
  } catch {
    return text('Bad request', 400);
  }
  if (!o || typeof o !== 'object') return text('Bad request', 400);
  if (tooFast(req)) return text('Slow down', 429);

  let prompt, id = '';
  if (o.kind === 'letter') prompt = [{ role: 'user', content: letterText(cut(o.about, 60), cut(o.notes, 500)) }];
  else {
    const q = cut(o.q, LIMIT.question).trim();
    if (!q) return text('Bad request', 400);
    const ask = {
      q, pid: Object.hasOwn(KNOW.full, String(o.pid)) ? o.pid : undefined, lv: [0, 1, 2].includes(o.lv) ? o.lv : 0,
      tags: list(o.tags, LIMIT.tags).map((t) => ({ title: cut(t?.title, 60), text: cut(t?.text, 600), where: cut(t?.where, 120) })),
      hist: list(o.hist, 6).map((x) => ({ q: cut(x?.q, 300), a: cut(x?.a, 500) })),
    };
    const p = askText(KNOW, ask);
    prompt = [{ role: 'system', content: p.system }, { role: 'user', content: p.user }];
    if (!ask.hist.length) id = JSON.stringify([q.toLowerCase(), ask.pid, ask.lv, ask.tags]);
    if (id && answers.has(id)) return text(answers.get(id));
  }

  const live = await connect(prompt);
  if (!live) return text('Every key is resting', 503);
  const enc = new TextEncoder();
  let full = live.first;
  return new Response(
    new ReadableStream({
      start: (c) => c.enqueue(enc.encode(live.first)),
      async pull(c) {
        try {
          const t = await live.words.next();
          if (t != null) {
            full += t;
            return c.enqueue(enc.encode(t));
          }
          if (id) {
            if (answers.size >= LIMIT.cached) answers.delete(answers.keys().next().value);
            answers.set(id, full);
          }
          c.close();
        } catch (e) {
          c.error(e);
        }
      },
      cancel: () => live.words.stop(),
    }),
    { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } },
  );
}
