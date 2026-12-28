import test, { before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

let server, calls = [], plan = () => 200, api, ip = 1;
before(async () => {
  server = http.createServer((q, s) => {
    let b = '';
    q.on('data', (d) => (b += d));
    q.on('end', () => {
      const body = JSON.parse(b), key = q.headers.authorization.slice(7), code = plan(key, body.model);
      calls.push(`${body.model}/${key}`);
      if (code !== 200) return s.writeHead(code).end('{"error":"quota"}');
      s.write('data: {"choices":[{"delta":{"content":"Hel');
      setTimeout(() => s.end('lo"}}]}\n\ndata: {"choices":[{"delta":{"content":" there"}}]}\ndata: [DONE]\n'), 10);
    });
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  process.env.GEMINI_URL = `http://127.0.0.1:${server.address().port}`;
  process.env.GEMINI_MODELS = 'best,light';
});
after(() => server.close());
beforeEach(async () => {
  calls = [];
  plan = () => 200;
  Object.assign(process.env, { GEMINI_API_KEY_1: 'k1', GEMINI_API_KEY_2: 'k2', GEMINI_API_KEY_3: 'k3' });
  api = await import(`../api/asta.js?${Math.random()}`);
});
const ask = (body, headers = {}) =>
  api.POST(new Request('https://me.app/api/asta', { method: 'POST', headers: { origin: 'https://me.app', host: 'me.app', 'x-forwarded-for': `10.0.0.${ip++}`, ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) }));

test('streams an answer', async () => {
  const r = await ask({ q: 'hi' });
  assert.equal(r.status, 200);
  assert.equal(await r.text(), 'Hello there');
});
test('questions are spread over the three keys', async () => {
  for (const q of ['a1', 'a2', 'a3']) await (await ask({ q })).text();
  assert.deepEqual(calls, ['best/k1', 'best/k2', 'best/k3']);
});
test('a busy key is skipped now and rests afterwards', async () => {
  plan = (k) => (k === 'k1' ? 429 : 200);
  await (await ask({ q: 'b1' })).text();
  await (await ask({ q: 'b2' })).text();
  await (await ask({ q: 'b3' })).text();
  await (await ask({ q: 'b4' })).text();
  assert.equal(calls.filter((c) => c.endsWith('k1')).length, 1);
});
test('when every key is busy on the best model, the light one answers', async () => {
  plan = (_, m) => (m === 'best' ? 429 : 200);
  assert.equal(await (await ask({ q: 'c' })).text(), 'Hello there');
  assert.equal(calls.length, 4);
});
test('when nothing answers, it says so', async () => {
  plan = () => 500;
  assert.equal((await ask({ q: 'd' })).status, 503);
});
test('the same question is not sent twice', async () => {
  await (await ask({ q: 'Same?' })).text();
  assert.equal(await (await ask({ q: 'same?' })).text(), 'Hello there');
  assert.equal(calls.length, 1);
});
test('other sites, bad input and floods are refused', async () => {
  assert.equal((await ask({ q: 'x' }, { origin: 'https://evil.com' })).status, 403);
  assert.equal((await ask('{bad')).status, 400);
  assert.equal((await ask('null')).status, 400);
  assert.equal((await ask({ q: '' })).status, 400);
  assert.equal((await ask({ q: 'x'.repeat(13000) })).status, 413);
  const codes = [];
  for (let i = 0; i < 10; i++) codes.push((await ask({ q: 'e' }, { 'x-forwarded-for': '9.9.9.9' })).status);
  assert.deepEqual(codes.slice(-2), [429, 429]);
});
test('odd fields do no harm', async () => {
  assert.equal((await ask({ q: 'f', tags: 'zz', hist: [null], pid: '__proto__', lv: 9 })).status, 200);
});
test('without keys it says so, and the site falls back to its own notes', async () => {
  for (const n of [1, 2, 3]) process.env[`GEMINI_API_KEY_${n}`] = '';
  assert.equal((await ask({ q: 'g' })).status, 501);
});
test('the letter helper works', async () => assert.equal(await (await ask({ kind: 'letter', about: 'Hello', notes: 'hi' })).text(), 'Hello there'));
