---
id: processes
title: Processes & Automation
sidebar_label: Processes (Automation)
---

# Processes & Automation

A **Process** is an automated step — the system runs it automatically without any human action.

---

## The three assignment types compared

| Type | Who acts | Example |
|---|---|---|
| **User** | A specific named person logs in and acts | "Only Jane can approve" |
| **Team** | Any member of a team picks it up | "Any HR member can approve" |
| **Process** | Nobody — system runs it automatically | "Auto-check outstanding dues" |

---

## Table: WorkflowProcesses

```sql
SELECT * FROM [GlowConfigDev].[Glow].[WorkflowProcesses];
```

| Field | Purpose |
|---|---|
| `WorkflowProcessKey` | Unique ID of the process |
| `AppKey` | Which app this process belongs to |
| `ProcessName` | Name the backend uses to map to actual code |
| `ProcessDescription` | Human-readable description |

### Example data
| ProcessName | ProcessDescription |
|---|---|
| Update RelayCSP | Updates records in the RelayCSP external system |
| Validate outstanding dues | Checks finance DB for any unpaid dues |

---

## How a process step works — backend flow

```mermaid
sequenceDiagram
    participant C as Connector fires
    participant BE as Backend
    participant DB as Database
    participant P as Process (job/API)

    C->>BE: Move to next step
    BE->>DB: INSERT WorkflowInstanceSteps (with WorkflowProcessKey)
    BE->>DB: SELECT AssignedToProcessKey FROM WorkflowSteps
    DB-->>BE: ProcessKey = 05A9ABDE... (NOT NULL)
    BE->>DB: SELECT ProcessName FROM WorkflowProcesses
    DB-->>BE: "Validate outstanding dues"
    BE->>P: Execute process automatically
    P-->>BE: Result = PASS / FAIL
    BE->>DB: Evaluate ConnectorCriteria with result
    BE->>DB: UPDATE WorkflowInstances (new status, completion%)
```

---

## Backend decision logic

```js
// Pseudocode — backend StepProcessor
const step = await db.query(
  `SELECT AssignedToUserKey, AssignedToTeamKey,
          AssignedToProcessKey, AssignedToRelationshipKey
   FROM WorkflowSteps WHERE WorkflowStepKey = ?`, [stepKey]
);

if (step.AssignedToUserKey)     → assign to user, wait for manual action
if (step.AssignedToTeamKey)     → assign to team, wait for manual action
if (step.AssignedToProcessKey)  → auto-trigger process NOW
if (step.AssignedToRelationshipKey) → resolve relationship, assign user
```

:::info Key rule
**NULL = wait for human. NOT NULL = run automatically.**
The backend checks `AssignedToProcessKey` first. If it has a value, no human ever sees this step.
:::

---

## Connecting a process to a step

In `WorkflowSteps`, set `AssignedToProcessKey` to the `WorkflowProcessKey` from `WorkflowProcesses`:

```sql
-- Link a process to a step
UPDATE [GlowConfigDev].[Glow].[WorkflowSteps]
SET    AssignedToProcessKey = '05A9ABDE-783F-494C-BA63-E34D04817E90'
WHERE  WorkflowStepKey      = '<your-step-key>';
```

---

## Audit trail for process steps

When a process step executes, `WorkflowInstanceSteps` records the `WorkflowProcessKey` so you have a permanent audit trail:

```sql
-- See all process executions for an instance
SELECT
    wp.ProcessName,
    wis.CreatedOn AS ExecutedAt,
    wis.UserKey
FROM   [GlowConfigDev].[Glow].[WorkflowInstanceSteps] wis
JOIN   [GlowConfigDev].[Glow].[WorkflowProcesses]     wp
         ON wp.WorkflowProcessKey = wis.WorkflowProcessKey
WHERE  wis.WorkflowInstanceKey = '<instance-key>'
AND    wis.WorkflowProcessKey IS NOT NULL;
```
