---
id: findExactRoute
title: "_findExactRoute"
sidebar_label: "_findExactRoute"
description: "Finds an exact route match from an array of routes based on a pathname."
---

# `_findExactRoute`

Finds an exact route match from an array of routes based on a pathname.

## Usage

```ts
import { _findExactRoute } from 'react-js-plugins';

_findExactRoute([{ path: '/users' }, { path: '/users/:id' }], '/users/123');
// { path: '/users/:id' }
```

:::tip
`_findExactRoute` is part of the **Browser & Storage** group. It is fully type-safe and works across all modern browsers.
:::
