---
id: erd
title: Entity Relationship Diagram
sidebar_label: ERD — All Tables
---

# Entity Relationship Diagram

All 37 tables and their relationships. Use the zoom controls in your browser (`Ctrl+` / `Cmd+`) to navigate.

---

## Full class diagram

```mermaid
classDiagram
  class WorkflowGroups{
    +PK WorkflowGroupKey
    AppKey
    GroupName
  }
  class Workflows{
    +PK WorkflowKey
    +FK WorkflowGroupKey
    +FK WorkflowContextKey
    WorkflowName
    WorkflowCode
    AllowMultipleActiveInstances
  }
  class WorkflowContexts{
    +PK WorkflowContextKey
    AppKey
    ContextName
    ContextJSONTemplate
  }
  class WorkflowStatus{
    +PK WorkflowStatusKey
    AppKey
    StatusName
  }
  class WorkflowSteps{
    +PK WorkflowStepKey
    +FK WorkflowKey
    StepName
    StepCode
    AssignedToUserKey
    +FK AssignedToTeamKey
    +FK AssignedToProcessKey
    +FK AssignedToRelationshipKey
  }
  class WorkflowConnectors{
    +PK WorkflowConnectorKey
    +FK WorkflowKey
    +FK SourceWorkflowStepKey
    +FK TargetWorkflowStepKey
    +FK WorkflowStatusKey
    ConnectorName
    ConnectorCriteria
    CompletionPercent
  }
  class WorkflowActions{
    +PK WorkflowActionKey
    AppKey
    ActionName
    ActionCode
  }
  class WorkflowActionStepMappings{
    +PK MappingKey
    +FK WorkflowActionKey
    +FK WorkflowStepKey
  }
  class WorkflowTeams{
    +PK WorkflowTeamKey
    AppKey
    TeamName
  }
  class WorkflowTeamMembers{
    +PK MemberKey
    +FK WorkflowTeamKey
    UserKey
  }
  class WorkflowProcesses{
    +PK WorkflowProcessKey
    AppKey
    ProcessName
  }
  class Relationships{
    +PK RelationshipKey
    AppKey
    RelationshipName
  }
  class WorkflowFormPermissions{
    +PK FormPermissionsKey
    +FK QuestionKey
    +FK WorkflowStepKey
    AccessType
  }
  class QuestionSections{
    +PK QuestionSectionKey
    +FK WorkflowKey
    QuestionSectionName
    SortOrder
  }
  class QuestionGroups{
    +PK QuestionGroupKey
    +FK QuestionSectionKey
    QuestionGroupName
    SortOrder
  }
  class QuestionTypes{
    +PK QuestionTypeKey
    QuestionType
    SortOrder
  }
  class Questions{
    +PK QuestionKey
    +FK WorkflowKey
    +FK QuestionSectionKey
    +FK QuestionGroupKey
    +FK QuestionTypeKey
    QuestionText
    IsMandatory
    MaxLength
  }
  class QuestionOptions{
    +PK QuestionOptionKey
    +FK QuestionKey
    OptionCode
    OptionText
    RatingValue
  }
  class QuestionPrompts{
    +PK QuestionPromptKey
    +FK QuestionKey
    PromptTitle
    PromptText
  }
  class QuestionLists{
    +PK QuestionListKey
    ListName
    ListItemCode
    ListItemText
  }
  class QuestionSettings{
    +PK QuestionSettingKey
    +FK QuestionKey
  }
  class QuestionValidations{
    +PK QuestionValidationKey
    +FK QuestionKey
  }
  class QuestionTypeValidationMappings{
    +PK MappingKey
    +FK QuestionTypeKey
    +FK QuestionValidationKey
  }
  class ValidationConditions{
    +PK ConditionKey
    +FK QuestionValidationKey
  }
  class WorkflowInstances{
    +PK WorkflowInstanceKey
    +FK WorkflowKey
    +FK WorkflowStatusKey
    WorkflowInstanceName
    WorkflowCompletionPercent
    WorkflowContextCode
  }
  class WorkflowInstanceSteps{
    +PK WorkflowInstanceStepKey
    +FK WorkflowInstanceKey
    +FK WorkflowStepKey
    +FK WorkflowConnectorKey
    +FK WorkflowActionKey
    +FK WorkflowTeamKey
    +FK RelationshipKey
    +FK WorkflowProcessKey
    UserKey
  }
  class WorkflowInstanceResponses{
    +PK ResponseKey
    +FK WorkflowInstanceKey
    +FK QuestionsKey
    +FK AnswerOptionKey
    AnswerText
    AnswerNumber
    AnswerDate
    AnswerBoolean
  }
  class WorkflowNotificationTemplate{
    +PK NotificationTemplateKey
    TemplateName
  }
  class WorkflowNotificationMapping{
    +PK MappingKey
    +FK WorkflowKey
    +FK NotificationTemplateKey
  }
  class NotificationQueue{
    +PK QueueKey
    +FK WorkflowInstanceKey
  }
  class NotificationSettings{ +PK SettingKey; AppKey }
  class AppSettings{ +PK SettingKey; AppKey; SettingName }
  class Documents{ +PK DocumentKey; +FK WorkflowInstanceKey }
  class ExternalApiSetting{ +PK ApiSettingKey; AppKey }
  class Forms{ +PK FormKey; +FK WorkflowKey }
  class UserAuthenticationLogs{ +PK LogKey; UserKey }
  class UserPushNotificationDetails{ +PK DetailKey; UserKey }

  WorkflowGroups "1" --> "*" Workflows : has
  WorkflowContexts "1" --> "*" Workflows : context for
  Workflows "1" --> "*" WorkflowSteps : defines
  Workflows "1" --> "*" WorkflowConnectors : defines
  Workflows "1" --> "*" QuestionSections : has
  Workflows "1" --> "*" Questions : has
  Workflows "1" --> "*" WorkflowInstances : runs as
  Workflows "1" --> "*" WorkflowNotificationMapping : notifies via
  Workflows "1" --> "*" Forms : has
  WorkflowSteps "1" --> "*" WorkflowConnectors : source
  WorkflowSteps "1" --> "*" WorkflowConnectors : target
  WorkflowStatus "1" --> "*" WorkflowConnectors : applied by
  WorkflowStatus "1" --> "*" WorkflowInstances : tracks
  WorkflowSteps "1" --> "*" WorkflowActionStepMappings : has
  WorkflowActions "1" --> "*" WorkflowActionStepMappings : mapped
  WorkflowTeams "1" --> "*" WorkflowSteps : assigned
  WorkflowTeams "1" --> "*" WorkflowTeamMembers : has
  WorkflowProcesses "1" --> "*" WorkflowSteps : assigned
  Relationships "1" --> "*" WorkflowSteps : assigned
  WorkflowSteps "1" --> "*" WorkflowFormPermissions : controls
  Questions "1" --> "*" WorkflowFormPermissions : permission for
  QuestionSections "1" --> "*" QuestionGroups : has
  QuestionGroups "1" --> "*" Questions : groups
  QuestionTypes "1" --> "*" Questions : types
  Questions "1" --> "*" QuestionOptions : has
  Questions "1" --> "*" QuestionPrompts : has
  Questions "1" --> "*" QuestionValidations : validated by
  Questions "1" --> "*" QuestionSettings : settings
  QuestionTypes "1" --> "*" QuestionTypeValidationMappings : has
  QuestionValidations "1" --> "*" QuestionTypeValidationMappings : mapped
  QuestionValidations "1" --> "*" ValidationConditions : has
  WorkflowInstances "1" --> "*" WorkflowInstanceSteps : has
  WorkflowInstances "1" --> "*" WorkflowInstanceResponses : has
  WorkflowInstances "1" --> "*" NotificationQueue : triggers
  WorkflowInstances "1" --> "*" Documents : stores
  WorkflowSteps "1" --> "*" WorkflowInstanceSteps : records
  WorkflowConnectors "1" --> "*" WorkflowInstanceSteps : fired by
  WorkflowActions "1" --> "*" WorkflowInstanceSteps : action taken
  WorkflowTeams "1" --> "*" WorkflowInstanceSteps : team
  Relationships "1" --> "*" WorkflowInstanceSteps : rel
  WorkflowProcesses "1" --> "*" WorkflowInstanceSteps : process
  Questions "1" --> "*" WorkflowInstanceResponses : answered in
  QuestionOptions "1" --> "*" WorkflowInstanceResponses : selected as
  WorkflowNotificationTemplate "1" --> "*" WorkflowNotificationMapping : used in
```

---

## Key FK relationships at a glance

| From | FK field | → To |
|---|---|---|
| `Workflows` | `WorkflowGroupKey` | `WorkflowGroups` |
| `Workflows` | `WorkflowContextKey` | `WorkflowContexts` |
| `WorkflowSteps` | `WorkflowKey` | `Workflows` |
| `WorkflowConnectors` | `SourceWorkflowStepKey` | `WorkflowSteps` |
| `WorkflowConnectors` | `TargetWorkflowStepKey` | `WorkflowSteps` (or NULL) |
| `WorkflowConnectors` | `WorkflowStatusKey` | `WorkflowStatus` |
| `WorkflowInstances` | `WorkflowKey` | `Workflows` |
| `WorkflowInstanceSteps` | `WorkflowInstanceKey` | `WorkflowInstances` |
| `WorkflowInstanceResponses` | `QuestionsKey` | `Questions` |
