// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  mainSidebar: [
    {
      type: 'doc',
      id: 'intro',
      label: '🏠 Introduction',
    },
    {
      type: 'category',
      label: '🗂️ Architecture',
      collapsed: false,
      items: [
        'architecture/overview',
        'architecture/erd',
      ],
    },
    {
      type: 'category',
      label: '💡 Core Concepts',
      collapsed: false,
      items: [
        'concepts/config-vs-runtime',
        'concepts/steps-vs-connectors',
        'concepts/processes',
      ],
    },
    {
      type: 'category',
      label: '⚙️ Workflow Designer',
      collapsed: false,
      items: [
        'workflow-designer/getting-started',
        'workflow-designer/steps-connectors',
        'workflow-designer/actions-permissions',
        'workflow-designer/teams-assignments',
      ],
    },
    {
      type: 'category',
      label: '📋 Form Builder',
      collapsed: false,
      items: [
        'form-builder/overview',
        'form-builder/question-types',
        'form-builder/validations',
      ],
    },
    {
      type: 'category',
      label: '▶️ Runtime & Instances',
      collapsed: false,
      items: [
        'runtime/instances',
        'runtime/audit-trail',
      ],
    },
    {
      type: 'category',
      label: '🔔 Notifications',
      collapsed: true,
      items: [
        'notifications/overview',
      ],
    },
    {
      type: 'category',
      label: '🗄️ Table Reference',
      collapsed: true,
      items: [
        'table-reference/index',
        'table-reference/core',
        'table-reference/steps-connectors',
        'table-reference/form-questions',
        'table-reference/runtime-tables',
        'table-reference/notifications-system',
      ],
    },
    {
      type: 'category',
      label: '💾 SQL Query Library',
      collapsed: true,
      items: [
        'sql-queries/index',
        'sql-queries/fetch-workflow',
        'sql-queries/step-history',
        'sql-queries/delete-workflow',
        'sql-queries/reports',
      ],
    },
    {
      type: 'doc',
      id: 'glossary',
      label: '📖 Glossary',
    },
  ],
};

module.exports = sidebars;
