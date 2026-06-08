---
id: getting-started
title: Getting Started — Workflow Designer
sidebar_label: Getting Started
---

# Workflow Designer — Getting Started

Follow these steps in order to create a complete workflow from scratch.

---

## Setup checklist

```
Step 1  →  Create a WorkflowGroup (if not already exists)
Step 2  →  Create a WorkflowContext (the data template)
Step 3  →  Create the Workflow
Step 4  →  Define WorkflowSteps
Step 5  →  Define WorkflowConnectors
Step 6  →  Map WorkflowActions to steps
Step 7  →  Add form (Sections → Groups → Questions)
Step 8  →  Set WorkflowFormPermissions per step
```

---

## Step 1 — Create a WorkflowGroup

Groups organise workflows by app or business area.

```sql
INSERT INTO [GlowConfigDev].[Glow].[WorkflowGroups]
  (WorkflowGroupKey, AppKey, GroupName, CreatedOn, CreatedBy)
VALUES
  (NEWID(), '<your-app-key>', 'HR Workflows', GETDATE(), 'admin');
```

---

## Step 2 — Create a WorkflowContext

The context defines the **data shape** the workflow operates on. Store a JSON template describing what external data is available (e.g. Employee details, Department).

```sql
INSERT INTO [GlowConfigDev].[Glow].[WorkflowContexts]
  (WorkflowContextKey, AppKey, ContextName, ContextJSONTemplate, CreatedOn, CreatedBy)
VALUES
  (NEWID(), '<app-key>', 'Employee Context',
   '{"EmployeeId":"","EmployeeName":"","Department":"","ManagerId":""}',
   GETDATE(), 'admin');
```

---

## Step 3 — Create the Workflow

```sql
INSERT INTO [GlowConfigDev].[Glow].[Workflows]
  (WorkflowKey, WorkflowGroupKey, WorkflowName, WorkflowCode,
   WorkflowContextKey, AllowMultipleActiveInstances, Description,
   IsDisabled, CreatedOn, CreatedBy)
VALUES
  (NEWID(), '<group-key>', 'Leave Application', 'LEV',
   '<context-key>', 1, 'Employee leave request and approval',
   0, GETDATE(), 'admin');
```

:::tip AllowMultipleActiveInstances
Set to `1` if the same employee can have multiple active leave requests at once. Set to `0` to force one-at-a-time.
:::

---

## Step 4 — Define Steps

Create one row per stage in the workflow.

```sql
-- Step 1: Employee submits (no assignment)
INSERT INTO [GlowConfigDev].[Glow].[WorkflowSteps]
  (WorkflowStepKey, WorkflowKey, StepName, StepCode,
   AssignedToUserKey, AssignedToTeamKey, IsDisabled, CreatedOn, CreatedBy)
VALUES (NEWID(), '<workflow-key>', 'Submit Leave Request', 'SUBLEAVE',
        NULL, NULL, 0, GETDATE(), 'admin');

-- Step 2: Manager approves (specific user)
INSERT INTO [GlowConfigDev].[Glow].[WorkflowSteps]
  (WorkflowStepKey, WorkflowKey, StepName, StepCode,
   AssignedToUserKey, IsDisabled, CreatedOn, CreatedBy)
VALUES (NEWID(), '<workflow-key>', 'Manager Approval', 'APRMAN',
        '<manager-user-key>', 0, GETDATE(), 'admin');

-- Step 3: HR approves (team)
INSERT INTO [GlowConfigDev].[Glow].[WorkflowSteps]
  (WorkflowStepKey, WorkflowKey, StepName, StepCode,
   AssignedToTeamKey, IsDisabled, CreatedOn, CreatedBy)
VALUES (NEWID(), '<workflow-key>', 'HR Approve', 'HRAPR',
        '<hr-team-key>', 0, GETDATE(), 'admin');
```

---

## Step 5 — Define Connectors

```sql
-- Employee submits → Manager Approval
INSERT INTO [GlowConfigDev].[Glow].[WorkflowConnectors]
  (WorkflowConnectorKey, WorkflowKey, ConnectorName, ConnectorCriteria,
   SourceWorkflowStepKey, TargetWorkflowStepKey,
   WorkflowStatusKey, CompletionPercent, IsDisabled, CreatedOn, CreatedBy)
VALUES
  (NEWID(), '<workflow-key>', 'Submit', '{Action}=''Submit''',
   '<submit-step-key>', '<manager-step-key>',
   '<submitted-status-key>', 25, 0, GETDATE(), 'admin');

-- Manager Approves → HR
INSERT INTO [GlowConfigDev].[Glow].[WorkflowConnectors] ...
  ConnectorCriteria = '{Action}=''Approve''', CompletionPercent = 50 ...

-- Manager Rejects → END (NULL target)
INSERT INTO [GlowConfigDev].[Glow].[WorkflowConnectors] ...
  ConnectorCriteria = '{Action}=''Reject''',
  TargetWorkflowStepKey = NULL,   -- workflow ends here
  CompletionPercent = 100 ...
```

---

## Step 6 — Map Actions to Steps

Actions are the buttons users see at each step (Submit, Approve, Reject).

```sql
-- Map "Submit" action to the Submit step
INSERT INTO [GlowConfigDev].[Glow].[WorkflowActionStepMappings]
  (WorkflowActionStepMappingKey, WorkflowActionKey, WorkflowStepKey,
   IsDisabled, CreatedOn, CreatedBy)
VALUES
  (NEWID(), '<submit-action-key>', '<submit-step-key>',
   0, GETDATE(), 'admin');
```

---

## Next steps

- [Steps & Connectors deep dive →](/workflow-designer/steps-connectors)
- [Actions & Form Permissions →](/workflow-designer/actions-permissions)
- [Form Builder →](/form-builder/overview)
