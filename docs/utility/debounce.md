---
id: debounce
title: "_debounce"
sidebar_label: "_debounce"
description: "Returns a debounced wrapper that delays invoking a function until a given wait time has passed since the last call."
---

# `_debounce`

Returns a debounced wrapper that delays invoking a function until a given wait time has passed since the last call.

## Usage

```ts
import { _debounce } from 'react-js-plugins';

const debounced = _debounce(() => search(query), 300);
debounced();
```

:::tip
`_debounce` is part of the **Utility & Helpers** group. It is fully type-safe and works across all modern browsers.
:::
