---
id: throttle
title: "_throttle"
sidebar_label: "_throttle"
description: "Returns a throttled wrapper that invokes the function immediately, then ignores subsequent calls until the given limit (ms) has elapsed."
---

# `_throttle`

Returns a throttled wrapper that invokes the function immediately, then ignores subsequent calls until the given limit (ms) has elapsed.

## Usage

```ts
import { _throttle } from 'react-js-plugins';

const throttled = _throttle((x) => console.log(x), 200);
throttled(1);
```

:::tip
`_throttle` is part of the **Array Utilities** group. It is fully type-safe and works across all modern browsers.
:::
