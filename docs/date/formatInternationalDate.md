---
id: formatInternationalDate
title: "_formatInternationalDate"
sidebar_label: "_formatInternationalDate"
description: "Formats a date according to locale, timezone, and preset or custom format."
---

# `_formatInternationalDate`

Formats a date according to locale, timezone, and preset or custom format.

## Usage

```ts
import { _formatInternationalDate } from 'react-js-plugins';

const formatted = _formatInternationalDate('2024-07-09T10:00:00Z', {
  country: 'IN',
  timezone: 'Asia/Kolkata',
  format: 'DATETIME_SHORT',
}); // '9/7/2024, 3:30 pm'
```

:::tip
`_formatInternationalDate` is part of the **Date & Time** group. It is fully type-safe and works across all modern browsers.
:::
