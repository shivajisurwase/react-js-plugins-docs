---
id: convertKeysToLabelPairs
title: "_convertKeysToLabelPairs"
sidebar_label: "_convertKeysToLabelPairs"
description: "Converts an object of key-value pairs into an array of `{ label, value }` pairs, useful for populating select/dropdown options."
---

# `_convertKeysToLabelPairs`

Converts an object of key-value pairs into an array of `{ label, value }` pairs, useful for populating select/dropdown options.

## Usage

```ts
import { _convertKeysToLabelPairs } from 'react-js-plugins';

_convertKeysToLabelPairs({ active: 'Active', inactive: 'Inactive' });
// [{ label: 'Active', value: 'active' }, { label: 'Inactive', value: 'inactive' }]
```

:::tip
`_convertKeysToLabelPairs` is part of the **Utility & Helpers** group. It is fully type-safe and works across all modern browsers.
:::
