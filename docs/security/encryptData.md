---
id: encryptData
title: "_encryptData"
sidebar_label: "_encryptData"
description: "Encrypts payload or data using AES encryption with a static IV."
---

# `_encryptData`

Encrypts payload or data using AES encryption with a static IV.

## Usage

```ts
import { _encryptData } from 'react-js-plugins';

const result = _encryptData({
  data: { userId: 123, role: 'admin' },
  secretKey: 'Base64EncodedSecretKey',
  iv: 'Base64EncodedIV',
});
```

:::tip
`_encryptData` is part of the **Security & Encryption** group. It is fully type-safe and works across all modern browsers.
:::
