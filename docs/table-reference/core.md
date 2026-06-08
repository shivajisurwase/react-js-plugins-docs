---
id: core
title: Core Tables
sidebar_label: Core Tables
---

# Core Tables

The three tables that form the root of every workflow.

---

## Workflows {#workflows}

The root record. Everything else in the system hangs off `WorkflowKey`.

**Table:** `[GlowConfigDev].[Glow].[Workflows]`

| Field | Type | Key | Description |
|---|---|---|---|
| `WorkflowKey` | nvarchar(36) | PK | Unique workflow identifier |
| `WorkflowGroupKey` | nvarchar(36) | FK → WorkflowGroups | Group this workflow belongs to |
| `WorkflowName` | nvarchar(100) | | Human-readable name |
| `WorkflowCode` | nvarchar(10) | | Short code, e.g. `LEV` |
| `WorkflowContextKey` | nvarchar(36) | FK → WorkflowContexts | Data shape template |
| `AllowMultipleActiveInstances` | bit | | `1` = many simultaneous runs allowed |
| `Description` | nvarchar(MAX) | | Long description |
| `IsDisabled` | bit | | Soft delete flag |
| `CreatedOn` | datetime | | |
| `CreatedBy` | nvarchar(36) | | |

```sql
SELECT * FROM [GlowConfigDev].[Glow].[Workflows]
WHERE  IsDisabled = 0
ORDER BY WorkflowName;
```

---

## WorkflowGroups {#workflowgroups}

Organises workflows by application area (e.g. HR, Finance, Operations).

**Table:** `[GlowConfigDev].[Glow].[WorkflowGroups]`

| Field | Type | Key | Description |
|---|---|---|---|
| `WorkflowGroupKey` | nvarchar(36) | PK | Unique group identifier |
| `AppKey` | nvarchar(36) | | App this group belongs to |
| `GroupName` | nvarchar(100) | | e.g. "HR Workflows" |
| `CreatedOn` | datetime | | |
| `CreatedBy` | nvarchar(36) | | |

```sql
SELECT * FROM [GlowConfigDev].[Glow].[WorkflowGroups]
ORDER BY GroupName;
```

---

## WorkflowContexts {#workflowcontexts}

Defines the JSON data template for a workflow. The `ContextJSONTemplate` field holds the shape of external data the workflow operates on.

**Table:** `[GlowConfigDev].[Glow].[WorkflowContexts]`

| Field | Type | Key | Description |
|---|---|---|---|
| `WorkflowContextKey` | nvarchar(36) | PK | Unique context identifier |
| `AppKey` | nvarchar(36) | | App this context belongs to |
| `ContextName` | nvarchar(100) | | e.g. "Employee Context" |
| `ContextJSONTemplate` | nvarchar(MAX) | | JSON schema e.g. `{"EmployeeId":"","Department":""}` |
| `CreatedOn` | datetime | | |
| `CreatedBy` | nvarchar(36) | | |

```sql
SELECT WorkflowContextKey, ContextName, ContextJSONTemplate
FROM   [GlowConfigDev].[Glow].[WorkflowContexts]
ORDER BY ContextName;
```

:::tip
The `ContextJSONTemplate` is used at runtime to populate the `WorkflowContextCode` field in `WorkflowInstances`, linking the instance to the real-world entity (e.g. EmployeeId = `EMP001`).
:::
