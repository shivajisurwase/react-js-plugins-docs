// @ts-check
const { catalog } = require('./catalog');

const bareName = (name) => name.replace(/^_/, '');

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  mainSidebar: [
    'intro',
    'installation',
    ...catalog.map((category) => ({
      type: 'category',
      label: category.label,
      collapsed: true,
      items: category.fns.map((fn) => `${category.id}/${bareName(fn.name)}`),
    })),
  ],
};

module.exports = sidebars;
