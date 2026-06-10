---
id: flattenArrayByKey
title: "_flattenArrayByKey"
sidebar_label: "_flattenArrayByKey"
description: "Flattens an array of objects by extracting and combining values from a specified key."
---

# `_flattenArrayByKey`

Flattens an array of objects by extracting and combining values from a specified key.

## Usage

```ts
import { _flattenArrayByKey } from 'react-js-plugins';

_flattenArrayByKey([{ id: 1, items: ['a', 'b'] }, { id: 2, items: ['c'] }], 'items');
// ['a', 'b', 'c']
```

:::tip
`_flattenArrayByKey` is part of the **Array Utilities** group. It is fully type-safe and works across all modern browsers.
:::
