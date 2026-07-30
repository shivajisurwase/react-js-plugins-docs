---
id: parseValue
title: "_parseValue"
sidebar_label: "_parseValue"
description: "Parses a raw criteria value into its appropriate JavaScript type (number, boolean, date, etc.) based on the field's declared type."
---

# `_parseValue`

Parses a raw criteria value into its appropriate JavaScript type (number, boolean, date, etc.) based on the field's declared type.

## Usage

```ts
import { _parseValue } from 'react-js-plugins';

_parseValue('123', 'number'); // 123
```

:::tip
`_parseValue` is part of the **Criteria Builder** group. It is fully type-safe and works across all modern browsers.
:::
