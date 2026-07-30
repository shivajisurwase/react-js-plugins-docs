---
id: executeJsonLogic
title: "_executeJsonLogic"
sidebar_label: "_executeJsonLogic"
description: "Evaluates a JsonLogic rule object against a data object and returns the result."
---

# `_executeJsonLogic`

Evaluates a JsonLogic rule object against a data object and returns the result.

## Usage

```ts
import { _executeJsonLogic } from 'react-js-plugins';

_executeJsonLogic({ '==': [{ var: 'status' }, 'active'] }, { status: 'active' });
// true
```

:::tip
`_executeJsonLogic` is part of the **Utility & Helpers** group. It is fully type-safe and works across all modern browsers.
:::
