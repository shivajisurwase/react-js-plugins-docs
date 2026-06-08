---
id: question-types
title: Question Types
sidebar_label: Question Types
---

# Question Types

| Type | Key Fields |
|---|---|
| Text | MaxLength, MaskedTextFormat, IsPassword |
| Number | MinValue, MaxValue, NumberOfDecimals |
| Date | DateType, AllowPastDates, AllowFutureDates |
| Dropdown | QuestionOptions or QuestionListName |

```sql
SELECT QuestionTypeKey, QuestionType FROM [GlowConfigDev].[Glow].[QuestionTypes] WHERE IsDisabled = 0;
```
