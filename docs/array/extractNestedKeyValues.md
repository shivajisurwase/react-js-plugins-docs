---
id: extractNestedKeyValues
title: "_extractNestedKeyValues"
sidebar_label: "_extractNestedKeyValues"
description: "Extracts all non-undefined values from a nested key path in an array of objects."
---

# `_extractNestedKeyValues`

Extracts all non-undefined values from a nested key path in an array of objects.

## Usage

```ts
import { _extractNestedKeyValues } from 'react-js-plugins';

const users = [
  { id: 1, address: { city: 'Mumbai' } },
  { id: 2, address: { city: 'Pune' } },
  { id: 3 },
];
_extractNestedKeyValues(users, 'address.city'); // ['Mumbai', 'Pune']
```

:::tip
`_extractNestedKeyValues` is part of the **Array Utilities** group. It is fully type-safe and works across all modern browsers.
:::
