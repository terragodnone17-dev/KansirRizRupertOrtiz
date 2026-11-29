# Arithmetic Syntax Validator

React and Vite implementation of the Mathematical Syntax Validator proposal and the supplied Deterministic Acceptor framing.

## Run locally

Use Node.js 18 or newer. From this directory run:

    npm install
    npm run dev

Open the URL Vite prints. Run the automated suite with `npm test` and create a production build with `npm run build`.

## Implementation

- `validator.js` scans numbers using integer, decimal-point, and fractional states, then parses tokens through `parse()`, `expr()`, `term()`, and `factor()`.
- `main.jsx` displays the result, token stream, grammar, test suite, and supplied proposal screenshot.
- `cases.js` documents 49 example expressions with expected results and positions. `validator.test.js` also checks original token offsets.
- Error positions start at 1. A missing token at the end points one position past the final character. A stack limit produces an inconclusive result.
- Scanning and parsing take O(n) time with O(n + d) space for tokens and nesting depth d. Division by zero passes the syntax check.
