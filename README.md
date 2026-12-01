# ssrqy-work-portfolio

Bilingual portfolio for my work as a Forward Deployed Engineer (FDE) building internal AI tools and business workflows. [View the FDE case study](https://ssrqy.cn/work/?lang=en#fde).

[中文简介 (README.zh-CN.md)](./README.zh-CN.md)

## Overview

The lead case covers three systems I built for operations: a WeCom workbench with human-reviewed AI drafts and a code-owned commission ledger, a multi-agent hub for recurring work, and a CloudBase lead registration CRM for five B2B channel teams. The site also covers my personal AI app Ta (祂) and open-source projects.

## Technical Highlights

- **Zero-Dependency Static Site**: Pure HTML5, CSS3, and vanilla ES6+ JavaScript — zero frameworks, zero bundlers, zero runtime npm dependencies.
- **Bilingual i18n (`EN / 中文`)**: Structured `en` / `zh` content dictionary in `site/data.js` with URL query (`?lang=en|zh`), `localStorage` persistence, and automatic browser-language fallback.
- **Light / Dark Theme**: CSS custom-property token system (`[data-theme="light" | "dark"]`) with semantic boundary colors distinguishing stateless LLM reasoning from deterministic tooling.
- **Native Inline SVG Architecture Diagrams**: Dynamic, bilingual SVG diagrams rendered directly in `site/app.js` (directory-first retrieval, four-layer memory architecture, multi-agent orchestration, and ledger boundaries).
- **Interactive Lightbox**: Click-to-zoom screenshot gallery with keyboard (`Esc`) and backdrop dismissal.

## Local Preview & Verification

Serve `site/` locally with Python's built-in HTTP server:

```bash
python3 -m http.server -d site 8000
```

Then open `http://localhost:8000/` in your browser.

Run the zero-dependency repository check script (Node.js):

```bash
node scripts/check.mjs
```

## Directory Structure

```text
.
├── site/
│   ├── index.html          # Entry HTML, navigation bar, lightbox shell, metadata
│   ├── styles.css          # Theme tokens (light/dark), layout, responsive rules
│   ├── data.js             # Bilingual (en / zh) portfolio data & screenshot manifest
│   ├── app.js              # Renderer, i18n/theme state, inline SVG diagrams, lightbox
│   └── assets/             # Product & UI screenshots (.webp)
├── scripts/
│   └── check.mjs           # Zero-dependency check (assets, data.js parse, secret scan)
├── README.md
├── README.zh-CN.md
├── LICENSE
└── .gitignore
```

## License & Copyright

- **Code** (`index.html`, `styles.css`, `app.js`, `data.js` structure, and `scripts/check.mjs`): Licensed under the [MIT License](./LICENSE) — Copyright (c) 2026 Qianyu.
- **Media & Copy**: All screenshots in `site/assets/` and the portfolio copy/text are **© 2026 Qianyu, All rights reserved**, and are **not** covered by the MIT License.
