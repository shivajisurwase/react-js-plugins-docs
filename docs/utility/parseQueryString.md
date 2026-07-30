---
id: parseQueryString
title: "_parseQueryString"
sidebar_label: "_parseQueryString"
description: "Parses a URL query string into a plain object of key-value pairs."
---

# `_parseQueryString`

Parses a URL query string into a plain object of key-value pairs.

## Usage

```ts
import { _parseQueryString } from 'react-js-plugins';

_parseQueryString('?id=123&active=true');
// { id: '123', active: 'true' }
```

:::tip
`_parseQueryString` is part of the **Utility & Helpers** group. It is fully type-safe and works across all modern browsers.
:::
