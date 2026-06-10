---
id: batchProcess
title: "_batchProcess"
sidebar_label: "_batchProcess"
description: "Processes an array of data in asynchronous batches."
---

# `_batchProcess`

Processes an array of data in asynchronous batches.

## Usage

```ts
import { _batchProcess } from 'react-js-plugins';

await _batchProcess(myArray, 10, async (item) => {
  await handleItem(item);
});
```

:::tip
`_batchProcess` is part of the **Array Utilities** group. It is fully type-safe and works across all modern browsers.
:::
