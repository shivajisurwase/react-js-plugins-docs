---
id: overview
title: Architecture Overview
sidebar_label: Overview
---

# Architecture Overview

Glow is built around a **two-layer architecture**. Every table in the system belongs to one of two layers.

---

## The two layers

### Layer 1 — Config layer (design time)
This is where you **design** the workflow. Nothing here is user data — it is all structural configuration that defines how the workflow should behave.

```
App
 └── WorkflowGroup
      └── Workflow ──── WorkflowContext
           ├── WorkflowSteps ──── WorkflowConnectors
           │    ├── WorkflowFormPermissions
           │    └── WorkflowActionStepMappings
           └── Form Structure
                └── QuestionSections
                     └── QuestionGroups
                          └── Questions
                               ├── QuestionOptions
                               ├── QuestionPrompts
                               └── QuestionValidations
```

### Layer 2 — Runtime layer (execution time)
This is what gets created when someone **actually runs** the workflow. It records everything that happens.

```
WorkflowInstance  (one per real-world execution)
 ├── WorkflowInstanceSteps  (every step transition recorded)
 └── WorkflowInstanceResponses  (every form answer saved)
```

---

## Table groupings

| Group | Tables | Purpose |
|---|---|---|
| **Core** | `Workflows`, `WorkflowGroups`, `WorkflowContexts` | Root definitions |
| **State machine** | `WorkflowSteps`, `WorkflowConnectors`, `WorkflowStatuses`, `WorkflowActions`, `WorkflowActionStepMappings` | The flow diagram |
| **Assignment** | `WorkflowTeams`, `WorkflowTeamMembers`, `WorkflowProcesses`, `Relationships` | Who handles each step |
| **Form** | `QuestionSections`, `QuestionGroups`, `Questions`, `QuestionTypes`, `QuestionOptions`, `QuestionPrompts`, `QuestionLists`, `QuestionValidations`, `QuestionSettings` | Data capture |
| **Permissions** | `WorkflowFormPermissions` | Field access per step |
| **Runtime** | `WorkflowInstances`, `WorkflowInstanceSteps`, `WorkflowInstanceResponses` | Live execution |
| **Notifications** | `WorkflowNotificationTemplate`, `WorkflowNotificationMapping`, `NotificationQueue`, `NotificationSettings` | Alerts |
| **System** | `AppSettings`, `Documents`, `ExternalApiSetting`, `Forms`, `UserAuthenticationLogs`, `UserPushNotificationDetails` | App config |

---

## Key design principles

### Everything starts from WorkflowKey
`WorkflowKey` is the central anchor. Steps, connectors, sections, questions, and instances all carry a `WorkflowKey` FK. To pull everything related to one workflow, start here.

### Steps are nodes, Connectors are edges
The workflow is a **directed graph**. Steps are the nodes (boxes). Connectors are the directed edges (arrows) with conditions. A connector fires when its `ConnectorCriteria` evaluates to true.

### NULL target = end of workflow
When a `WorkflowConnector` has `TargetWorkflowStepKey = NULL`, it means the workflow **ends** at that connector. There is no terminal step table — the NULL is the signal.

### Three assignment types per step
A step can be assigned to a specific `UserKey`, a `WorkflowTeam`, a `WorkflowProcess` (automated), or a `Relationship`. The backend checks which one is set and routes accordingly.

---

## Next steps

- [Full ERD →](/architecture/erd)
- [Steps vs Connectors explained →](/concepts/steps-vs-connectors)
