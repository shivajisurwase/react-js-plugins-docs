---
id: LazyLoader
title: "LazyLoader"
sidebar_label: "LazyLoader"
description: "Wraps React.lazy around a dynamic import and returns a component that renders it inside a Suspense boundary (with a themed loading screen and NProgress bar) and an ErrorBoundary that auto-reloads the page on error in production."
---

# `LazyLoader`

Wraps React.lazy around a dynamic import and returns a component that renders it inside a Suspense boundary (with a themed loading screen and NProgress bar) and an ErrorBoundary that auto-reloads the page on error in production.

## Usage

```ts
import { LazyLoader } from 'react-js-plugins';

import { Routes, Route } from 'react-router-dom';

const Dashboard = LazyLoader(() => import('./pages/Dashboard'));

function App() {
  return (
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}
```

:::tip
`LazyLoader` is part of the **Lazy Loading & Theming** group. It is fully type-safe and works across all modern browsers.
:::
