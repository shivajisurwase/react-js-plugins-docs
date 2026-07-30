---
id: handlePermissions
title: "_handlePermissions"
sidebar_label: "_handlePermissions"
description: "Returns a new menu array with the target item's permission set for a given key, auto-syncing any \"read\" permission key and recomputing its assigned state."
---

# `_handlePermissions`

Returns a new menu array with the target item's permission set for a given key, auto-syncing any "read" permission key and recomputing its assigned state.

## Usage

```ts
import { _handlePermissions } from 'react-js-plugins';

const updated = _handlePermissions(menuList, targetMenuObj, 'write', true);
```

:::tip
`_handlePermissions` is part of the **Utility & Helpers** group. It is fully type-safe and works across all modern browsers.
:::
