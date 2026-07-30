---
id: endOfDay
title: "_endOfDay"
sidebar_label: "_endOfDay"
description: "Returns a new Date set to the last millisecond (23:59:59.999) of the given date."
---

# `_endOfDay`

Returns a new Date set to the last millisecond (23:59:59.999) of the given date.

## Usage

```ts
import { _endOfDay } from 'react-js-plugins';

_endOfDay(new Date('2025-06-08T15:30:00'));
// 2025-06-08T23:59:59.999
```

:::tip
`_endOfDay` is part of the **Date & Time** group. It is fully type-safe and works across all modern browsers.
:::
