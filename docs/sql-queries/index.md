---
id: index
title: SQL Query Library
sidebar_label: Overview
---

# SQL Query Library

Copy-ready SQL queries for every common task with the Glow workflow system.

| Query page | What it covers |
|---|---|
| [Fetch Workflow](/sql-queries/fetch-workflow) | Read a workflow, its steps, connectors, form, instances |
| [Step History](/sql-queries/step-history) | Audit trail, who did what and when |
| [Delete Workflow](/sql-queries/delete-workflow) | Safe delete with transaction + rollback |
| [Reports](/sql-queries/reports) | Row counts, completion stats, usage reports |

---

## Quick reference — all tables

```sql
-- All 37 tables in the Glow schema
SELECT TABLE_SCHEMA, TABLE_NAME, TABLE_TYPE
FROM   [GlowConfigDev].INFORMATION_SCHEMA.TABLES
WHERE  TABLE_SCHEMA = 'Glow'
ORDER BY TABLE_NAME;
```

---

## Quick reference — table row counts

```sql
SELECT
    t.TABLE_NAME,
    p.rows AS RowCount
FROM   [GlowConfigDev].INFORMATION_SCHEMA.TABLES t
JOIN   [GlowConfigDev].sys.tables    st ON st.name      = t.TABLE_NAME
JOIN   [GlowConfigDev].sys.schemas   ss ON ss.schema_id = st.schema_id
                                       AND ss.name      = t.TABLE_SCHEMA
JOIN   [GlowConfigDev].sys.partitions p ON p.object_id  = st.object_id
                                       AND p.index_id  IN (0,1)
WHERE  t.TABLE_SCHEMA = 'Glow'
ORDER BY p.rows DESC;
```
