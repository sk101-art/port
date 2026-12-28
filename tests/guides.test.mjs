import test from 'node:test';
import assert from 'node:assert/strict';
import { GUIDES, loadGuide, script } from '../build.mjs';

for (const id of GUIDES)
  test(`guide "${id}" is complete and the site builds with it`, () => {
    const g = loadGuide(id);
    assert.match(g.body, /function paintGuide\(/);
    assert.match(g.body, /function drawPet\(T, dt\)/);
    assert.match(g.body, /p\.tip = /, 'the light needs a starting point');
    assert.ok(g.set.grains <= 5000, 'the portrait has about 5,000 grains to give');
    assert.doesNotThrow(() => new Function(script(g)));
  });

test('an unknown guide gives a clear message', () => assert.throws(() => loadGuide('nobody'), /Choose one of/));
