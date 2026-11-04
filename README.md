# Troubleshooting Guide

A small step-by-step troubleshooting tool for common support problems. Pick a problem, answer yes or no at each step, and it walks you to the likely fix or tells you when to escalate.

## Flows

- Wi-Fi not working
- Printer not printing
- Forgotten password
- Slow Mac

## Run it

```bash
npm install
npm run dev
```

Run the tests and build:

```bash
npm test
npm run build
```

## How it works

Each guide is a small decision tree in `src/guides.js`. `src/flow.js` moves through it one question at a time, and `test/guides.test.js` checks that every path in every guide ends at an answer.

Built with plain JavaScript and Vite.
