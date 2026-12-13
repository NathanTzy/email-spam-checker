# Email Spam Checker

A static HTML + JavaScript app styled with Tailwind CSS v4.

## Requirements

- Node.js 20 or newer (recommended)
- npm

## Install and run

```bash
npm install
npm run dev
```

The development command starts the Tailwind CSS watcher and a local web server at `http://localhost:3000`.

## Build

```bash
npm run build
```

The generated stylesheet is `dist/output.css`.

## Project structure

```text
email-spam-checker/
├── index.html
├── package.json
├── src/
│   ├── input.css
│   └── main.js
├── .gitignore
└── README.md
```

## Risk score bands

- 0–19%: Low risk (green)
- 20–74%: Caution (yellow)
- 75–100%: High risk (red)

The score is a simple heuristic based on text patterns, not a real spam-classification or security service. It does not verify senders, inspect link destinations, or analyze attachments.
