---
id: glossary
title: Glossary
sidebar_label: 📖 Glossary
---

# Glossary

Key terms used throughout the Glow Workflow Application.

---

## A

**AccessType**
Controls how a form field behaves at a specific step. Values: `Read` (view only), `Write` (editable), `Hidden` (not visible). Set in `WorkflowFormPermissions`.

**Action**
A button shown to the user at a workflow step. Examples: Submit, Approve, Reject. Defined in `WorkflowActions` and linked to steps via `WorkflowActionStepMappings`.

**AppKey**
The unique identifier for an application that owns a group of workflows. Used as a top-level partition across shared tables like `WorkflowTeams` and `WorkflowStatuses`.

---

## C

**CompletionPercent**
The progress percentage applied to the workflow instance when a specific connector fires. E.g. submitting = 25%, manager approval = 50%, final approval = 100%.

**Config layer**
The design-time tables that define the workflow blueprint. These never change during execution. Contrast with [Runtime layer](#r).

**Connector**
A directed arrow between two workflow steps. Defined in `WorkflowConnectors`. Has a `ConnectorCriteria` condition that must be true for it to fire. A `NULL` target means the workflow ends.

**ConnectorCriteria**
A condition expression on a connector, e.g. `{Action}='Approve'`. The workflow engine evaluates this when a user acts — if true, the connector fires and the workflow moves forward.

**Context / WorkflowContext**
A JSON template stored in `WorkflowContexts` that defines the shape of the external data the workflow operates on (e.g. Employee ID, Department, Manager ID).

---

## F

**Form permissions**
Rules that control which fields are visible/editable at each step. Stored in `WorkflowFormPermissions`. Same field can be writable at Step 1 and read-only at Step 3.

---

## I

**Instance**
A single real-world execution of a workflow. E.g. "John's Leave Application #4521". Stored in `WorkflowInstances`. Has a current status and completion percentage.

---

## N

**NULL target**
When `TargetWorkflowStepKey` in `WorkflowConnectors` is `NULL`, the workflow **terminates** when that connector fires. This is how end states are represented — there is no separate end-step table.

---

## P

**Process**
An automated step assigned to a background job instead of a human. When the workflow reaches a step with `AssignedToProcessKey` set, the system triggers the process automatically and moves the workflow forward based on the result. Defined in `WorkflowProcesses`.

---

## Q

**Question**
An individual form field in a workflow's form. Stored in `Questions`. Has a type (text, number, date, dropdown, etc.), optional validation rules, and visibility criteria.

**QuestionGroup**
A sub-section within a `QuestionSection` that groups related fields together. Middle tier of the 3-level form hierarchy.

**QuestionSection**
A top-level tab or page in the workflow form. Top tier of the 3-level form hierarchy: Sections → Groups → Questions.

---

## R

**Relationship**
A dynamic assignment rule stored in `Relationships`. Used to assign a step to a user determined at runtime by a data relationship (e.g. "the manager of the submitting employee").

**Runtime layer**
The tables that record live executions: `WorkflowInstances`, `WorkflowInstanceSteps`, `WorkflowInstanceResponses`. Contrast with [Config layer](#c).

---

## S

**Step**
A stage in the workflow where work happens and someone is assigned to act. Defined in `WorkflowSteps`. Can be assigned to a user, team, process, or relationship.

**StepCode**
A short human-readable code for a step, e.g. `APRMAN` for Manager Approval, `HRAPR` for HR Approve.

---

## W

**Workflow**
The top-level blueprint for a business process. Defined in `Workflows`. Has steps, connectors, a form, and a context. Can run as multiple simultaneous instances if `AllowMultipleActiveInstances = 1`.

**WorkflowGroup**
A logical container for related workflows within an app. Stored in `WorkflowGroups`.

**WorkflowKey**
The central anchor GUID. Almost every table in the system has a `WorkflowKey` FK pointing back to `Workflows`.
