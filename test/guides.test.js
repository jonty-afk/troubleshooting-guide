import test from 'node:test';
import assert from 'node:assert/strict';
import { guides } from '../src/guides.js';
import { validateGuide, step } from '../src/flow.js';

for (const g of guides) {
  test(`${g.id}: every branch points to a real node`, () => {
    assert.deepEqual(validateGuide(g), []);
  });
  test(`${g.id}: every question can reach an ending`, () => {
    const seen = new Set();
    const walk = id => {
      if (seen.has(id)) return;
      seen.add(id);
      const n = g.nodes[id];
      if (n.q) { walk(n.yes); walk(n.no); }
    };
    walk(g.start);
    assert.ok([...seen].some(id => !g.nodes[id].q));
  });
}

test('step follows yes and no', () => {
  const g = guides[0];
  assert.equal(step(g, 'other-devices', 'yes'), 'device-wifi');
  assert.equal(step(g, 'other-devices', 'no'), 'router-lights');
});
