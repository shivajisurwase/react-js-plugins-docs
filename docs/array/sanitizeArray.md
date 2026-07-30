---
id: sanitizeArray
title: "_sanitizeArray"
sidebar_label: "_sanitizeArray"
description: "Validates that a value is a non-empty array, then filters out falsy values from it; returns [] (and logs a warning) for invalid input."
---

# `_sanitizeArray`

Validates that a value is a non-empty array, then filters out falsy values from it; returns [] (and logs a warning) for invalid input.

## Usage

```ts
import { _sanitizeArray } from 'react-js-plugins';

const cleaned = _sanitizeArray([0, 1, false, 2, null, 3]);
```

:::tip
`_sanitizeArray` is part of the **Array Utilities** group. It is fully type-safe and works across all modern browsers.
:::
