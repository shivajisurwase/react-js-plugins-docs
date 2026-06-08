---
id: config-vs-runtime
title: Config vs Runtime Layer
sidebar_label: Config vs Runtime
---

# Config vs Runtime Layer

Glow separates **design** from **execution** cleanly across two layers.

---

## Config layer — the blueprint

The config layer defines how a workflow **should** behave. You set this up once and it doesn't change during execution.

| Table | What it defines |
|---|---|
| `Workflows` | The workflow identity, code, and settings |
| `WorkflowGroups` | Logical grouping of workflows per app |
| `WorkflowContexts` | The JSON data shape the workflow operates on |
| `WorkflowSteps` | The stages (nodes) in the workflow |
| `WorkflowConnectors` | The transitions (arrows) with conditions |
| `WorkflowStatuses` | Labels like Submitted, Approved, Rejected |
| `WorkflowActions` | Buttons shown at each step |
| `WorkflowTeams` | Teams that can be assigned to steps |
| `QuestionSections` | Top-level form tabs |
| `QuestionGroups` | Sub-sections within a tab |
| `Questions` | Individual form fields |
| `QuestionOptions` | Dropdown / radio choices |

:::tip
Think of the config layer as the **template** for a process. It never changes when someone runs the workflow.
:::

---

## Runtime layer — what actually happened

When someone starts a workflow, the system creates **runtime records** that track every action.

| Table | What it records |
|---|---|
| `WorkflowInstances` | One row per real-world execution (e.g. "John's Leave #4521") |
| `WorkflowInstanceSteps` | Every step transition — who did it, which action, which connector fired |
| `WorkflowInstanceResponses` | Every form answer filled in |

---

## Side-by-side comparison

| | Config layer | Runtime layer |
|---|---|---|
| **Created by** | Admin / developer | End user action |
| **Changes** | Rarely (only when redesigning) | Every time someone uses the workflow |
| **Example row** | `WorkflowSteps: Manager Approval` | `WorkflowInstanceSteps: John approved on 12 Jan` |
| **Volume** | Low (tens of rows per workflow) | High (thousands of rows as usage grows) |
| **FK anchor** | `WorkflowKey` | `WorkflowInstanceKey` |

---

## How they connect

```mermaid
flowchart LR
    subgraph Config["⚙️ Config Layer"]
        W[Workflows]
        WS[WorkflowSteps]
        WC[WorkflowConnectors]
        Q[Questions]
    end

    subgraph Runtime["▶️ Runtime Layer"]
        WI[WorkflowInstances]
        WIS[WorkflowInstanceSteps]
        WIR[WorkflowInstanceResponses]
    end

    W -->|"WorkflowKey"| WI
    WS -->|"WorkflowStepKey"| WIS
    WC -->|"WorkflowConnectorKey"| WIS
    Q  -->|"QuestionsKey"| WIR
    WI -->|"WorkflowInstanceKey"| WIS
    WI -->|"WorkflowInstanceKey"| WIR
```

The runtime tables point back to config tables via FK — so you always know which blueprint was followed.
