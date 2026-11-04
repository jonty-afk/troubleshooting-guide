// Pure helpers so the flow logic can be tested without a browser.
export function validateGuide(guide) {
  const errors = [];
  const ids = Object.keys(guide.nodes);
  if (!guide.nodes[guide.start]) errors.push(`${guide.id}: start node "${guide.start}" is missing`);
  for (const id of ids) {
    const n = guide.nodes[id];
    if (n.q) {
      for (const k of ['yes', 'no']) {
        if (!guide.nodes[n[k]]) errors.push(`${guide.id}: ${id}.${k} points to missing node "${n[k]}"`);
      }
    } else if (typeof n.result !== 'boolean' || !n.text) {
      errors.push(`${guide.id}: ${id} is neither a question nor a valid result`);
    }
  }
  return errors;
}

export function step(guide, nodeId, answer) {
  const node = guide.nodes[nodeId];
  if (!node || !node.q) return nodeId;
  return node[answer];
}
