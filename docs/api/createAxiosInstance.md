---
id: createAxiosInstance
title: "createAxiosInstance"
sidebar_label: "createAxiosInstance"
description: "Creates a preconfigured Axios instance for authenticated API calls with automatic date formatting, optional encryption/decryption, data transformation, enhanced security, and built-in error handling."
---

# `createAxiosInstance`

Creates a preconfigured Axios instance for authenticated API calls with automatic date formatting, optional encryption/decryption, data transformation, enhanced security, and built-in error handling.

## Usage

```ts
import { createAxiosInstance } from 'react-js-plugins';

const apiPrivate = createAxiosInstance({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 30000,
  withCredentials: true,
  enableDateTransform: true,
  transformRequest: (data) => transform(data),
  transformResponse: (data) => transform(data),
  handleAuthError: async (instance, originalRequest, error) => {
    console.error('API Error:', error.message);
  },
});
```

:::tip
`createAxiosInstance` is part of the **API & Networking** group. It is fully type-safe and works across all modern browsers.
:::
