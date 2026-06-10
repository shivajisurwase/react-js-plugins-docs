---
id: extractUniqueValues
title: "_extractUniqueValues"
sidebar_label: "_extractUniqueValues"
description: "Extracts unique values from an array based on a specific key."
---

# `_extractUniqueValues`

Extracts unique values from an array based on a specific key.

## Usage

```ts
import { _extractUniqueValues } from 'react-js-plugins';

const employees = [
  { id: 1, department: 'HR' },
  { id: 2, department: 'IT' },
  { id: 3, department: 'HR' },
];
_extractUniqueValues(employees, 'department'); // ['HR', 'IT']
```

:::tip
`_extractUniqueValues` is part of the **Array Utilities** group. It is fully type-safe and works across all modern browsers.
:::
