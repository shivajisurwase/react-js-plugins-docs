---
id: importFile
title: "_importFile"
sidebar_label: "_importFile"
description: "Imports a file, supporting multiple result formats: base64, buffer, file, uint8array."
---

# `_importFile`

Imports a file, supporting multiple result formats: base64, buffer, file, uint8array.

## Usage

```ts
import { _importFile } from 'react-js-plugins';

const handleChangeFile = async (file) => {
  const result = await _importFile(file, 'base64');
  console.log('result', result);
};
```

:::tip
`_importFile` is part of the **File & Data Export** group. It is fully type-safe and works across all modern browsers.
:::
