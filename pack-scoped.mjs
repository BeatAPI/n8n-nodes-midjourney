// Stage the scoped build in isolation. Never rewrite the original package manifest.
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';

const original = JSON.parse(readFileSync('package.json', 'utf8'));
assert.equal(original.name, 'n8n-nodes-midjourney');
const name = '@beatapi/n8n-nodes-midjourney';
const stage = mkdtempSync(join(tmpdir(), 'beatapi-scoped-'));
try {
  const { devDependencies, scripts, ...metadata } = original;
  const manifest = { ...metadata, homepage: 'https://beatapi.io/midjourney-api?variant=mj-v9', name, version: '1.0.2', publishConfig: { access: 'public' } };
  writeFileSync(join(stage, 'package.json'), JSON.stringify(manifest, null, 2) + '\n');
  for (const path of ['dist', 'workflows', 'LICENSE']) cpSync(path, join(stage, path), { recursive: true });
  const readme = readFileSync('README.md', 'utf8')
    .replace('(`n8n-nodes-midjourney`)', '(`' + name + '`)')
    .replace(/^\[!\[npm version\].*$/m, '')
    .replace('V9 演示', 'V9 demo')
    .replace('**The scoped package `@beatapi/n8n-nodes-midjourney` is pending publication.** The install commands below use the available unscoped package.',
      'For this scoped build, use the reviewed tarball on a separate instance. The commands below use a local file and do not require a public listing.')
    .replace(/In self-hosted n8n,[\s\S]*?npm install n8n-nodes-midjourney/,
      'From a separate self-hosted n8n nodes directory containing the tarball, run\n\n```sh\nnpm install ./beatapi-n8n-nodes-midjourney-1.0.2.tgz');
  assert.ok(readme.includes('npm install ./beatapi-n8n-nodes-midjourney-1.0.2.tgz'));
  assert.ok(!readme.includes('npm install n8n-nodes-midjourney') && !readme.includes('pending publication'));
  writeFileSync(join(stage, 'README.md'), readme);
  execFileSync('npm', ['pack', '--ignore-scripts', '--pack-destination', process.cwd()], { cwd: stage, stdio: 'inherit' });
} finally {
  rmSync(stage, { recursive: true, force: true });
}
