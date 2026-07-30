---
id: formatTimeAgo
title: "_formatTimeAgo"
sidebar_label: "_formatTimeAgo"
description: "Formats a date as a relative 'time ago' string (e.g. '5 minutes ago')."
---

# `_formatTimeAgo`

Formats a date as a relative 'time ago' string (e.g. '5 minutes ago').

## Usage

```ts
import { _formatTimeAgo } from 'react-js-plugins';

_formatTimeAgo(new Date(Date.now() - 5 * 60000)); // '5 minutes ago'
```

:::tip
`_formatTimeAgo` is part of the **String Utilities** group. It is fully type-safe and works across all modern browsers.
:::
