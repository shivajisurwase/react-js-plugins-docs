---
id: actions-permissions
title: Actions & Form Permissions
sidebar_label: Actions & Permissions
---

# Actions & Form Permissions

## WorkflowActions
Define buttons like Submit, Approve, Reject in `WorkflowActions`.
Link them to specific steps via `WorkflowActionStepMappings`.

## Form Permissions (AccessType)
Control field visibility per step using `WorkflowFormPermissions`.

| AccessType | Meaning |
|---|---|
| `Write` | Field is editable at this step |
| `Read` | Field is visible but read-only |
| `Hidden` | Field is not shown |

```sql
-- See all permissions for a workflow
SELECT q.QuestionText, ws.StepName, wfp.AccessType
FROM   [GlowConfigDev].[Glow].[WorkflowFormPermissions] wfp
JOIN   [GlowConfigDev].[Glow].[Questions]      q  ON q.QuestionKey      = wfp.QuestionKey
JOIN   [GlowConfigDev].[Glow].[WorkflowSteps]  ws ON ws.WorkflowStepKey = wfp.WorkflowStepKey
WHERE  q.WorkflowKey = '<WorkflowKey>'
ORDER BY ws.StepName, q.SortOrder;
```
