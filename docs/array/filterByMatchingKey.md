---
id: filterByMatchingKey
title: "_filterByMatchingKey"
sidebar_label: "_filterByMatchingKey"
description: "Filters list1 by comparing the key's value in list2, with more validation than _filterByMatchedKey."
---

# `_filterByMatchingKey`

Filters list1 by comparing the key's value in list2, with more validation than _filterByMatchedKey.

## Usage

```ts
import { _filterByMatchingKey } from 'react-js-plugins';

const filtered = _filterByMatchingKey(productList, inStockItems, 'productId');
```

:::tip
`_filterByMatchingKey` is part of the **Array Utilities** group. It is fully type-safe and works across all modern browsers.
:::
