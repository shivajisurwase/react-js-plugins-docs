---
id: downloadBase64File
title: "_downloadBase64File"
sidebar_label: "_downloadBase64File"
description: "Downloads any base64-encoded data as a file with a specified filename and extension."
---

# `_downloadBase64File`

Downloads any base64-encoded data as a file with a specified filename and extension.

## Usage

```ts
import { _downloadBase64File } from 'react-js-plugins';

const base64Image = 'iVBORw0KGgoAAAANSUhEUgAAA...';
_downloadBase64File(base64Image, 'my-picture.png');

const base64PDF = 'JVBERi0xLjQKJeLjz9MNCjEgMCBvYmoK...';
_downloadBase64File(base64PDF, 'invoice.pdf');
```

:::tip
`_downloadBase64File` is part of the **File & Data Export** group. It is fully type-safe and works across all modern browsers.
:::
