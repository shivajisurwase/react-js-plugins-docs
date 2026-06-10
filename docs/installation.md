---
id: installation
title: Installation
sidebar_label: 📦 Installation
slug: /installation
---

# Installation

Install the package with your preferred package manager:

```bash
npm install react-js-plugins
```

```bash
pnpm add react-js-plugins
```

```bash
yarn add react-js-plugins
```

---

## Importing utilities

Every utility is a named export, so you only bundle what you use:

```ts
import { _isValidEmail, _exportExcel, _deepClone } from 'react-js-plugins';
```

---

## TypeScript

The package ships with full type definitions — no extra `@types` package required. All utilities are type-safe out of the box:

```ts
import { _getTypedState } from 'react-js-plugins';

interface UserState {
  name: string;
  age: number;
}

const state = _getTypedState<UserState>(); // UserState | null
```

---

## Requirements

| Tool | Version |
|---|---|
| Node.js | ≥ 18 |
| Browsers | All modern browsers (latest Chrome, Firefox, Safari, Edge, Opera) |

---

Next: pick any category from the sidebar to explore individual utilities.
