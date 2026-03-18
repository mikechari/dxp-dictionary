const fs = require('fs').promises;
const path = require('path');
const { execSync } = require('child_process');

const DEFAULT_SKIP_DIRS = new Set([
  '.git', '.cursor', '.lsp', '.clj-kondo', 'node_modules',
]);

async function findMarkdownFiles(dir, skipDirs) {
  const skip = new Set([...DEFAULT_SKIP_DIRS, ...skipDirs]);
  return walkDir(dir, skip);
}

async function walkDir(dir, skip) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.name.startsWith('.') || skip.has(entry.name)) continue;

    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...await walkDir(fullPath, skip));
    } else if (entry.name.endsWith('.md')) {
      files.push(fullPath);
    }
  }

  return files.sort();
}

function filePathToItemId(filePath, config) {
  const relative = path.relative(config.contentDir, filePath);
  return config.itemIdPrefix + '-' + relative
    .replace(/\.md$/, '')
    .replace(/[/\\]/g, '-')
    .toLowerCase();
}

function extractTitle(content, filePath) {
  const match = content.match(/^#\s+(.+)$/m);
  if (match) return match[1].trim();
  return path.basename(filePath, '.md')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
}

function buildPayload(content, filePath, config) {
  const relative = path.relative(config.repoRoot, filePath);
  return {
    uri: `${config.githubBaseUrl}/${path.relative(config.contentDir, filePath)}`,
    title: extractTitle(content, filePath),
    content,
    source: 'static',
    format: 'md',
    metadata: {
      source_system: config.sourceSystem,
      file_path: relative,
      ingested_at: new Date().toISOString(),
    },
  };
}

async function ingestFile(filePath, kbName, env, config) {
  const content = (await fs.readFile(filePath, 'utf-8')).trim();

  if (!content || content.length < 10) {
    return { status: 'skipped', file: filePath, reason: 'empty' };
  }

  const itemId = filePathToItemId(filePath, config);
  const payload = buildPayload(content, filePath, config);
  const tmpFile = path.join('/tmp', `nullm-${itemId}.json`);

  await fs.writeFile(tmpFile, JSON.stringify(payload, null, 2));

  const cmd = [
    'nu-ist ser curl PUT global llm-data-source',
    `/api/v1/knowledge-bases/${kbName}/items/${itemId}`,
    `--env ${env}`,
    `-- -d @${tmpFile} -i`,
  ].join(' ');

  try {
    execSync(cmd, { encoding: 'utf-8', stdio: 'pipe' });
    await fs.unlink(tmpFile).catch(() => {});
    return { status: 'success', file: filePath, itemId };
  } catch (error) {
    await fs.unlink(tmpFile).catch(() => {});
    return { status: 'failed', file: filePath, itemId, error: error.message };
  }
}

function parseArgs(argv, defaults) {
  const args = argv.slice(2);
  const opts = {
    dryRun: args.includes('--dry-run'),
    kbName: defaults.kbName,
    env: defaults.env,
  };

  const kbIdx = args.indexOf('--kb');
  if (kbIdx !== -1 && args[kbIdx + 1]) opts.kbName = args[kbIdx + 1];

  const envIdx = args.indexOf('--env');
  if (envIdx !== -1 && args[envIdx + 1]) opts.env = args[envIdx + 1];

  return opts;
}

async function runIngestion(config) {
  const opts = parseArgs(process.argv, {
    kbName: config.kbNameDefault,
    env: config.envDefault,
  });

  console.log(`${config.sourceSystem} — Knowledge Base Ingestor`);
  console.log('='.repeat(45));
  console.log(`  KB:          ${opts.kbName}`);
  console.log(`  Env:         ${opts.env}`);
  console.log(`  Dry run:     ${opts.dryRun}`);
  console.log(`  Content dir: ${config.contentDir}\n`);

  const files = await findMarkdownFiles(config.contentDir, config.skipDirs || []);
  console.log(`Found ${files.length} markdown files\n`);

  const results = { success: 0, skipped: 0, failed: 0 };
  const failures = [];

  for (let i = 0; i < files.length; i++) {
    const rel = path.relative(config.contentDir, files[i]);
    const itemId = filePathToItemId(files[i], config);

    if (opts.dryRun) {
      console.log(`[${i + 1}/${files.length}] ${rel} -> ${itemId}`);
      results.success++;
      continue;
    }

    process.stdout.write(`[${i + 1}/${files.length}] ${rel} ... `);
    const result = await ingestFile(files[i], opts.kbName, opts.env, config);

    if (result.status === 'success') {
      console.log('OK');
      results.success++;
    } else if (result.status === 'skipped') {
      console.log(`SKIP (${result.reason})`);
      results.skipped++;
    } else {
      console.log('FAIL');
      results.failed++;
      failures.push({ file: rel, error: result.error });
    }

    await new Promise(r => setTimeout(r, 300));
  }

  console.log('\n--- Summary ---');
  console.log(`  Success: ${results.success}`);
  console.log(`  Skipped: ${results.skipped}`);
  console.log(`  Failed:  ${results.failed}`);
  console.log(`  Total:   ${files.length}`);

  if (failures.length > 0) {
    console.log('\nFailed files:');
    for (const f of failures) {
      console.log(`  - ${f.file}`);
    }
  }

  if (results.success > 0 && !opts.dryRun) {
    const sampleId = filePathToItemId(files[0], config);
    console.log('\nVerify with:');
    console.log(`  nu-ist ser curl GET global llm-data-source /api/v1/knowledge-bases/${opts.kbName}/items/${sampleId} --env ${opts.env}`);
  }
}

module.exports = { runIngestion };
