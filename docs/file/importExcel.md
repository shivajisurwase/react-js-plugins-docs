---
id: importExcel
title: "_importExcel"
sidebar_label: "_importExcel"
description: "Imports data from an Excel file."
---

# `_importExcel`

Imports data from an Excel file.

## Usage

```ts
import { _importExcel } from 'react-js-plugins';

const fileInputHandler = async (event) => {
  const { data, error } = await _importExcel(event);

  if (error) {
    console.error('Error:', error.message);
    return;
  }

  if (data) {
    console.log('Successfully parsed data:', data);
  }
};
```

:::tip
`_importExcel` is part of the **File & Data Export** group. It is fully type-safe and works across all modern browsers.
:::
