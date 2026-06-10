---
id: getTypedState
title: "_getTypedState"
sidebar_label: "_getTypedState"
description: "Returns the current navigation state with TypeScript type safety."
---

# `_getTypedState`

Returns the current navigation state with TypeScript type safety.

## Usage

```ts
import { _getTypedState } from 'react-js-plugins';

interface UserState { name: string; age: number; }
_getTypedState<UserState>(); // Returns typed state or null
```

:::tip
`_getTypedState` is part of the **Browser & Storage** group. It is fully type-safe and works across all modern browsers.
:::
