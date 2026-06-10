---
id: filterArrayByKeyValue
title: "_filterArrayByKeyValue"
sidebar_label: "_filterArrayByKeyValue"
description: "Filters an array by a key-value match. Defaults to filtering where the key's value is true."
---

# `_filterArrayByKeyValue`

Filters an array by a key-value match. Defaults to filtering where the key's value is true.

## Usage

```ts
import { _filterArrayByKeyValue } from 'react-js-plugins';

const enabledUsers = _filterArrayByKeyValue(userList, 'isActive', true);
```

:::tip
`_filterArrayByKeyValue` is part of the **Array Utilities** group. It is fully type-safe and works across all modern browsers.
:::
