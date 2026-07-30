---
id: countBy
title: "_countBy"
sidebar_label: "_countBy"
description: "Groups array items by the result of an iteratee and counts items in each group."
---

# `_countBy`

Groups array items by the result of an iteratee and counts items in each group.

## Usage

```ts
import { _countBy } from 'react-js-plugins';

_countBy([1, 2, 3, 4], (n) => (n % 2 === 0 ? 'even' : 'odd'));
// { odd: 2, even: 2 }
```

:::tip
`_countBy` is part of the **Array Utilities** group. It is fully type-safe and works across all modern browsers.
:::
