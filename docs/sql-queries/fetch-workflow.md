---
id: fetch-workflow
title: Fetch Workflow Data
sidebar_label: Fetch Workflow
---

# Fetch Workflow Data

All queries to read a complete workflow and its related data.

Replace `'3c4689cb-b473-41f7-9a33-beda7f911992'` with your own `WorkflowKey`.

---

## 1. Fetch the workflow root

```sql
SELECT WorkflowKey, WorkflowName, WorkflowCode,
       WorkflowGroupKey, WorkflowContextKey,
       AllowMultipleActiveInstances, Description, IsDisabled
FROM   [GlowConfigDev].[Glow].[Workflows]
WHERE  WorkflowKey = '3c4689cb-b473-41f7-9a33-beda7f911992';
```

---

## 2. Workflow context (data template)

```sql
SELECT WorkflowContextKey, ContextName, ContextJSONTemplate
FROM   [GlowConfigDev].[Glow].[WorkflowContexts]
WHERE  WorkflowContextKey = (
  SELECT WorkflowContextKey FROM [GlowConfigDev].[Glow].[Workflows]
  WHERE  WorkflowKey = '3c4689cb-b473-41f7-9a33-beda7f911992'
);
```

---

## 3. All steps with assignment info

```sql
SELECT WorkflowStepKey, StepName, StepCode,
       AssignedToUserKey, AssignedToTeamKey,
       AssignedToRelationshipKey, AssignedToProcessKey
FROM   [GlowConfigDev].[Glow].[WorkflowSteps]
WHERE  WorkflowKey = '3c4689cb-b473-41f7-9a33-beda7f911992'
AND    IsDisabled  = 0
ORDER BY StepName;
```

---

## 4. All connectors with step names (joined)

```sql
SELECT
    wc.ConnectorName,
    wc.ConnectorCriteria,
    src.StepName  AS SourceStep,
    tgt.StepName  AS TargetStep,
    ws.StatusName AS StatusApplied,
    wc.CompletionPercent
FROM   [GlowConfigDev].[Glow].[WorkflowConnectors]  wc
JOIN   [GlowConfigDev].[Glow].[WorkflowSteps]        src ON src.WorkflowStepKey = wc.SourceWorkflowStepKey
LEFT JOIN [GlowConfigDev].[Glow].[WorkflowSteps]     tgt ON tgt.WorkflowStepKey = wc.TargetWorkflowStepKey
LEFT JOIN [GlowConfigDev].[Glow].[WorkflowStatus]    ws  ON ws.WorkflowStatusKey = wc.WorkflowStatusKey
WHERE  wc.WorkflowKey = '3c4689cb-b473-41f7-9a33-beda7f911992'
AND    wc.IsDisabled  = 0;
```

---

## 5. Full form structure (sections → groups → questions)

```sql
SELECT
    qs.QuestionSectionName,
    qs.SortOrder       AS SectionOrder,
    qg.QuestionGroupName,
    qg.SortOrder       AS GroupOrder,
    q.QuestionText,
    q.QuestionReference,
    qt.QuestionType,
    q.IsMandatory,
    q.SortOrder        AS QuestionOrder
FROM   [GlowConfigDev].[Glow].[Questions]        q
JOIN   [GlowConfigDev].[Glow].[QuestionTypes]    qt ON qt.QuestionTypeKey  = q.QuestionTypeKey
JOIN   [GlowConfigDev].[Glow].[QuestionGroups]   qg ON qg.QuestionGroupKey = q.QuestionGroupKey
JOIN   [GlowConfigDev].[Glow].[QuestionSections] qs ON qs.QuestionSectionKey = q.QuestionSectionKey
WHERE  q.WorkflowKey = '3c4689cb-b473-41f7-9a33-beda7f911992'
AND    q.IsDisabled  = 0
ORDER BY qs.SortOrder, qg.SortOrder, q.SortOrder;
```

---

## 6. Actions available per step

```sql
SELECT ws.StepName, wa.ActionName, wa.ActionCode, wa.SortOrder
FROM   [GlowConfigDev].[Glow].[WorkflowActionStepMappings] wasm
JOIN   [GlowConfigDev].[Glow].[WorkflowActions]            wa
         ON wa.WorkflowActionKey = wasm.WorkflowActionKey
JOIN   [GlowConfigDev].[Glow].[WorkflowSteps]              ws
         ON ws.WorkflowStepKey  = wasm.WorkflowStepKey
WHERE  ws.WorkflowKey = '3c4689cb-b473-41f7-9a33-beda7f911992'
AND    wasm.IsDisabled = 0
ORDER BY ws.StepName, wa.SortOrder;
```

---

## 7. Form permissions per step

```sql
SELECT q.QuestionText, ws.StepName, wfp.AccessType
FROM   [GlowConfigDev].[Glow].[WorkflowFormPermissions] wfp
JOIN   [GlowConfigDev].[Glow].[Questions]               q
         ON q.QuestionKey      = wfp.QuestionKey
JOIN   [GlowConfigDev].[Glow].[WorkflowSteps]           ws
         ON ws.WorkflowStepKey = wfp.WorkflowStepKey
WHERE  q.WorkflowKey = '3c4689cb-b473-41f7-9a33-beda7f911992'
AND    wfp.IsDisabled = 0
ORDER BY ws.StepName, q.SortOrder;
```

---

## 8. All active instances with current status

```sql
SELECT
    wi.WorkflowInstanceKey,
    wi.WorkflowInstanceName,
    ws.StatusName,
    wi.WorkflowCompletionPercent,
    wi.WorkflowContextCode,
    wi.CreatedOn
FROM   [GlowConfigDev].[Glow].[WorkflowInstances]    wi
LEFT JOIN [GlowConfigDev].[Glow].[WorkflowStatus]    ws
         ON ws.WorkflowStatusKey = wi.WorkflowStatusKey
WHERE  wi.WorkflowKey = '3c4689cb-b473-41f7-9a33-beda7f911992'
AND    wi.IsDisabled  = 0
ORDER BY wi.CreatedOn DESC;
```
