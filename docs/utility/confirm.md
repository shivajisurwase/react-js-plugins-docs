---
id: confirm
title: "_confirm"
sidebar_label: "_confirm"
description: "Shows a customizable confirm modal."
---

# `_confirm`

Shows a customizable confirm modal.

## Usage

```ts
import { _confirm } from 'react-js-plugins';

const confirmed = await _confirm({
  title: 'Are you sure?',
  text: 'Do you really want to delete this item?',
  icon: 'warning',
  confirmButtonText: 'Yes, delete it',
  cancelButtonText: 'No, cancel',
});

if (confirmed) {
  // proceed with delete
} else {
  // cancelled
}
```

:::tip
`_confirm` is part of the **Utility & Helpers** group. It is fully type-safe and works across all modern browsers.
:::
