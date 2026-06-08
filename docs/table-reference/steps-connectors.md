---
id: steps-connectors
title: Steps, Connectors & Actions
sidebar_label: Steps & Connectors
---

# Steps, Connectors & Actions

See the [Steps vs Connectors concept guide](/concepts/steps-vs-connectors) for a full explanation.

## WorkflowSteps {#workflowsteps}
**Table:** `[GlowConfigDev].[Glow].[WorkflowSteps]`
Nodes in the workflow state machine. Each step has one assignment field set.

| Field | Type | Key | Description |
|---|---|---|---|
| `WorkflowStepKey` | nvarchar(36) | PK | |
| `WorkflowKey` | nvarchar(36) | FK → Workflows | |
| `StepName` | nvarchar(100) | | e.g. "Manager Approval" |
| `StepCode` | nvarchar(10) | | e.g. "APRMAN" |
| `AssignedToUserKey` | nvarchar(36) | | Specific user |
| `AssignedToTeamKey` | nvarchar(36) | FK → WorkflowTeams | Team assignment |
| `AssignedToProcessKey` | nvarchar(36) | FK → WorkflowProcesses | Automated process |
| `AssignedToRelationshipKey` | nvarchar(36) | FK → Relationships | Dynamic assignment |
| `IsDisabled` | bit | | Soft delete |

## WorkflowConnectors {#workflowconnectors}
**Table:** `[GlowConfigDev].[Glow].[WorkflowConnectors]`
Directed edges in the workflow graph.

| Field | Type | Key | Description |
|---|---|---|---|
| `WorkflowConnectorKey` | nvarchar(36) | PK | |
| `WorkflowKey` | nvarchar(36) | FK → Workflows | |
| `ConnectorName` | nvarchar(100) | | e.g. "Manager Approval" |
| `ConnectorCriteria` | nvarchar(MAX) | | e.g. `{Action}='Approve'` |
| `SourceWorkflowStepKey` | nvarchar(36) | FK → WorkflowSteps | Arrow leaves from |
| `TargetWorkflowStepKey` | nvarchar(36) | FK → WorkflowSteps | Arrow goes to (NULL = end) |
| `WorkflowStatusKey` | nvarchar(36) | FK → WorkflowStatus | Status applied when fires |
| `CompletionPercent` | int | | Progress after firing |
| `IsDisabled` | bit | | |

## WorkflowStatus {#workflowstatus}
Status labels applied when connectors fire. e.g. Submitted, Approved, Rejected.

## WorkflowActions {#workflowactions}
Buttons shown at steps. e.g. Submit, Approve, Reject.

## WorkflowActionStepMappings {#workflowactionstepmappings}
Bridge table linking actions to steps.

## WorkflowTeams {#workflowteams}
Teams that can be assigned to handle steps.

## WorkflowTeamMembers {#workflowteammembers}
Users who belong to a team.

## WorkflowProcesses {#workflowprocesses}
Automated background processes assigned to steps.

## Relationships {#relationships}
Dynamic assignment rules resolved at runtime.

## WorkflowFormPermissions {#workflowformpermissions}
Controls field access (Read/Write/Hidden) per step.
