---
id: reports
title: Reports & Analytics
sidebar_label: Reports
---

# Reports & Analytics Queries

## Workflow completion rate
```sql
SELECT
    w.WorkflowName,
    COUNT(*)                                              AS TotalInstances,
    SUM(CASE WHEN wi.WorkflowCompletionPercent = 100 THEN 1 ELSE 0 END) AS Completed,
    AVG(wi.WorkflowCompletionPercent)                    AS AvgCompletion
FROM   [GlowConfigDev].[Glow].[WorkflowInstances] wi
JOIN   [GlowConfigDev].[Glow].[Workflows]          w ON w.WorkflowKey = wi.WorkflowKey
WHERE  wi.IsDisabled = 0
GROUP BY w.WorkflowName
ORDER BY TotalInstances DESC;
```

## Instances created per month
```sql
SELECT
    FORMAT(CreatedOn, 'yyyy-MM') AS Month,
    COUNT(*)                     AS Instances
FROM   [GlowConfigDev].[Glow].[WorkflowInstances]
WHERE  WorkflowKey = '<WorkflowKey>'
GROUP BY FORMAT(CreatedOn, 'yyyy-MM')
ORDER BY Month DESC;
```

## Steps that take the longest
```sql
SELECT
    wst.StepName,
    AVG(DATEDIFF(HOUR, wis.CreatedOn, GETDATE())) AS AvgHoursAtStep,
    COUNT(*)                                       AS TimesSeen
FROM   [GlowConfigDev].[Glow].[WorkflowInstanceSteps] wis
JOIN   [GlowConfigDev].[Glow].[WorkflowSteps]          wst
       ON wst.WorkflowStepKey = wis.WorkflowStepKey
WHERE  wst.WorkflowKey = '<WorkflowKey>'
GROUP BY wst.StepName
ORDER BY AvgHoursAtStep DESC;
```
