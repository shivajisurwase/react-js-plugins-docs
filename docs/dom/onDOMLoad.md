---
id: onDOMLoad
title: "_onDOMLoad"
sidebar_label: "_onDOMLoad"
description: "Executes the callback when the DOM is fully parsed, but before images and other resources are necessarily loaded."
---

# `_onDOMLoad`

Executes the callback when the DOM is fully parsed, but before images and other resources are necessarily loaded.

## Usage

```ts
import { _onDOMLoad } from 'react-js-plugins';

_onDOMLoad(() => {
  const el = document.getElementById('app');
  console.log('DOM ready:', el);
});
```

:::tip
`_onDOMLoad` is part of the **DOM & Events** group. It is fully type-safe and works across all modern browsers.
:::
