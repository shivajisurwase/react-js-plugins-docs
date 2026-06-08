---
id: delete-workflow
title: Delete Workflow
sidebar_label: Delete Workflow
---

# Delete a Workflow and All Related Data

Pass only the `@WorkflowKey` — the script handles everything else in the correct order.

:::danger Irreversible
This is a **hard delete**. All data is permanently removed. Always run the Preview SELECT first.
:::

---

## Step 0 — Preview before deleting

```sql
DECLARE @WorkflowKey NVARCHAR(36) = '3c4689cb-b473-41f7-9a33-beda7f911992';

SELECT 'Instances'  AS TableName, COUNT(*) AS Rows FROM [GlowConfigDev].[Glow].[WorkflowInstances]   WHERE WorkflowKey = @WorkflowKey
UNION ALL
SELECT 'Steps',       COUNT(*) FROM [GlowConfigDev].[Glow].[WorkflowSteps]       WHERE WorkflowKey = @WorkflowKey
UNION ALL
SELECT 'Connectors',  COUNT(*) FROM [GlowConfigDev].[Glow].[WorkflowConnectors]  WHERE WorkflowKey = @WorkflowKey
UNION ALL
SELECT 'Sections',    COUNT(*) FROM [GlowConfigDev].[Glow].[QuestionSections]    WHERE WorkflowKey = @WorkflowKey
UNION ALL
SELECT 'Questions',   COUNT(*) FROM [GlowConfigDev].[Glow].[Questions]           WHERE WorkflowKey = @WorkflowKey;
```

---

## Full delete script (13 steps in order)

```sql
DECLARE @WorkflowKey NVARCHAR(36) = '3c4689cb-b473-41f7-9a33-beda7f911992';

BEGIN TRANSACTION;
BEGIN TRY

  -- 1. Answers submitted inside instances
  DELETE wir
  FROM   [GlowConfigDev].[Glow].[WorkflowInstanceResponses] wir
  JOIN   [GlowConfigDev].[Glow].[WorkflowInstances] wi
           ON wi.WorkflowInstanceKey = wir.WorkflowInstanceKey
  WHERE  wi.WorkflowKey = @WorkflowKey;

  -- 2. Step transition history
  DELETE wis
  FROM   [GlowConfigDev].[Glow].[WorkflowInstanceSteps] wis
  JOIN   [GlowConfigDev].[Glow].[WorkflowInstances] wi
           ON wi.WorkflowInstanceKey = wis.WorkflowInstanceKey
  WHERE  wi.WorkflowKey = @WorkflowKey;

  -- 3. The instances themselves
  DELETE FROM [GlowConfigDev].[Glow].[WorkflowInstances]
  WHERE  WorkflowKey = @WorkflowKey;

  -- 4. Form field access rules
  DELETE wfp
  FROM   [GlowConfigDev].[Glow].[WorkflowFormPermissions] wfp
  JOIN   [GlowConfigDev].[Glow].[WorkflowSteps] ws
           ON ws.WorkflowStepKey = wfp.WorkflowStepKey
  WHERE  ws.WorkflowKey = @WorkflowKey;

  -- 5. Action to step mappings
  DELETE wasm
  FROM   [GlowConfigDev].[Glow].[WorkflowActionStepMappings] wasm
  JOIN   [GlowConfigDev].[Glow].[WorkflowSteps] ws
           ON ws.WorkflowStepKey = wasm.WorkflowStepKey
  WHERE  ws.WorkflowKey = @WorkflowKey;

  -- 6. Connectors
  DELETE FROM [GlowConfigDev].[Glow].[WorkflowConnectors]
  WHERE  WorkflowKey = @WorkflowKey;

  -- 7. Steps
  DELETE FROM [GlowConfigDev].[Glow].[WorkflowSteps]
  WHERE  WorkflowKey = @WorkflowKey;

  -- 8. Question options
  DELETE qo
  FROM   [GlowConfigDev].[Glow].[QuestionOptions] qo
  JOIN   [GlowConfigDev].[Glow].[Questions] q ON q.QuestionKey = qo.QuestionKey
  WHERE  q.WorkflowKey = @WorkflowKey;

  -- 9. Question prompts
  DELETE qp
  FROM   [GlowConfigDev].[Glow].[QuestionPrompts] qp
  JOIN   [GlowConfigDev].[Glow].[Questions] q ON q.QuestionKey = qp.QuestionKey
  WHERE  q.WorkflowKey = @WorkflowKey;

  -- 10. Questions
  DELETE FROM [GlowConfigDev].[Glow].[Questions]
  WHERE  WorkflowKey = @WorkflowKey;

  -- 11. Question groups
  DELETE qg
  FROM   [GlowConfigDev].[Glow].[QuestionGroups] qg
  JOIN   [GlowConfigDev].[Glow].[QuestionSections] qs
           ON qs.QuestionSectionKey = qg.QuestionSectionKey
  WHERE  qs.WorkflowKey = @WorkflowKey;

  -- 12. Question sections
  DELETE FROM [GlowConfigDev].[Glow].[QuestionSections]
  WHERE  WorkflowKey = @WorkflowKey;

  -- 13. The workflow itself — last
  DELETE FROM [GlowConfigDev].[Glow].[Workflows]
  WHERE  WorkflowKey = @WorkflowKey;

  COMMIT TRANSACTION;
  PRINT 'Workflow deleted successfully: ' + @WorkflowKey;

END TRY
BEGIN CATCH
  ROLLBACK TRANSACTION;
  PRINT 'Rollback — nothing was deleted.';
  PRINT 'Error: '  + ERROR_MESSAGE();
  PRINT 'Line: '   + CAST(ERROR_LINE() AS NVARCHAR);
  THROW;
END CATCH;
```

---

## What is NOT deleted

These are **shared app-level tables** used by multiple workflows. They are intentionally skipped:

| Table | Why skipped |
|---|---|
| `WorkflowGroups` | Shared across all workflows in the app |
| `WorkflowContexts` | May be used by other workflows |
| `WorkflowStatuses` | App-level reference data |
| `WorkflowActions` | App-level — Submit, Approve, Reject buttons |
| `WorkflowTeams` | Shared across the app |
| `WorkflowTeamMembers` | Shared |
| `WorkflowProcesses` | Shared |
| `QuestionLists` | Shared lookup lists |
| `QuestionTypes` | Reference data |
| `Relationships` | Shared |
