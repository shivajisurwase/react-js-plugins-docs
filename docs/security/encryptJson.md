---
id: encryptJson
title: "_encryptJson"
sidebar_label: "_encryptJson"
description: "Encrypts a JSON object using AES encryption with a secret key."
---

# `_encryptJson`

Encrypts a JSON object using AES encryption with a secret key.

## Usage

```ts
import { _encryptJson } from 'react-js-plugins';

const encrypted = _encryptJson({ name: 'John' }, 'secret123');
```

:::tip
`_encryptJson` is part of the **Security & Encryption** group. It is fully type-safe and works across all modern browsers.
:::
