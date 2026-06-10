---
id: removeFalsy
title: "_removeFalsy"
sidebar_label: "_removeFalsy"
description: "Removes all falsy values (false, 0, '', null, undefined, NaN) from an array."
---

# `_removeFalsy`

Removes all falsy values (false, 0, '', null, undefined, NaN) from an array.

## Usage

```ts
import { _removeFalsy } from 'react-js-plugins';

const cleaned = _removeFalsy([0, 1, false, 2, '', 3]); // [1, 2, 3]
```

:::tip
`_removeFalsy` is part of the **Array Utilities** group. It is fully type-safe and works across all modern browsers.
:::
