---
id: partition
title: "_partition"
sidebar_label: "_partition"
description: "Splits an array into two arrays based on a predicate: items that pass, and items that fail."
---

# `_partition`

Splits an array into two arrays based on a predicate: items that pass, and items that fail.

## Usage

```ts
import { _partition } from 'react-js-plugins';

const [evens, odds] = _partition([1, 2, 3, 4], (n) => n % 2 === 0);
```

:::tip
`_partition` is part of the **Array Utilities** group. It is fully type-safe and works across all modern browsers.
:::
