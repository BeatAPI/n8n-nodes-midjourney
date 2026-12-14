import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

test('all bundled n8n workflow JSON files parse and resolve connections cleanly', () => {
  const dir = path.resolve('workflows');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
  assert.equal(files.length, 3);
  for (const file of files) {
    const wf = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    const names = new Set(wf.nodes.map((n) => n.name));
    for (const [src, targets] of Object.entries(wf.connections)) {
      assert.ok(names.has(src), `${file}: missing source node ${src}`);
      for (const group of targets.main) {
        for (const edge of group) {
          assert.ok(names.has(edge.node), `${file}: missing target node ${edge.node}`);
        }
      }
    }
  }
});

test('compiled Midjourney node submits mj-v9 generate and polls status cleanly', async () => {
  const { Midjourney } = require('../dist/nodes/Midjourney/Midjourney.node.js');
  const node = new Midjourney();
  const requests = [];

  const params = {
    model: 'mj-v9',
    action: 'generate',
    prompt: 'Sunlit concrete courtyard --s 150',
    aspectRatio: '16:9',
    quality: 'hd',
    speed: 'relax',
    draft: false,
    sourceTaskId: '',
    index: 1,
    images: '',
    callbackUrl: '',
  };

  const ctx = {
    getInputData: () => [{ json: {} }],
    getCredentials: async () => ({ apiKey: 'sk-test', baseUrl: 'https://api.beatapi.io' }),
    getNodeParameter: (name) => params[name],
    helpers: {
      httpRequestWithAuthentication: async (_cred, opts) => {
        requests.push(opts);
        return { data: { id: 'task_0123456789abcdef0123456789abcdef', status: 'queued' } };
      },
    },
  };

  const result = await node.execute.call(ctx);
  assert.equal(result[0][0].json.id, 'task_0123456789abcdef0123456789abcdef');
  assert.equal(requests[0].method, 'POST');
  assert.equal(requests[0].url, 'https://api.beatapi.io/v1/images/tasks');
  assert.deepEqual(requests[0].body, {
    model: 'mj-v9',
    action: 'generate',
    prompt: 'Sunlit concrete courtyard --s 150',
    aspect_ratio: '16:9',
    quality: 'hd',
  });
});
