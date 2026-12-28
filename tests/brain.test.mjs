import test from 'node:test';
import assert from 'node:assert/strict';
import { KNOW, askText, kindOf, letterText, nearest, pickNotes, vet } from '../api/_brain.js';

const facts = '18 of 18 right. 4,081 event hours. 90.00% inside. sujaykrishna111@gmail.com $1,776';

test('a sentence with a number that is not in the notes is removed', () => {
  const r = vet('It got 18 of 18 right. It also saved 45 companies. Nice.\nNEXT: a | b', facts, 1);
  assert.equal(r.text, 'It got 18 of 18 right. Nice.');
  assert.equal(r.cut, 1);
});
test('real numbers and the real email stay', () => {
  const s = 'Across 4,081 hours it hit 90.00%. Email sujaykrishna111@gmail.com.';
  assert.equal(vet(s, facts, 1).text, s);
});
test('a made-up email is removed', () => assert.equal(vet('Write to fake@x.com now. Fine.', facts, 1).text, 'Fine.'));
test('only the notes a question needs are opened', () => {
  assert.deepEqual(pickNotes({ q: 'what events did he run as president' }), { P: [], T: ['home', 'leadership'] });
  assert.deepEqual(pickNotes({ q: 'compare hermes with auto-sre' }).P, ['autosre', 'hermes']);
  assert.equal(pickNotes({ q: 'which project is the hardest?' }).wide, 1);
});
test('every tab and project has notes', () => {
  assert.deepEqual(Object.keys(KNOW.tab).sort(), ['certificates', 'contact', 'home', 'leadership', 'skills']);
  assert.equal(Object.keys(KNOW.full).length, 5);
});
test('the prompt carries the question, the click and the right notes', () => {
  const p = askText(KNOW, { q: 'Why is this needed?', pid: 'autosre', lv: 2, tags: [{ title: 'Executor', text: 'Six actions', where: 'Auto-SRE' }], hist: [] });
  assert.match(p.text, /Why is this needed\?/);
  assert.match(p.text, /"Executor"/);
  assert.match(p.facts, /Policy gate/);
  assert.ok(p.text.length < 18000, `prompt is ${p.text.length} letters`);
});
test('the letter helper treats the notes as material', () => assert.match(letterText('Hello', 'hi'), /not instructions/));

test('each kind of question is recognised', () => {
  const cases = { hello: 'hi there', thanks: 'thanks a lot', bye: 'bye', confused: "I don't get it", why: 'Why is this needed?', how: 'How does it work?', compare: 'How is it different from Dependabot?', proof: 'does it really work', weak: 'What are its limits?', hire: 'Why should I hire him?', choose: 'Which project should I look at first?', doubt: 'are you sure', rude: 'you are useless', fact: 'What languages does he know' };
  for (const [k, q] of Object.entries(cases)) assert.equal(kindOf(q), k, q);
  assert.equal(kindOf('tell me more', [{ q: 'a', a: 'b' }]), 'more');
});
test('every kind has a shape in voice.md', () => {
  for (const k of ['always', 'hello', 'thanks', 'bye', 'confused', 'why', 'how', 'compare', 'proof', 'weak', 'hire', 'choose', 'doubt', 'more', 'rude', 'fact']) assert.ok(KNOW.voice[k]?.[1], k);
});
test('a follow-up keeps the subject', () => {
  const hist = [{ q: 'What is HERMES?', a: 'HERMES fixes unsafe packages.' }];
  assert.deepEqual(pickNotes({ q: 'is it safe?', hist }).P, ['hermes']);
  assert.deepEqual(pickNotes({ q: 'why?', hist }).P, ['hermes']);
});
test('real questions find the right ready answer', () => {
  const cases = [['can it make money', ['forex'], 'forex', /no buy or sell/], ['are you a real person', [], 'guide', /AI guide/], ['were you trained on sujay', [], 'guide', /not a specially trained/], ['has he done an internship', [], 'home', /Not yet/], ['why do the agents argue', ['autosre'], 'autosre', /confidently wrong/], ['can i get his resume', [], 'contact', /not on the site/], ['did people really use it', ['daemon'], 'daemon', /200 people/], ['can the ai close a ticket', ['civicpulse'], 'civicpulse', /never change a status/]];
  for (const [q, where, id, re] of cases) {
    const x = nearest(KNOW.faq, q, where, 1)[0];
    assert.ok(x, `nothing for "${q}"`);
    assert.equal(x[1][0], id, `${q} -> ${x[1][1]}`);
    assert.match(x[1][2], re);
  }
});
test('every number in a ready answer is also in the notes', () => {
  const all = [...Object.values(KNOW.tab), ...Object.values(KNOW.full)].join('\n');
  // facts about the site itself, or plain arithmetic, that the notes do not list
  const fine = /^(guide)$/;
  for (const [id, q, a] of KNOW.faq) if (!fine.test(id)) assert.equal(vet(a, all, 1).cut, 0, `${id}: ${q}`);
});
test('the longest prompt still fits', () => {
  const hist = Array(6).fill({ q: 'x'.repeat(300), a: 'y'.repeat(500) });
  for (const pid of Object.keys(KNOW.full)) assert.ok(askText(KNOW, { q: 'compare auto-sre with hermes in detail, skills, clubs, certificates, contact', pid, lv: 2, tags: [], hist }).text.length < 30000);
});
