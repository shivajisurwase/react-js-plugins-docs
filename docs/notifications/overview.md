---
id: overview
title: Notifications
sidebar_label: Notifications
---

# Notifications

| Table | Purpose |
|---|---|
| WorkflowNotificationTemplate | Message templates |
| WorkflowNotificationMapping | Links templates to workflows |
| NotificationQueue | Pending outbound messages |
| NotificationSettings | App config |

```sql
SELECT wnt.TemplateName
FROM   [GlowConfigDev].[Glow].[WorkflowNotificationMapping]  wnm
JOIN   [GlowConfigDev].[Glow].[WorkflowNotificationTemplate] wnt ON wnt.NotificationTemplateKey = wnm.NotificationTemplateKey
WHERE  wnm.WorkflowKey = '<WorkflowKey>';
```
