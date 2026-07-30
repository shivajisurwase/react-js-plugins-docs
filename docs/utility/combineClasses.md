---
id: combineClasses
title: "_combineClasses"
sidebar_label: "_combineClasses"
description: "Combines multiple class name values (strings, conditionals, arrays) into a single space-separated className string."
---

# `_combineClasses`

Combines multiple class name values (strings, conditionals, arrays) into a single space-separated className string.

## Usage

```ts
import { _combineClasses } from 'react-js-plugins';

_combineClasses('btn', isActive && 'btn-active', ['extra-class']);
// 'btn btn-active extra-class'
```

:::tip
`_combineClasses` is part of the **Utility & Helpers** group. It is fully type-safe and works across all modern browsers.
:::
