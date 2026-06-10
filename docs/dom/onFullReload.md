---
id: onFullReload
title: "_onFullReload"
sidebar_label: "_onFullReload"
description: "Executes the callback only when the page is reloaded (not on SPA route changes or soft navigation)."
---

# `_onFullReload`

Executes the callback only when the page is reloaded (not on SPA route changes or soft navigation).

## Usage

```ts
import { _onFullReload } from 'react-js-plugins';

_onFullReload(() => {
  console.log('Page was fully reloaded.');
});
```

:::tip
`_onFullReload` is part of the **DOM & Events** group. It is fully type-safe and works across all modern browsers.
:::
