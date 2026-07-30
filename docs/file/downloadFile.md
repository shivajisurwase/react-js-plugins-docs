---
id: downloadFile
title: "_downloadFile"
sidebar_label: "_downloadFile"
description: "Downloads a file from an HTTP-like response object, inferring the file extension from the response's content-type header and appending it to the default filename."
---

# `_downloadFile`

Downloads a file from an HTTP-like response object, inferring the file extension from the response's content-type header and appending it to the default filename.

## Usage

```ts
import { _downloadFile } from 'react-js-plugins';

_downloadFile(axiosResponse, 'export');
// saves e.g. 'export.pdf' depending on content-type
```

:::tip
`_downloadFile` is part of the **File & Data Export** group. It is fully type-safe and works across all modern browsers.
:::
