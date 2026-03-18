# Core Ingestion Engine

Reusable Node.js module that ingests markdown files into a NuLLM knowledge base. Dictionary-specific ingestors import this module and pass a configuration object.

## Usage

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

## Config Reference

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `contentDir` | `string` | Yes | Absolute path to the dictionary folder to scan for `.md` files |
| `repoRoot` | `string` | Yes | Absolute path to the repo root (used for relative path metadata) |
| `githubBaseUrl` | `string` | Yes | Base URL for constructing the `uri` field in each payload |
| `sourceSystem` | `string` | Yes | Value for `metadata.source_system` in the payload |
| `itemIdPrefix` | `string` | Yes | Prefix for KB item IDs (e.g. `nuds` produces `nuds-components-button`) |
| `kbNameDefault` | `string` | Yes | Default knowledge base name (overridable via `--kb` flag) |
| `envDefault` | `string` | Yes | Default NuLLM environment (overridable via `--env` flag) |
| `skipDirs` | `string[]` | No | Additional directory names to skip during file discovery |

## CLI Flags

These flags are parsed automatically from `process.argv` and override the config defaults:

| Flag | Description |
|------|-------------|
| `--dry-run` | List files and item IDs without calling the API |
| `--kb <name>` | Override the target knowledge base |
| `--env <env>` | Override the NuLLM environment (`staging` or `prod`) |

## How It Works

1. **Discovery** — Recursively walks `contentDir`, collecting all `.md` files while skipping hidden directories, `node_modules`, and any directories listed in `skipDirs`
2. **Payload** — For each file, reads its content, extracts the title from the first `# heading`, and builds a JSON payload with `uri`, `title`, `content`, `source`, `format`, and `metadata`
3. **Ingestion** — Writes the payload to a temp file and calls `nu-ist ser curl PUT` to upsert the item in the target knowledge base
4. **Summary** — Prints success/skipped/failed counts and a sample verification command

## Item ID Format

Item IDs are generated from the file path relative to `contentDir`:

```
{itemIdPrefix}-{path-segments-joined-by-dashes}
```

Examples (with prefix `nuds`):
- `components/button.md` -> `nuds-components-button`
- `components/v2/button-v2.md` -> `nuds-components-v2-button-v2`
- `01-foundations.md` -> `nuds-01-foundations`

## Dependencies

None. The module uses only Node.js built-in APIs (`fs`, `path`, `child_process`).
