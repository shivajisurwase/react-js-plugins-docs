---
id: intro
title: Introduction
sidebar_label: 🏠 Introduction
slug: /
---

# react-js-plugins

**react-js-plugins** is a lightweight and powerful toolkit for developers, providing reusable solutions for various application requirements. It offers a comprehensive collection of utility functions designed to simplify common development tasks.

Key functionalities include **form validation**, **date formatting**, **array/object manipulation**, and **exporting data to Excel**. Additional features include **browser/device detection**, **storage management**, **reducers**, **security**, **performance optimization utilities**, and **string/number formatting** tools.

:::note Type-safe & cross-browser
This lightweight and type-safe package is written in **TypeScript** and offers full support for all utilities across all modern browsers.
:::

---

## Why react-js-plugins?

| Feature | Description |
|---|---|
| 🪶 **Lightweight** | Minimal footprint, tree-shakeable utilities. |
| 🛡️ **Type-safe** | Written in TypeScript with full type definitions. |
| 🌍 **Cross-browser** | Works on all modern browsers. |
| 🧰 **Comprehensive** | 200+ utilities for arrays, objects, dates, DOM, security and more. |

---

## Categories

| Category | What it covers |
|---|---|
| 🌐 **API & Networking** | Preconfigured Axios instances with auth, encryption & error handling. |
| 📚 **Array Utilities** | Diff, chunk, group, merge, dedupe, transform and more. |
| 🧩 **Object Utilities** | Deep clone/merge/equal, nested access, flatten. |
| 📝 **Form Utilities** | Formik validation helpers. |
| ✅ **Validation** | 30+ type & format validators (email, URL, UUID, IP…). |
| 🔐 **Security & Encryption** | AES encryption/decryption, password generation, HTML escaping. |
| 🖱️ **DOM & Events** | Selectors, listeners, input guards, scroll & visibility helpers. |
| 📁 **File & Data Export** | Excel/CSV import-export, base64/blob conversions. |
| 🌍 **Browser & Storage** | Navigation, cookies, clipboard, storage, device detection. |
| 🔤 **String Utilities** | Capitalize, truncate, camelCase, URI encode/decode. |
| 📅 **Date & Time** | Formatting, timezones, UTC conversion, financial year. |
| 🔢 **Number & Currency** | Currency formatting, percentages, tax, separators. |
| 🛠️ **Utility & Helpers** | Modals, reducers, UUID, safe execution, logging. |

---

## Browser Support

| ![Firefox](https://raw.githubusercontent.com/alrra/browser-logos/main/src/firefox/firefox_48x48.png) | ![Chrome](https://raw.githubusercontent.com/alrra/browser-logos/main/src/chrome/chrome_48x48.png) | ![Safari](https://raw.githubusercontent.com/alrra/browser-logos/main/src/safari/safari_48x48.png) | ![Opera](https://raw.githubusercontent.com/alrra/browser-logos/main/src/opera/opera_48x48.png) | ![Edge](https://raw.githubusercontent.com/alrra/browser-logos/main/src/edge/edge_48x48.png) |
| --- | --- | --- | --- | --- |
| Latest ✔ | Latest ✔ | Latest ✔ | Latest ✔ | Latest ✔ |

---

## Quick start

```bash
npm install react-js-plugins
```

```ts
import { _isValidEmail, _groupBy, _dateFormat } from 'react-js-plugins';

_isValidEmail('user@example.com'); // true
_groupBy(users, 'department');
_dateFormat(new Date(), 'YYYY-MM-DD');
```

Head to [Installation](/installation) to get set up, then browse any utility from the sidebar.

---

**Author:** Shivaji Surwase &nbsp;•&nbsp; **License:** MIT © 2022–2026 &nbsp;•&nbsp; Approved by the [NPM Community](https://docs.npmjs.com/policies/open-source-terms)
