---
id: escapeHTML
title: "_escapeHTML"
sidebar_label: "_escapeHTML"
description: "Escapes special HTML characters to prevent injection or rendering issues."
---

# `_escapeHTML`

Escapes special HTML characters to prevent injection or rendering issues.

## Usage

```ts
import { _escapeHTML } from 'react-js-plugins';

const safeHTML = _escapeHTML('<div class="test">Tom & Jerry</div>');
// '&lt;div class=&quot;test&quot;&gt;Tom &amp; Jerry&lt;/div&gt;'
```

:::tip
`_escapeHTML` is part of the **Security & Encryption** group. It is fully type-safe and works across all modern browsers.
:::
