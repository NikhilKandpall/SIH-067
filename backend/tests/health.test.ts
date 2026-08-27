import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { app, startServer } from '../src/index.js';
import { Server } from 'node:http';

describe('Backend Baseline & Health API', () => {
  let server: Server;
  const testPort = 3099;

  test('should export an express application', () => {
    assert.ok(app);
  });

  test('GET /api/health returns healthy status and capabilities', async () => {
    server = startServer(testPort);
    try {
      const res = await fetch(`http://127.0.0.1:${testPort}/api/health`);
      assert.strictEqual(res.status, 200);
      const data = await res.json() as any;
      assert.strictEqual(data.status, 'HEALTHY');
      assert.strictEqual(data.service, 'oceanxplorer-backend');
      assert.strictEqual(data.mode, 'DEMONSTRATION_ENGINE');
      assert.strictEqual(data.capabilities.deterministicDemoData, true);
      assert.strictEqual(data.capabilities.incoisLiveProxy, false); // Honest about live INCOIS connection
    } finally {
      await new Promise<void>((resolve) => server.close(() => resolve()));
    }
  });
});
