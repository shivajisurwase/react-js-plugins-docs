---
id: globalizeDateTime
title: "_globalizeDateTime"
sidebar_label: "_globalizeDateTime"
description: "Converts a date/time to a specific time zone and format."
---

# `_globalizeDateTime`

Converts a date/time to a specific time zone and format.

## Usage

```ts
import { _globalizeDateTime } from 'react-js-plugins';

const localized = _globalizeDateTime('2024-07-09T12:00:00', {
  timeZone: 'Asia/Kolkata',
  format: 'yyyy-MM-dd HH:mm',
}); // '2024-07-09 17:30'
```

:::tip
`_globalizeDateTime` is part of the **Date & Time** group. It is fully type-safe and works across all modern browsers.
:::
