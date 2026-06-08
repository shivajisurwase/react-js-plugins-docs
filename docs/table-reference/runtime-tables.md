---
id: runtime-tables
title: Runtime Tables
sidebar_label: Runtime Tables
---

# Runtime Tables

Created when a workflow executes. Records every action, transition, and answer.

---

## WorkflowInstances {#workflowinstances}

One row per real-world execution of a workflow.

**Table:** `[GlowConfigDev].[Glow].[WorkflowInstances]`

| Field | Type | Key | Description |
|---|---|---|---|
| `WorkflowInstanceKey` | nvarchar(36) | PK | Unique instance ID |
| `WorkflowKey` | nvarchar(36) | FK → Workflows | Which workflow blueprint |
| `WorkflowStatusKey` | nvarchar(36) | FK → WorkflowStatus | Current status |
| `WorkflowInstanceName` | nvarchar(100) | | e.g. "John's Leave #4521" |
| `WorkflowCompletionPercent` | int | | 0–100 progress |
| `WorkflowContextCode` | nvarchar(100) | | Links to real entity (e.g. EmployeeId) |
| `IsDisabled` | bit | | Soft delete |
| `CreatedOn` | datetime | | When the instance was started |

```sql
-- All active instances for a workflow
SELECT wi.WorkflowInstanceName, ws.StatusName,
       wi.WorkflowCompletionPercent, wi.CreatedOn
FROM   [GlowConfigDev].[Glow].[WorkflowInstances]    wi
LEFT JOIN [GlowConfigDev].[Glow].[WorkflowStatus]    ws
       ON ws.WorkflowStatusKey = wi.WorkflowStatusKey
WHERE  wi.WorkflowKey  = '<WorkflowKey>'
AND    wi.IsDisabled   = 0
ORDER BY wi.CreatedOn DESC;
```

---

## WorkflowInstanceSteps {#workflowinstancesteps}

Records every step transition — the complete audit trail.

**Table:** `[GlowConfigDev].[Glow].[WorkflowInstanceSteps]`

| Field | Type | Key | Description |
|---|---|---|---|
| `WorkflowInstanceStepKey` | nvarchar(36) | PK | |
| `WorkflowInstanceKey` | nvarchar(36) | FK → WorkflowInstances | Which instance |
| `WorkflowStepKey` | nvarchar(36) | FK → WorkflowSteps | Which step was entered |
| `WorkflowConnectorKey` | nvarchar(36) | FK → WorkflowConnectors | Which connector fired |
| `WorkflowActionKey` | nvarchar(36) | FK → WorkflowActions | What action was taken |
| `UserKey` | nvarchar(36) | | Who acted |
| `WorkflowTeamKey` | nvarchar(36) | FK → WorkflowTeams | Which team handled it |
| `WorkflowProcessKey` | nvarchar(36) | FK → WorkflowProcesses | Which process ran (automated) |
| `RelationshipKey` | nvarchar(36) | FK → Relationships | Relationship used |
| `CreatedOn` | datetime | | Timestamp of the action |

---

## WorkflowInstanceResponses {#workflowinstanceresponses}

Stores every form answer. The correct typed column is populated based on the question type.

**Table:** `[GlowConfigDev].[Glow].[WorkflowInstanceResponses]`

| Field | Type | Key | Description |
|---|---|---|---|
| `WorkflowInstanceResponseKey` | nvarchar(36) | PK | |
| `WorkflowInstanceKey` | nvarchar(36) | FK → WorkflowInstances | Which instance |
| `QuestionsKey` | nvarchar(36) | FK → Questions | Which question was answered |
| `AnswerOptionKey` | nvarchar(36) | FK → QuestionOptions | Selected option (for dropdowns) |
| `AnswerText` | nvarchar(MAX) | | Free-text answer |
| `AnswerNumber` | float | | Numeric answer |
| `AnswerDate` | datetime | | Date answer |
| `AnswerBoolean` | bit | | Yes/No answer |

```sql
-- All answers for an instance with question labels
SELECT q.QuestionText, qt.QuestionType,
       qo.OptionText   AS SelectedOption,
       wir.AnswerText, wir.AnswerNumber,
       wir.AnswerDate,  wir.AnswerBoolean
FROM   [GlowConfigDev].[Glow].[WorkflowInstanceResponses] wir
JOIN   [GlowConfigDev].[Glow].[Questions]      q  ON q.QuestionKey       = wir.QuestionsKey
JOIN   [GlowConfigDev].[Glow].[QuestionTypes]  qt ON qt.QuestionTypeKey  = q.QuestionTypeKey
LEFT JOIN [GlowConfigDev].[Glow].[QuestionOptions] qo ON qo.QuestionOptionKey = wir.AnswerOptionKey
WHERE  wir.WorkflowInstanceKey = '<instance-key>'
ORDER BY q.SortOrder;
```
