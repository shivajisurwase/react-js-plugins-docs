---
id: removeDuplicateByKey
title: "_removeDuplicateByKey"
sidebar_label: "_removeDuplicateByKey"
description: "Removes duplicates based on a specific key (e.g. id), keeping the first occurrence."
---

# `_removeDuplicateByKey`

Removes duplicates based on a specific key (e.g. id), keeping the first occurrence.

## Usage

```ts
import { _removeDuplicateByKey } from 'react-js-plugins';

const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 1, name: 'Alice Duplicate' },
];
const uniqueUsers = _removeDuplicateByKey(users, 'id');
// [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }]
```

:::tip
`_removeDuplicateByKey` is part of the **Array Utilities** group. It is fully type-safe and works across all modern browsers.
:::
