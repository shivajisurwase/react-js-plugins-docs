---
id: overview
title: Form Builder Overview
sidebar_label: Overview
---

# Form Builder Overview

Forms in Glow use a **3-level hierarchy**: Sections → Groups → Questions.

```sql
SELECT qs.QuestionSectionName, qg.QuestionGroupName,
       q.QuestionText, qt.QuestionType, q.IsMandatory
FROM   [GlowConfigDev].[Glow].[Questions]        q
JOIN   [GlowConfigDev].[Glow].[QuestionTypes]    qt ON qt.QuestionTypeKey   = q.QuestionTypeKey
JOIN   [GlowConfigDev].[Glow].[QuestionGroups]   qg ON qg.QuestionGroupKey  = q.QuestionGroupKey
JOIN   [GlowConfigDev].[Glow].[QuestionSections] qs ON qs.QuestionSectionKey = q.QuestionSectionKey
WHERE  q.WorkflowKey = '<WorkflowKey>' AND q.IsDisabled = 0
ORDER BY qs.SortOrder, qg.SortOrder, q.SortOrder;
```
