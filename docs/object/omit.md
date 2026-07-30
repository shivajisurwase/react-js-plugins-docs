---
id: omit
title: "_omit"
sidebar_label: "_omit"
description: "Returns a new object excluding the specified keys."
---

# `_omit`

Returns a new object excluding the specified keys.

## Usage

```ts
import { _omit } from 'react-js-plugins';

_omit({ a: 1, b: 2, c: 3 }, ['b']); // { a: 1, c: 3 }
```

:::tip
`_omit` is part of the **Object Utilities** group. It is fully type-safe and works across all modern browsers.
:::
