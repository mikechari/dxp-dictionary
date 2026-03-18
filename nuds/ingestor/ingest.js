const path = require('path');
const { runIngestion } = require('../../core/ingest');

runIngestion({
  contentDir:    path.resolve(__dirname, '..'),
  repoRoot:      path.resolve(__dirname, '../..'),
  githubBaseUrl: 'https://github.com/nubank/dxp-dictionary/blob/main/nuds',
  sourceSystem:  'nuds-dictionary',
  itemIdPrefix:  'nuds',
  kbNameDefault: 'nuds-platform',
  envDefault:    'prod',
  skipDirs:      ['ingestor', 'node_modules'],
});
