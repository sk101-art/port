import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { loadKnowledge, serverBrain } from '../build.mjs';

const files = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? files(join(d, f)) : [join(d, f)]));

test('nothing private is in the files', () => {
  const never = [[/\b1N[A-Z]\d{2}[A-Z]{2}\d{3}\b/, 'a USN'], [/\b\d\.\d{1,2}\s*\/\s*10\b/, 'a CGPA'], [/AIza[\w-]{20,}|gsk_\w{20,}|ghp_\w{20,}/, 'a key'], [/(?:\+91[\s-]?)[6-9]\d{9}\b/, 'a phone number']];
  for (const f of ['knowledge', 'src', 'api'].flatMap(files).filter((f) => !/portrait\.b64|thumbs\.json|signature\.json/.test(f))) {
    const t = readFileSync(f, 'utf8');
    for (const [re, what] of never) assert.ok(!re.test(t), `${f} holds ${what}`);
  }
});
test('every project has all three levels', () => {
  const K = loadKnowledge();
  for (const id of K.ORDER) {
    assert.equal(K.INFO[id].b.steps.length, 5, id);
    assert.ok(K.PROL[id].length >= 5 && K.INFO[id].i.does.length >= 5 && K.NEXT[id].length >= 3, id);
    assert.match(K.INFO[id].p.run, /^git clone https:\/\/github\.com\/sk101-art\/|^git clone --recurse-submodules https:\/\/github\.com\/sk101-art\//, id);
  }
});
test('the server copy of the notes is up to date', () => assert.equal(readFileSync('api/_brain.js', 'utf8'), serverBrain()));
