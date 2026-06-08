# Glow Workflow Documentation

Built with [Docusaurus](https://docusaurus.io/).

## Quick start

```bash
npm install
npm start
```

Opens at http://localhost:3000

## Build for production

```bash
npm run build
npm run serve
```

## Deploy to GitHub Pages

1. Update `docusaurus.config.js`:
   - Set `url` to your GitHub Pages URL
   - Set `organizationName` and `projectName`
2. Run: `npm run deploy`

## Search (Algolia)
Sign up at https://docsearch.algolia.com for a free API key, then update the `algolia` config in `docusaurus.config.js`.

## Structure

```
docs/
├── intro.md                    # Home page
├── architecture/               # ERD, overview
├── concepts/                   # Core concepts
├── workflow-designer/          # Design guide
├── form-builder/               # Form guide
├── runtime/                    # Runtime guide
├── notifications/              # Notifications
├── table-reference/            # All 37 tables
├── sql-queries/                # SQL library
└── glossary.md                 # Terms
```
