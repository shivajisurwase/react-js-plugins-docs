---
id: handleApi
title: "_handleApi"
sidebar_label: "_handleApi"
description: "Wraps an API call with success and error handling, executing the appropriate callback based on the result."
---

# `_handleApi`

Wraps an API call with success and error handling, executing the appropriate callback based on the result.

## Usage

```ts
import { _handleApi } from 'react-js-plugins';

_handleApi(
  getDetails({ name: 'sia' }),
  (res) => console.log(res),
  (err) => console.error(err)
);
```

:::tip
`_handleApi` is part of the **Utility & Helpers** group. It is fully type-safe and works across all modern browsers.
:::
