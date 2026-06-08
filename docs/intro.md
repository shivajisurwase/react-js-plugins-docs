---
id: intro
title: Introduction
sidebar_label: 🏠 Introduction
slug: /
---

# Welcome to Glow Workflow Docs

**Glow** is a dynamic workflow and form engine built on SQL Server. It lets you design multi-step approval processes, attach rich forms to them, automate steps with background processes, and track every action with a complete audit trail.

---

## What can you build with Glow?

| Use case | Example |
|---|---|
| Approval workflows | Leave applications, purchase orders, expense claims |
| Multi-step forms | Onboarding checklists, survey flows |
| Automated pipelines | Validate data → update external systems → notify users |
| Audit-tracked processes | Any process that needs a full history |

---

## How this documentation is structured

```
Glow Docs
├── Architecture       → How the system is designed (ERD, layers)
├── Core Concepts      → Steps vs Connectors, Config vs Runtime, Processes
├── Workflow Designer  → How to create and configure a workflow
├── Form Builder       → How to add forms and questions to a workflow
├── Runtime Guide      → How workflows execute in real-time
├── Notifications      → How alerts are triggered
├── Table Reference    → All 37 tables with full field descriptions
├── SQL Query Library  → Copy-ready queries for every use case
└── Glossary           → Key terms explained simply
```

---

## The two layers at a glance

Glow has two distinct layers — understanding this makes everything else click.

| Layer | Purpose | Tables |
|---|---|---|
| **Config layer** | Design-time — define the workflow blueprint | `Workflows`, `WorkflowSteps`, `WorkflowConnectors`, `Questions` … |
| **Runtime layer** | Run-time — live executions and user responses | `WorkflowInstances`, `WorkflowInstanceSteps`, `WorkflowInstanceResponses` |

:::tip Think of it this way
The **config layer** is the blueprint of a building. The **runtime layer** is what happens when people actually live in it.
:::

---

## Quick start

1. Read [Architecture Overview](/architecture/overview) to understand the big picture
2. Understand [Steps vs Connectors](/concepts/steps-vs-connectors) — the most important concept
3. Follow the [Workflow Designer Guide](/workflow-designer/getting-started) to build your first workflow
4. Use the [SQL Query Library](/sql-queries) for day-to-day queries

---

## Database info

All tables live in the `[GlowConfigDev].[Glow]` schema on SQL Server.

```sql
-- List all Glow tables
SELECT TABLE_SCHEMA, TABLE_NAME
FROM   [GlowConfigDev].INFORMATION_SCHEMA.TABLES
WHERE  TABLE_SCHEMA = 'Glow'
ORDER BY TABLE_NAME;
```
