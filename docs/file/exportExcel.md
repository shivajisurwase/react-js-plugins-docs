---
id: exportExcel
title: "_exportExcel"
sidebar_label: "_exportExcel"
description: "Exports JSON data to an Excel or CSV file."
---

# `_exportExcel`

Exports JSON data to an Excel or CSV file.

## Usage

```ts
import { _exportExcel } from 'react-js-plugins';

await _exportExcel({
  data: [
    { name: 'siya', age: 5 },
    { name: 'riya', age: 6 },
  ],
  filename: 'users',
})
  .then(() => console.log('Export successful'))
  .catch((err) => console.error('Export failed:', err.message));
```

:::tip
`_exportExcel` is part of the **File & Data Export** group. It is fully type-safe and works across all modern browsers.
:::
