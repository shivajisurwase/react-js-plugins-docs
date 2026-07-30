---
id: hasKey
title: "_hasKey"
sidebar_label: "_hasKey"
description: "Checks whether an object has a given key as an own property using Object.prototype.hasOwnProperty."
---

# `_hasKey`

Checks whether an object has a given key as an own property using Object.prototype.hasOwnProperty.

## Usage

```ts
import { _hasKey } from 'react-js-plugins';

const exists = _hasKey({ a: 1 }, 'a'); // true
```

:::tip
`_hasKey` is part of the **Object Utilities** group. It is fully type-safe and works across all modern browsers.
:::
