// Generates one markdown page per function + a _category_.json per category,
// from catalog.js. Run: node scripts/generate-docs.js
//
// Docusaurus ignores files whose name starts with "_" (treated as partials),
// and every utility here is "_"-prefixed. So the file on disk drops the leading
// underscore (e.g. _isValidEmail -> isValidEmail.md) while the page TITLE and all
// content keep the real "_"-prefixed name. The doc id is "<category>/<bareName>".
const fs = require('fs');
const path = require('path');
const { catalog } = require('../catalog');

const DOCS = path.join(__dirname, '..', 'docs');

function yamlString(s) {
  return JSON.stringify(s);
}

// Bare name = real name without a single leading underscore (used for filename/id/slug).
function bareName(name) {
  return name.replace(/^_/, '');
}

function pageBody(fn, category) {
  const bare = bareName(fn.name);
  return `---
id: ${bare}
title: ${yamlString(fn.name)}
sidebar_label: ${yamlString(fn.name)}
description: ${yamlString(fn.summary)}
---

# \`${fn.name}\`

${fn.summary}

## Usage

\`\`\`ts
import { ${fn.name} } from 'react-js-plugins';

${fn.code}
\`\`\`

:::tip
\`${fn.name}\` is part of the **${category.label.replace(/^[^\sA-Za-z]+\s*/, '')}** group. It is fully type-safe and works across all modern browsers.
:::
`;
}

let pageCount = 0;
for (const category of catalog) {
  const dir = path.join(DOCS, category.id);
  fs.mkdirSync(dir, { recursive: true });

  fs.writeFileSync(
    path.join(dir, '_category_.json'),
    JSON.stringify(
      { label: category.label, collapsible: true, collapsed: true },
      null,
      2
    ) + '\n'
  );

  for (const fn of category.fns) {
    fs.writeFileSync(path.join(dir, `${bareName(fn.name)}.md`), pageBody(fn, category));
    pageCount++;
  }
}

console.log(`Generated ${pageCount} function pages across ${catalog.length} categories.`);
