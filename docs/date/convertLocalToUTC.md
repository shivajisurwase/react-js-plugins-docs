---
id: convertLocalToUTC
title: "_convertLocalToUTC"
sidebar_label: "_convertLocalToUTC"
description: "Converts a local date/time (your system timezone) into a UTC ISO timestamp."
---

# `_convertLocalToUTC`

Converts a local date/time (your system timezone) into a UTC ISO timestamp.

## Usage

```ts
import { _convertLocalToUTC } from 'react-js-plugins';

const utc = _convertLocalToUTC('2022-11-24T17:45:50');
console.log(utc);
// '2022-11-24T12:15:50.000Z'
```

:::tip
`_convertLocalToUTC` is part of the **Date & Time** group. It is fully type-safe and works across all modern browsers.
:::
