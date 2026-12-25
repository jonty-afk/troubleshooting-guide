# Troubleshooting Guide

A small step-by-step troubleshooting tool for common support problems. Pick a problem, answer yes or no at each step, and it walks you to the likely fix or tells you when to escalate. At the end it gives you notes to paste into a ticket.

## Flows

- Wi-Fi not working
- Printer not printing
- Forgotten password
- Slow Mac

## Ticket notes

The last screen of each guide shows a plain-text summary: the problem, each check with its answer, and the outcome. Use the Copy notes button to copy it. If the browser blocks clipboard access, the text is selected so you can copy it with the keyboard.

Nothing is saved or sent anywhere. The notes are gone once you leave the page or start another guide.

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

Each guide is a small decision tree in `src/guides.js`. `src/flow.js` moves through it one question at a time and builds the ticket notes, and `test/guides.test.js` checks that every path in every guide ends at an answer, with no loops or unused steps.

Built with plain JavaScript and Vite.
