---
id: pick
title: "_pick"
sidebar_label: "_pick"
description: "Returns a new object containing only the specified keys."
---

# `_pick`

Returns a new object containing only the specified keys.

## Usage

```ts
import { _pick } from 'react-js-plugins';

_pick({ a: 1, b: 2, c: 3 }, ['a', 'c']); // { a: 1, c: 3 }
```

:::tip
`_pick` is part of the **Object Utilities** group. It is fully type-safe and works across all modern browsers.
:::
