---
id: octetToBlob
title: "_octetToBlob"
sidebar_label: "_octetToBlob"
description: "Converts raw binary data (ArrayBuffer, Uint8Array, or number[]) into a Blob object. Useful for handling octet-stream responses from APIs."
---

# `_octetToBlob`

Converts raw binary data (ArrayBuffer, Uint8Array, or number[]) into a Blob object. Useful for handling octet-stream responses from APIs.

## Usage

```ts
import { _octetToBlob } from 'react-js-plugins';

const blob = _octetToBlob(arrayBuffer, 'image/png');
```

:::tip
`_octetToBlob` is part of the **File & Data Export** group. It is fully type-safe and works across all modern browsers.
:::
