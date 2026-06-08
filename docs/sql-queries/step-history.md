---
id: step-history
title: Step History & Audit Trail
sidebar_label: Step History
---

# Step History & Audit Trail

Queries to trace exactly what happened in any workflow instance — who acted, which step, which connector fired, and when.

---

## 1. Full step history for one instance

```sql
SELECT
    wst.StepName,
    wa.ActionName        AS ActionTaken,
    wis.UserKey          AS ActedByUser,
    wt.TeamName          AS ActedByTeam,
    wp.ProcessName       AS AutoProcess,
    wis.CreatedOn        AS StepEnteredOn
FROM   [GlowConfigDev].[Glow].[WorkflowInstanceSteps]  wis
JOIN   [GlowConfigDev].[Glow].[WorkflowSteps]          wst
         ON wst.WorkflowStepKey    = wis.WorkflowStepKey
LEFT JOIN [GlowConfigDev].[Glow].[WorkflowActions]     wa
         ON wa.WorkflowActionKey   = wis.WorkflowActionKey
LEFT JOIN [GlowConfigDev].[Glow].[WorkflowTeams]       wt
         ON wt.WorkflowTeamKey     = wis.WorkflowTeamKey
LEFT JOIN [GlowConfigDev].[Glow].[WorkflowProcesses]   wp
         ON wp.WorkflowProcessKey  = wis.WorkflowProcessKey
WHERE  wis.WorkflowInstanceKey = '<WorkflowInstanceKey>'
AND    wis.IsDisabled = 0
ORDER BY wis.CreatedOn ASC;
```

---

## 2. All answers submitted in one instance

```sql
SELECT
    q.QuestionText,
    q.QuestionReference,
    qt.QuestionType,
    qo.OptionText        AS SelectedOption,
    wir.AnswerText,
    wir.AnswerNumber,
    wir.AnswerDate,
    wir.AnswerBoolean,
    wir.CreatedOn
FROM   [GlowConfigDev].[Glow].[WorkflowInstanceResponses]  wir
JOIN   [GlowConfigDev].[Glow].[Questions]                  q
         ON q.QuestionKey        = wir.QuestionsKey
JOIN   [GlowConfigDev].[Glow].[QuestionTypes]              qt
         ON qt.QuestionTypeKey   = q.QuestionTypeKey
LEFT JOIN [GlowConfigDev].[Glow].[QuestionOptions]         qo
         ON qo.QuestionOptionKey = wir.AnswerOptionKey
WHERE  wir.WorkflowInstanceKey = '<WorkflowInstanceKey>'
AND    wir.IsDisabled = 0
ORDER BY q.SortOrder;
```

---

## 3. Full instance summary (single power query)

```sql
SELECT
    w.WorkflowName,
    wi.WorkflowInstanceName,
    ws_status.StatusName          AS CurrentStatus,
    wi.WorkflowCompletionPercent  AS Completion,
    wi.WorkflowContextCode,
    wst.StepName                  AS CurrentStep,
    wa.ActionName                 AS LastAction,
    wis.UserKey                   AS LastActedBy,
    wis.CreatedOn                 AS LastActionOn
FROM   [GlowConfigDev].[Glow].[WorkflowInstances]       wi
JOIN   [GlowConfigDev].[Glow].[Workflows]                w
         ON w.WorkflowKey = wi.WorkflowKey
LEFT JOIN [GlowConfigDev].[Glow].[WorkflowStatus]        ws_status
         ON ws_status.WorkflowStatusKey = wi.WorkflowStatusKey
OUTER APPLY (
    SELECT TOP 1
        wis_i.WorkflowStepKey,
        wis_i.WorkflowActionKey,
        wis_i.UserKey,
        wis_i.CreatedOn
    FROM [GlowConfigDev].[Glow].[WorkflowInstanceSteps] wis_i
    WHERE wis_i.WorkflowInstanceKey = wi.WorkflowInstanceKey
    AND   wis_i.IsDisabled = 0
    ORDER BY wis_i.CreatedOn DESC
) wis
LEFT JOIN [GlowConfigDev].[Glow].[WorkflowSteps]         wst
         ON wst.WorkflowStepKey   = wis.WorkflowStepKey
LEFT JOIN [GlowConfigDev].[Glow].[WorkflowActions]       wa
         ON wa.WorkflowActionKey  = wis.WorkflowActionKey
WHERE  wi.WorkflowKey  = '<WorkflowKey>'
AND    wi.IsDisabled   = 0
ORDER BY wi.CreatedOn  DESC;
```
