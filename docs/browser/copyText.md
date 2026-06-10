---
id: copyText
title: "_copyText"
sidebar_label: "_copyText"
description: "Copies the provided text to the clipboard, using modern APIs with a fallback for older browsers."
---

# `_copyText`

Copies the provided text to the clipboard, using modern APIs with a fallback for older browsers.

## Usage

```ts
import { _copyText } from 'react-js-plugins';

const success = await _copyText('Hello, clipboard!');
if (success) {
  console.log('Text copied successfully');
}
```

:::tip
`_copyText` is part of the **Browser & Storage** group. It is fully type-safe and works across all modern browsers.
:::
