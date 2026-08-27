import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/index.js';
describe('Phase 8 — Model vs Observation Scientific Comparison API', () => {
    let server;
    let baseUrl;
    before((_, done) => {
        server = app.listen(0, () => {
            const address = server.address();
            if (typeof address === 'object' && address !== null) {
                baseUrl = `http://localhost:${address.port}`;
            }
            done();
        });
    });
    after((_, done) => {
        server.close(done);
    });
    test('GET /api/comparison without profileId returns 400 Bad Request', async () => {
        const res = await fetch(`${baseUrl}/api/comparison`);
        assert.equal(res.status, 400);
        const body = (await res.json());
        assert.ok(body.error.includes('profileId'));
    });
    test('GET /api/comparison with non-existent profileId returns 404 Not Found', async () => {
        const res = await fetch(`${baseUrl}/api/comparison?profileId=invalid-argo-9999`);
        assert.equal(res.status, 404);
    });
    test('GET /api/comparison returns paired levels and valid statistics (Bias, RMSE, MAE)', async () => {
        const res = await fetch(`${baseUrl}/api/comparison?profileId=INCOIS-ARGO-2901842&variable=temperature`);
        assert.equal(res.status, 200);
        const body = (await res.json());
        const data = body.data;
        assert.ok(data);
        assert.ok(data.profileId.includes('2901842'), `Expected profileId to contain '2901842', got: ${data.profileId}`);
        assert.equal(data.variable, 'temperature');
        assert.ok(Array.isArray(data.levels));
        assert.ok(data.levels.length > 0);
        // Verify level object properties
        const firstLevel = data.levels[0];
        assert.ok('depthMeters' in firstLevel);
        assert.ok('modelValue' in firstLevel);
        assert.ok('observationValue' in firstLevel);
        assert.ok('difference' in firstLevel);
        // Verify statistical summary metrics
        const stats = data.statistics;
        assert.ok(stats.pairedCount >= 3);
        assert.equal(typeof stats.bias, 'number');
        assert.equal(typeof stats.rmse, 'number');
        assert.equal(typeof stats.mae, 'number');
        // Verify provenance fields
        assert.ok(data.provenance.model.includes('DEMONSTRATION_DATA'));
        assert.ok(data.provenance.observation.includes('DEMONSTRATION_DATA'));
    });
});
