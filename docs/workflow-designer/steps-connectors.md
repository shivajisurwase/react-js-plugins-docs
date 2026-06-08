---
id: steps-connectors
title: Steps & Connectors Deep Dive
sidebar_label: Steps & Connectors
---

# Steps & Connectors Deep Dive

See [Core Concepts — Steps vs Connectors](/concepts/steps-vs-connectors) for the fundamentals.

## ConnectorCriteria syntax

Conditions use curly-brace variables: `{VariableName}='Value'`

| Example | Meaning |
|---|---|
| `{Action}='Submit'` | User clicked the Submit button |
| `{Action}='Approve'` | User clicked Approve |
| `{Action}='Reject'` | User clicked Reject |
| `{Action}='Approve' && {department_LEV}='HR'` | Approve AND department is HR |

## Finding terminal connectors (NULL target)
```sql
SELECT ConnectorName, ConnectorCriteria, CompletionPercent
FROM   [GlowConfigDev].[Glow].[WorkflowConnectors]
WHERE  WorkflowKey           = '<WorkflowKey>'
AND    TargetWorkflowStepKey IS NULL;
```
