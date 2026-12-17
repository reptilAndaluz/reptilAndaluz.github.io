# Adrián Burgos Tomé - Developer Portfolio

Personal software developer portfolio built with semantic HTML5, responsive CSS custom properties (light/dark/system themes), and vanilla JavaScript, hosted on GitHub Pages.

[![GitHub Stars](https://img.shields.io/github/stars/reptilAndaluz/reptilAndaluz.github.io?style=for-the-badge&logo=github&label=Stars)](https://github.com/reptilAndaluz/reptilAndaluz.github.io/stargazers) [![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML) [![CSS3](https://img.shields.io/badge/CSS3-Design%20Tokens-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS) [![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript) [![Live](https://img.shields.io/badge/Live-portfolio.burgoslabs.es-4f46e5?style=for-the-badge&logo=cloudflare&logoColor=white)](https://portfolio.burgoslabs.es/)

## Features

- Accessible single-page portfolio ([`index.html`](index.html)) with skip links, `aria-live` status updates, Schema.org `Person` metadata, and responsive navigation.
- Persistent light, dark, and system theme switching paired with scroll spy and one-click email copying in [`assets/js/portfolio.js`](assets/js/portfolio.js).
- Curated showcase covering education timeline, verified OpenWebinars certificates, featured fullstack/cloud/infrastructure projects, and technology stack.
- Zero build step required for production deployment; academic DWECL coursework and code viewer are hosted separately at [dwecl.burgoslabs.es](https://dwecl.burgoslabs.es/).

## Installation

### Method 1: Local Static Preview (Recommended)

1. Clone the repository:
   ```bash
   git clone https://github.com/reptilAndaluz/reptilAndaluz.github.io.git
   cd reptilAndaluz.github.io
   ```
2. Start a local static HTTP server from the repository root:
   ```bash
   python3 -m http.server 8080
   ```
3. Open `http://localhost:8080/index.html` in your browser.

### Method 2: Direct Browser File Open

1. Download or clone the repository locally.
2. Open [`index.html`](index.html) directly in any modern browser.

## Requirements

- **Web Browser**: Modern browser supporting ES6+, CSS custom properties, WebP images (with JPEG fallback), and `localStorage`.
- **Static HTTP Server**: Python 3 (`http.server`) or any static server for local preview.
