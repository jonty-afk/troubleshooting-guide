import { guides } from './guides.js';
import { step } from './flow.js';

const app = document.getElementById('app');
let guide = null;
let current = null;
let history = []; // [{ nodeId, answer }]

function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'onclick') e.addEventListener('click', v);
    else e.setAttribute(k, v);
  }
  for (const kid of kids) e.append(kid);
  return e;
}

function renderHome() {
  guide = null;
  current = null;
  history = [];
  app.replaceChildren(
    el('h2', {}, 'What is the problem?'),
    el('div', { class: 'cards' }, ...guides.map(g =>
      el('button', { class: 'card', onclick: () => start(g) },
        el('strong', {}, g.title), el('span', {}, g.summary)))
    )
  );
  app.querySelector('button').focus();
}

function start(g) {
  guide = g;
  current = g.start;
  history = [];
  renderStep();
}

function answer(a) {
  history.push({ nodeId: current, answer: a });
  current = step(guide, current, a);
  renderStep();
}

function back() {
  if (history.length === 0) return renderHome();
  current = history.pop().nodeId;
  renderStep();
}

function renderStep() {
  const node = guide.nodes[current];
  const trail = el('ol', { class: 'trail', 'aria-label': 'Steps so far' },
    ...history.map(h => el('li', {}, `${guide.nodes[h.nodeId].q} `, el('b', {}, h.answer === 'yes' ? 'Yes' : 'No'))));
  const parts = [el('h2', {}, guide.title), trail];
  let focusTarget;

  if (node.q) {
    parts.push(el('p', { class: 'question', tabindex: '-1', id: 'focus' }, node.q));
    parts.push(el('div', { class: 'row' },
      el('button', { class: 'yes', onclick: () => answer('yes') }, 'Yes'),
      el('button', { class: 'no', onclick: () => answer('no') }, 'No')));
  } else {
    parts.push(el('div', { class: 'result ' + (node.result ? 'fixed' : 'escalate'), tabindex: '-1', id: 'focus' },
      el('h3', {}, node.result ? 'Resolution' : 'Escalate'), el('p', {}, node.text)));
    parts.push(el('button', { class: 'secondary', onclick: renderHome }, 'Start another guide'));
  }
  parts.push(el('button', { class: 'link', onclick: back }, history.length ? 'Back one step' : 'Back to all guides'));
  app.replaceChildren(...parts);
  document.getElementById('focus')?.focus();
}

renderHome();
