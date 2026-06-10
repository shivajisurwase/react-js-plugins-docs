---
id: extractKeyValues
title: "_extractKeyValues"
sidebar_label: "_extractKeyValues"
description: "Extracts all non-undefined values for a specific key from an array."
---

# `_extractKeyValues`

Extracts all non-undefined values for a specific key from an array.

## Usage

```ts
import { _extractKeyValues } from 'react-js-plugins';

const employees = [
  { id: 1, name: 'Alice' },
  { id: 2 },
  { id: 3, name: 'Bob' },
];
_extractKeyValues(employees, 'name'); // ['Alice', 'Bob']
```

:::tip
`_extractKeyValues` is part of the **Array Utilities** group. It is fully type-safe and works across all modern browsers.
:::
