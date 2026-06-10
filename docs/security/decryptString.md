---
id: decryptString
title: "_decryptString"
sidebar_label: "_decryptString"
description: "Decrypts an AES-encrypted string using the provided IV and secret key."
---

# `_decryptString`

Decrypts an AES-encrypted string using the provided IV and secret key.

## Usage

```ts
import { _decryptString } from 'react-js-plugins';

const plainText = _decryptString(ciphertext, iv, 'secretKey');
```

:::tip
`_decryptString` is part of the **Security & Encryption** group. It is fully type-safe and works across all modern browsers.
:::
