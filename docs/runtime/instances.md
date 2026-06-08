---
id: instances
title: Workflow Instances
sidebar_label: Instances
---

# Workflow Instances

One `WorkflowInstance` row per real-world execution. Tracks status and completion %.

```sql
SELECT wi.WorkflowInstanceName, ws.StatusName, wi.WorkflowCompletionPercent, wi.CreatedOn
FROM   [GlowConfigDev].[Glow].[WorkflowInstances]  wi
LEFT JOIN [GlowConfigDev].[Glow].[WorkflowStatus]  ws ON ws.WorkflowStatusKey = wi.WorkflowStatusKey
WHERE  wi.WorkflowKey = '<WorkflowKey>' AND wi.IsDisabled = 0
ORDER BY wi.CreatedOn DESC;
```
