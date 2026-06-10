---
id: getQueryString
title: "_getQueryString"
sidebar_label: "_getQueryString"
description: "Returns the query string from the current URL, supporting both ?search and #hash?search formats."
---

# `_getQueryString`

Returns the query string from the current URL, supporting both ?search and #hash?search formats.

## Usage

```ts
import { _getQueryString } from 'react-js-plugins';

const query = _getQueryString();
console.log('Query string:', query); // Example: ?id=123
```

:::tip
`_getQueryString` is part of the **Browser & Storage** group. It is fully type-safe and works across all modern browsers.
:::
