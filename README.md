# Adrián Burgos Tomé - Portfolio & DWECL

Personal developer portfolio and interactive Client-Side Web Development (DWECL) exercise collection published on GitHub Pages, featuring a browser code viewer and an automated Jest test suite.

[![GitHub Stars](https://img.shields.io/github/stars/reptilAndaluz/reptilAndaluz.github.io?style=for-the-badge&logo=github&label=Stars)](https://github.com/reptilAndaluz/reptilAndaluz.github.io/stargazers) [![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript) [![Jest](https://img.shields.io/badge/Jest-30.x-C21325?style=for-the-badge&logo=jest&logoColor=white)](https://jestjs.io/) [![ESLint](https://img.shields.io/badge/ESLint-8.x-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org/) [![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-222222?style=for-the-badge&logo=githubpages&logoColor=white)](https://reptilandaluz.github.io/)

## Features

- Responsive developer portfolio ([`index.html`](index.html)) with dark/light theme persistence, academic timeline, OpenWebinars certificates, and featured project cards.
- Interactive DWECL curriculum portal ([`dwecl/index.html`](dwecl/index.html)) grouping 21 first-term exercises (`dwecl/ejercicios/trimestre-1/`), async katas (`dwecl/katas/asincronia-js/`), and a ready slot for second-term exercises (`dwecl/ejercicios/trimestre-2/`).
- Client-side GitHub repository viewer ([`visor.html`](visor.html)) with syntax highlighting and live HTML/JS/TypeScript iframe sandbox execution.
- Automated testing and code quality suite in `dwecl/` powered by Jest (21 co-located `.test.js` suites), ESLint, Prettier, and an HTML guide for instructors ([`dwecl/docs/guia-profesor.html`](dwecl/docs/guia-profesor.html)).

## Installation

### Method 1: Local Static Preview (Recommended)

1. Clone the repository:
   ```bash
   git clone https://github.com/reptilAndaluz/reptilAndaluz.github.io.git
   cd reptilAndaluz.github.io
   ```
2. Serve the repository root with any static HTTP server:
   ```bash
   python3 -m http.server 8080
   ```
3. Open `http://localhost:8080/index.html` or `http://localhost:8080/dwecl/index.html` in your browser.

### Method 2: DWECL Test & Lint Toolchain

1. Navigate to the `dwecl/` workspace and install dev dependencies:
   ```bash
   cd dwecl
   npm install
   ```
2. Run the Jest test suite, linter, or formatter:
   ```bash
   npm test
   npm run lint
   npm run format
   ```

## Requirements

- **Web Browser**: Modern browser supporting ES6+ modules, CSS custom properties, and `localStorage`.
- **Static HTTP Server**: Python 3 (`http.server`) or equivalent for local preview.
- **Node.js & npm**: Required only to run Jest, ESLint, and Prettier inside [`dwecl/package.json`](dwecl/package.json).
