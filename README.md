# DXP Dictionary

Central repository for design and experience dictionaries used across Nubank products. Each dictionary lives in its own folder with markdown documentation and a dedicated ingestor to push content into a NuLLM knowledge base.

---

## Structure

```
dxp-dictionary/
├── core/                  # Reusable ingestion engine
│   └── ingest.js
├── nuds/                  # NuDS (Nubank Design System) dictionary
│   ├── README.md
│   ├── 01-foundations.md
│   ├── ...
│   ├── components/
│   │   ├── button.md
│   │   └── v2/
│   │       └── button-v2.md
│   └── ingestor/
│       ├── ingest.js      # NuDS-specific config
│       └── package.json
```

## Available Dictionaries

| Dictionary | Folder | Knowledge Base | Description |
|------------|--------|----------------|-------------|
| NuDS | `nuds/` | `nuds-platform` | Nubank Design System — tokens, components, styling rules, handoff process |

## How It Works

Each dictionary folder contains:

1. **Markdown files** — the actual documentation content
2. **An `ingestor/` subfolder** — a thin wrapper that imports `core/ingest.js` and sets dictionary-specific configuration (KB name, item ID prefix, GitHub URL, etc.)

Running the ingestor finds all `.md` files in the dictionary folder, builds a JSON payload for each, and PUTs them into the target NuLLM knowledge base via `nu-ist ser curl`.

## Quick Start

```bash
# Preview what the NuDS ingestor would send (no API calls)
cd nuds/ingestor && npm run ingest:dry-run

# Actually ingest all NuDS docs to nuds-platform
cd nuds/ingestor && npm run ingest
```

## Adding a New Dictionary

1. Create a folder at the repo root (e.g. `my-dict/`)
2. Add your markdown files inside it
3. Create `my-dict/ingestor/ingest.js`:

```js
const path = require('path');
const { runIngestion } = require('../../core/ingest');

runIngestion({
  contentDir:    path.resolve(__dirname, '..'),
  repoRoot:      path.resolve(__dirname, '../..'),
  githubBaseUrl: 'https://github.com/nubank/dxp-dictionary/blob/main/my-dict',
  sourceSystem:  'my-dict',
  itemIdPrefix:  'my-dict',
  kbNameDefault: 'my-kb-name',
  envDefault:    'prod',
  skipDirs:      ['ingestor', 'node_modules'],
});
```

4. Create `my-dict/ingestor/package.json` with `ingest` and `ingest:dry-run` scripts
5. Run `cd my-dict/ingestor && npm run ingest`

See [`core/README.md`](core/README.md) for the full config reference.

## Setting Up nu-knowledge-base MCP in Cursor

Once content is ingested, you can query it from Cursor via the nu-knowledge-base MCP.

### Prerequisites

- `uv` installed and Python env configured
- `nucli` up to date: `nu update`
- CodeArtifact login: `nu codeartifact login python`
- IST scopes `llm-chat` and `llm-search` (request at `https://backoffice.ist.nubank.world/identity-hub/#/accesses/request`)

### Setup

```bash
# Install and wire the MCP into Cursor
nu llm mcp kb setup cursor

# Fix known logs folder issue
cd ~/dev/nu/nucli/nucli.d/llm.d/mcp.d/kb.d/kb_server/ && mkdir -p logs && echo '' >> logs/mcp_server.log
```

Restart Cursor, then open MCP settings (**Cmd + Shift + P** > "View: Open MCP Settings") and verify `nu-knowledge-base-mcp-nu-cli` is enabled.

### Test

> "Using nu-knowledge-base-mcp-nu-cli access nuds-platform kb and search for NuDS button documentation"

## Troubleshooting

### Node.js crashes with `Library not loaded: libsimdjson`

Homebrew dependency mismatch. Fix with:

```bash
brew reinstall node
# or if needed:
brew reinstall simdjson && brew reinstall node
```

### `npm error ENOENT: package.json`

You are running `npm run ingest` from the wrong directory. Run from inside the ingestor folder:

```bash
cd nuds/ingestor && npm run ingest:dry-run
```

Or invoke directly:

```bash
node nuds/ingestor/ingest.js --dry-run
```
