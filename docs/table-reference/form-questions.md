---
id: form-questions
title: Form & Question Tables
sidebar_label: Form / Questions
---

# Form & Question Tables

Three-level hierarchy: **Sections → Groups → Questions**

## QuestionSections {#questionsections}
Top-level tabs in the form. `FK: WorkflowKey`

## QuestionGroups {#questiongroups}
Sub-sections inside a section. `FK: QuestionSectionKey`

## Questions {#questions}
Individual form fields. `FK: WorkflowKey, QuestionSectionKey, QuestionGroupKey, QuestionTypeKey`

| Field | Description |
|---|---|
| `QuestionText` | The label shown to the user |
| `IsMandatory` | Required field flag |
| `VisibilityCriteria` | Conditional show/hide logic |
| `MaxLength` | Max text length |
| `MinValue / MaxValue` | Number range |
| `AllowPastDates / AllowFutureDates` | Date restrictions |

## QuestionTypes {#questiontypes}
Lookup table — text, number, date, dropdown, checkbox, etc.

## QuestionOptions {#questionoptions}
Selectable choices for dropdown/radio questions. `FK: QuestionKey`

## QuestionPrompts {#questionprompts}
Tooltip / hint text shown alongside a question. `FK: QuestionKey`

## QuestionLists {#questionlists}
Reusable shared option lists referenced by `QuestionListName`.

## QuestionSettings {#questionsettings}
Additional settings per question.

## QuestionValidations {#questionvalidations}
Validation rules per question. `FK: QuestionKey`

## QuestionTypeValidationMappings {#questiontypevalidationmappings}
Links question types to validation rules.

## ValidationConditions {#validationconditions}
Specific conditions within a validation rule.
