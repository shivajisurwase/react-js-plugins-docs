// @ts-check
const { themes: chromaThemes } = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'react-js-plugins',
  tagline: 'A lightweight, type-safe utility toolkit for React & JavaScript developers',
  favicon: 'img/logo.svg',
  url: 'https://react-js-plugins.dev',
  baseUrl: '/',
  organizationName: 'shivaji-surwase',
  projectName: 'react-js-plugins',
  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: { defaultLocale: 'en', locales: ['en'] },

  markdown: { mermaid: true },
  themes: [
    '@docusaurus/theme-mermaid',
    [
      // Offline, build-time full-text search — no external service or API keys.
      require.resolve('@easyops-cn/docusaurus-search-local'),
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        hashed: true,
        indexDocs: true,
        indexBlog: false,
        docsRouteBasePath: '/',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      }),
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '/',
          showLastUpdateTime: false,
          showLastUpdateAuthor: false,
        },
        blog: false,
        theme: { customCss: require.resolve('./src/css/custom.css') },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/logo.svg',

      navbar: {
        title: 'react-js-plugins',
        items: [
          { type: 'docSidebar', sidebarId: 'mainSidebar', position: 'left', label: 'Docs' },
          {
            href: 'https://www.npmjs.com/package/react-js-plugins',
            label: 'npm',
            position: 'right',
          },
        ],
      },

      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              { label: 'Introduction', to: '/' },
              { label: 'Installation', to: '/installation' },
            ],
          },
          {
            title: 'Community',
            items: [
              { label: 'npm', href: 'https://www.npmjs.com/package/react-js-plugins' },
            ],
          },
        ],
        copyright: `MIT © 2022–${new Date().getFullYear()} Shivaji Surwase`,
      },

      prism: {
        theme: chromaThemes.oneLight,
        darkTheme: chromaThemes.oneDark,
        additionalLanguages: ['bash', 'json', 'tsx', 'typescript'],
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
    }),
};

module.exports = config;
