---
id: flattenObject
title: "_flattenObject"
sidebar_label: "_flattenObject"
description: "Flattens a nested object into dot-notation key-value pairs."
---

# `_flattenObject`

Flattens a nested object into dot-notation key-value pairs.

## Usage

```ts
import { _flattenObject } from 'react-js-plugins';

const flat = _flattenObject({ a: { b: 1 } }); // { 'a.b': 1 }
```

:::tip
`_flattenObject` is part of the **Object Utilities** group. It is fully type-safe and works across all modern browsers.
:::
