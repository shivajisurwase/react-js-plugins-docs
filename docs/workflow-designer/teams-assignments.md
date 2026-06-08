---
id: teams-assignments
title: Teams & Assignments
sidebar_label: Teams & Assignments
---

# Teams & Assignments

Each step can be assigned to one of four targets:

| Field | Assignment type | Best for |
|---|---|---|
| `AssignedToUserKey` | Specific user | When only one person should handle it |
| `AssignedToTeamKey` | Any team member | Round-robin or first-available |
| `AssignedToProcessKey` | Automated process | Background jobs, API calls |
| `AssignedToRelationshipKey` | Dynamic rule | Assign to the submitter's manager |

## Managing teams
```sql
-- See all teams and their members
SELECT wt.TeamName, wtm.UserKey
FROM   [GlowConfigDev].[Glow].[WorkflowTeams]       wt
JOIN   [GlowConfigDev].[Glow].[WorkflowTeamMembers]  wtm
       ON wtm.WorkflowTeamKey = wt.WorkflowTeamKey
WHERE  wt.IsDisabled  = 0
AND    wtm.IsDisabled = 0
ORDER BY wt.TeamName;
```
