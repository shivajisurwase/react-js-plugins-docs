---
id: steps-vs-connectors
title: Steps vs Connectors
sidebar_label: Steps vs Connectors
---

# Steps vs Connectors

This is the most important concept in Glow. Once you understand this, everything else makes sense.

---

## The simple analogy

| Concept | Real-world analogy | In Glow |
|---|---|---|
| **Step** | A bus stop — where you wait and work gets done | A stage in the workflow. Someone is assigned and performs an action here. |
| **Connector** | A bus route between stops — with a condition | The arrow between stages. Only opens when its condition is true. |

---

## Steps — the nodes

A **Step** is a stage where the workflow pauses and a person (or process) acts.

**Table:** `Glow.WorkflowSteps`

| Field | Purpose |
|---|---|
| `WorkflowStepKey` | Unique ID of this step |
| `WorkflowKey` | Which workflow this step belongs to |
| `StepName` | Human-readable name (e.g. "Manager Approval") |
| `StepCode` | Short code (e.g. "APRMAN") |
| `AssignedToUserKey` | Specific user handles this step |
| `AssignedToTeamKey` | Any member of this team handles it |
| `AssignedToProcessKey` | Automated — system runs this process |
| `AssignedToRelationshipKey` | Assigned via a relationship rule |

:::note
Only ONE assignment field is set per step. The backend checks them in order to decide who handles the step.
:::

---

## Connectors — the edges

A **Connector** is a directed arrow from one step to another. It only fires when its condition is met.

**Table:** `Glow.WorkflowConnectors`

| Field | Purpose |
|---|---|
| `WorkflowConnectorKey` | Unique ID of this connector/arrow |
| `SourceWorkflowStepKey` | The step this arrow leaves from |
| `TargetWorkflowStepKey` | The step this arrow goes to (NULL = end) |
| `ConnectorCriteria` | The condition — e.g. `{Action}='Approve'` |
| `WorkflowStatusKey` | Status to apply when this connector fires |
| `CompletionPercent` | Progress % after this connector fires |

---

## Leave Application example

From the `Leave Application` workflow (WorkflowKey: `3c4689cb...`):

### Steps
```
3761743a  →  Submit Leave Request   (SUBLEAVE)  — no assignment
d262785d  →  Manager Approval       (APRMAN)    — assigned to user 2CEA9C8B
d3132cb2  →  HR Approve             (HRAPR)     — assigned to team A8F5EBF7
```

### Connectors (all 6)
```
7d49a1ae  Submit Leave Request  →  Manager Approval     {Action}='Submit'           25%
b849a73c  Manager Approval      →  HR Approve           {Action}='Approve'          50%
1b66d2b9  Manager Approval      →  NULL (end)           {Action}='Reject'           100%
8482c30f  HR Approve            →  NULL (end)           {Action}='Approve'          100%
a170b09f  HR Approve            →  NULL (end)           {Action}='Reject'           100%
fa71086a  HR Approve            →  Submit Leave Request {Action}='Reject' && dept=HR 10%
```

### Flow diagram
```mermaid
flowchart TD
    S1["📝 Submit Leave Request\n3761...bebc"]
    S2["👤 Manager Approval\nd262...675"]
    S3["👥 HR Approve\nd3132...e8"]
    END_REJ1(["❌ Rejected"])
    END_APP(["✅ Approved"])
    END_REJ2(["❌ Rejected"])
    BACK["↩️ Back to start"]

    S1 -->|"{Action}='Submit' · 25%"| S2
    S2 -->|"{Action}='Approve' · 50%"| S3
    S2 -->|"{Action}='Reject' · 100%"| END_REJ1
    S3 -->|"{Action}='Approve' · 100%"| END_APP
    S3 -->|"{Action}='Reject' · 100%"| END_REJ2
    S3 -->|"{Action}='Reject' && dept=HR · 10%"| S1
```

---

## NULL target = end of workflow

When `TargetWorkflowStepKey` is `NULL`, the workflow **terminates**. There is no special "End" step in the database — `NULL` is the signal.

```sql
-- Find all terminal connectors for a workflow
SELECT ConnectorName, ConnectorCriteria, CompletionPercent
FROM   [GlowConfigDev].[Glow].[WorkflowConnectors]
WHERE  WorkflowKey            = '3c4689cb-b473-41f7-9a33-beda7f911992'
AND    TargetWorkflowStepKey  IS NULL;
```

---

## One step can have multiple connectors

`Manager Approval` has **two** connectors leaving it:
- Approve → moves forward to HR
- Reject → ends the workflow

This is how **branching** works in Glow. You add multiple connectors from the same source step, each with a different `ConnectorCriteria`.
