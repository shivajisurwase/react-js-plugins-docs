---
id: convertUTCToLocal
title: "_convertUTCToLocal"
sidebar_label: "_convertUTCToLocal"
description: "Converts a UTC timestamp (with or without Z) into a local Date object based on the system's timezone."
---

# `_convertUTCToLocal`

Converts a UTC timestamp (with or without Z) into a local Date object based on the system's timezone.

## Usage

```ts
import { _convertUTCToLocal } from 'react-js-plugins';

const local = _convertUTCToLocal('2022-11-24T12:15:50Z');
console.log(local);
// Mon Nov 24 2022 17:45:50 GMT+0530 (India Standard Time)
```

:::tip
`_convertUTCToLocal` is part of the **Date & Time** group. It is fully type-safe and works across all modern browsers.
:::
