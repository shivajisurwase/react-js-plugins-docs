---
id: decryptData
title: "_decryptData"
sidebar_label: "_decryptData"
description: "Decrypts encrypted data (produced by _encryptData) back into the original string or object."
---

# `_decryptData`

Decrypts encrypted data (produced by _encryptData) back into the original string or object.

## Usage

```ts
import { _decryptData } from 'react-js-plugins';

const result = _decryptData({
  data: 'U2FsdGVkX1+wZyF1ZmFjN1pnWlZ5YVhT0sw==',
  secretKey: 'Base64EncodedSecretKey',
  iv: 'Base64EncodedIV',
});
```

:::tip
`_decryptData` is part of the **Security & Encryption** group. It is fully type-safe and works across all modern browsers.
:::
