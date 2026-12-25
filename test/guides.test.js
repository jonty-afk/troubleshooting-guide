import test from 'node:test';
import assert from 'node:assert/strict';
import { guides } from '../src/guides.js';
import { validateGuide, step, ticketNotes } from '../src/flow.js';

for (const g of guides) {
  test(`${g.id}: every branch points to a real node`, () => {
    assert.deepEqual(validateGuide(g), []);
  });
  test(`${g.id}: every path ends at an answer and every node is used`, () => {
    const seen = new Set();
    const walk = (id, path) => {
      assert.ok(!path.includes(id), `loop: ${[...path, id].join(' > ')}`);
      seen.add(id);
      const n = g.nodes[id];
      if (n.q) { walk(n.yes, [...path, id]); walk(n.no, [...path, id]); }
    };
    walk(g.start, []);
    assert.deepEqual([...seen].sort(), Object.keys(g.nodes).sort());
  });
}

test('step follows yes and no', () => {
  const g = guides[0];
  assert.equal(step(g, 'other-devices', 'yes'), 'device-wifi');
  assert.equal(step(g, 'other-devices', 'no'), 'router-lights');
});

test('ticket notes list each check with its answer, then the escalation', () => {
  const g = {
    title: 'Test problem',
    nodes: {
      a: { q: 'Is it on?', yes: 'b', no: 'fix' },
      b: { q: 'Does it work?', yes: 'fix', no: 'esc' },
      fix: { result: true, text: 'Turn it on.' },
      esc: { result: false, text: 'Call the vendor.' }
    }
  };
  const history = [{ nodeId: 'a', answer: 'yes' }, { nodeId: 'b', answer: 'no' }];
  assert.equal(ticketNotes(g, history, 'esc'),
    'Problem: Test problem\n\nChecks done:\n1. Is it on? Yes\n2. Does it work? No\n\nEscalate: Call the vendor.');
  assert.match(ticketNotes(g, [{ nodeId: 'a', answer: 'no' }], 'fix'),
    /1\. Is it on\? No\n\nResolution: Turn it on\.$/);
});
