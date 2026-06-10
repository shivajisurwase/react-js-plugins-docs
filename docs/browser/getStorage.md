---
id: getStorage
title: "_getStorage"
sidebar_label: "_getStorage"
description: "Handles local/session storage actions like GET, SET, REMOVE, CLEAR."
---

# `_getStorage`

Handles local/session storage actions like GET, SET, REMOVE, CLEAR.

## Usage

```ts
import { _getStorage } from 'react-js-plugins';

const data = _getStorage({ action: 'GET', type: 'local', key: 'user' });
```

:::tip
`_getStorage` is part of the **Browser & Storage** group. It is fully type-safe and works across all modern browsers.
:::
