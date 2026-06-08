// @ts-check
const { themes: chromaThemes } = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Glow Workflow Docs',
  tagline: 'Complete reference for the Glow Workflow Application',
  favicon: 'img/favicon.ico',
  url: 'https://your-domain.com',
  baseUrl: '/',
  organizationName: 'your-org',
  projectName: 'glow-docs',
  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: { defaultLocale: 'en', locales: ['en'] },

  markdown: { mermaid: true },
  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '/',
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
        },
        blog: false,
        theme: { customCss: require.resolve('./src/css/custom.css') },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/glow-social-card.png',

      navbar: {
        title: 'Glow Docs',
        logo: { alt: 'Glow Workflow Logo', src: 'img/logo.svg' },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'mainSidebar',
            position: 'left',
            label: '📖 Documentation',
          },
          {
            to: '/table-reference',
            label: '🗄️ Tables',
            position: 'left',
          },
          {
            to: '/sql-queries',
            label: '💾 SQL Queries',
            position: 'left',
          },
          {
            to: '/glossary',
            label: '📖 Glossary',
            position: 'left',
          },
          {
            href: 'https://github.com/your-org/glow',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },

      footer: {
        style: 'dark',
        links: [
          {
            title: 'Guides',
            items: [
              { label: 'Introduction', to: '/' },
              { label: 'Architecture', to: '/architecture/overview' },
              { label: 'Workflow Designer', to: '/workflow-designer/getting-started' },
              { label: 'Form Builder', to: '/form-builder/overview' },
            ],
          },
          {
            title: 'Reference',
            items: [
              { label: 'Table Reference', to: '/table-reference' },
              { label: 'SQL Queries', to: '/sql-queries' },
              { label: 'Glossary', to: '/glossary' },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Glow Workflow Application. Built with Docusaurus.`,
      },

      prism: {
        theme: chromaThemes.oneLight,
        darkTheme: chromaThemes.oneDark,
        additionalLanguages: ['sql', 'bash', 'json'],
      },

      mermaid: {
        theme: { light: 'base', dark: 'dark' },
      },

      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },

      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: true,
        },
      },

      algolia: {
        // Replace with your own Algolia credentials after signing up at https://docsearch.algolia.com
        appId: 'YOUR_APP_ID',
        apiKey: 'YOUR_SEARCH_API_KEY',
        indexName: 'glow-docs',
        contextualSearch: true,
      },
    }),
};

module.exports = config;
