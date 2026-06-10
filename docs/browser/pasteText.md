---
id: pasteText
title: "_pasteText"
sidebar_label: "_pasteText"
description: "Retrieves and returns the current text content from the clipboard, using modern APIs with a fallback for older browsers."
---

# `_pasteText`

Retrieves and returns the current text content from the clipboard, using modern APIs with a fallback for older browsers.

## Usage

```ts
import { _pasteText } from 'react-js-plugins';

const text = await _pasteText();
if (text) {
  console.log('Pasted text:', text);
}
```

:::tip
`_pasteText` is part of the **Browser & Storage** group. It is fully type-safe and works across all modern browsers.
:::
