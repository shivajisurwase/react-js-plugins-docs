---
id: index
title: Table Reference
sidebar_label: Overview
---

# Table Reference

All 37 tables in the `[GlowConfigDev].[Glow]` schema.

| # | Table | Group | Purpose |
|---|---|---|---|
| 1 | [Workflows](/table-reference/core#workflows) | Core | Root workflow definition |
| 2 | [WorkflowGroups](/table-reference/core#workflowgroups) | Core | Groups workflows by app |
| 3 | [WorkflowContexts](/table-reference/core#workflowcontexts) | Core | JSON data template |
| 4 | [WorkflowSteps](/table-reference/steps-connectors#workflowsteps) | State machine | Nodes in the diagram |
| 5 | [WorkflowConnectors](/table-reference/steps-connectors#workflowconnectors) | State machine | Arrows/transitions |
| 6 | [WorkflowStatus](/table-reference/steps-connectors#workflowstatus) | State machine | Status labels |
| 7 | [WorkflowActions](/table-reference/steps-connectors#workflowactions) | State machine | Action buttons |
| 8 | [WorkflowActionStepMappings](/table-reference/steps-connectors#workflowactionstepmappings) | State machine | Action-to-step links |
| 9 | [WorkflowTeams](/table-reference/steps-connectors#workflowteams) | Assignment | Teams for steps |
| 10 | [WorkflowTeamMembers](/table-reference/steps-connectors#workflowteammembers) | Assignment | Team members |
| 11 | [WorkflowProcesses](/table-reference/steps-connectors#workflowprocesses) | Assignment | Automated processes |
| 12 | [Relationships](/table-reference/steps-connectors#relationships) | Assignment | Relationship-based assignment |
| 13 | [WorkflowFormPermissions](/table-reference/steps-connectors#workflowformpermissions) | Permissions | Field access per step |
| 14 | [QuestionSections](/table-reference/form-questions#questionsections) | Form | Top-level form tabs |
| 15 | [QuestionGroups](/table-reference/form-questions#questiongroups) | Form | Sub-sections |
| 16 | [Questions](/table-reference/form-questions#questions) | Form | Form fields |
| 17 | [QuestionTypes](/table-reference/form-questions#questiontypes) | Form | Field type lookup |
| 18 | [QuestionOptions](/table-reference/form-questions#questionoptions) | Form | Dropdown choices |
| 19 | [QuestionPrompts](/table-reference/form-questions#questionprompts) | Form | Help text |
| 20 | [QuestionLists](/table-reference/form-questions#questionlists) | Form | Shared option lists |
| 21 | [QuestionSettings](/table-reference/form-questions#questionsettings) | Form | Field settings |
| 22 | [QuestionValidations](/table-reference/form-questions#questionvalidations) | Form | Validation rules |
| 23 | [QuestionTypeValidationMappings](/table-reference/form-questions#questiontypevalidationmappings) | Form | Type-validation links |
| 24 | [ValidationConditions](/table-reference/form-questions#validationconditions) | Form | Condition rules |
| 25 | [WorkflowInstances](/table-reference/runtime-tables#workflowinstances) | Runtime | Live executions |
| 26 | [WorkflowInstanceSteps](/table-reference/runtime-tables#workflowinstancesteps) | Runtime | Step transitions |
| 27 | [WorkflowInstanceResponses](/table-reference/runtime-tables#workflowinstanceresponses) | Runtime | Form answers |
| 28 | [WorkflowNotificationTemplate](/table-reference/notifications-system#workflownotificationtemplate) | Notifications | Templates |
| 29 | [WorkflowNotificationMapping](/table-reference/notifications-system#workflownotificationmapping) | Notifications | Workflow-template links |
| 30 | [NotificationQueue](/table-reference/notifications-system#notificationqueue) | Notifications | Queued alerts |
| 31 | [NotificationSettings](/table-reference/notifications-system#notificationsettings) | Notifications | App settings |
| 32 | [AppSettings](/table-reference/notifications-system#appsettings) | System | App configuration |
| 33 | [Documents](/table-reference/notifications-system#documents) | System | Attached files |
| 34 | [ExternalApiSetting](/table-reference/notifications-system#externalapisetting) | System | API credentials |
| 35 | [Forms](/table-reference/notifications-system#forms) | System | Form definitions |
| 36 | [UserAuthenticationLogs](/table-reference/notifications-system#userauthenticationlogs) | System | Login history |
| 37 | [UserPushNotificationDetails](/table-reference/notifications-system#userpushnotificationdetails) | System | Device tokens |
