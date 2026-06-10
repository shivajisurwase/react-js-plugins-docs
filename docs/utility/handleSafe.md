---
id: handleSafe
title: "_handleSafe"
sidebar_label: "_handleSafe"
description: "Executes a synchronous or asynchronous action safely, handling errors and an optional finally block without breaking the application."
---

# `_handleSafe`

Executes a synchronous or asynchronous action safely, handling errors and an optional finally block without breaking the application.

## Usage

```ts
import { _handleSafe } from 'react-js-plugins';

await _handleSafe(
  async () => {
    await someAsyncTask();
  },
  (error) => {
    console.error('Error occurred:', error);
  },
  () => {
    console.log('Cleanup after execution');
  }
);
```

:::tip
`_handleSafe` is part of the **Utility & Helpers** group. It is fully type-safe and works across all modern browsers.
:::
