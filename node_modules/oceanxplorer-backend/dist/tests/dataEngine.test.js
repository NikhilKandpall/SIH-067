import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { startServer } from '../src/index.js';
describe('Phase 2 — Deterministic Data Engine & API Suite', () => {
    let server;
    const testPort = 3098;
    const baseUrl = `http://127.0.0.1:${testPort}`;
    test('Start test API server', () => {
        server = startServer(testPort);
        assert.ok(server);
    });
    // 1. Valid Slice Query
    test('GET /api/slice returns valid 2D grid slice with metadata and bounds', async () => {
        const res = await fetch(`${baseUrl}/api/slice?variable=temperature&depth=0&time=2026-08-20T00:00:00Z`);
        assert.strictEqual(res.status, 200);
        const json = await res.json();
        assert.ok(json.data);
        assert.strictEqual(json.data.variable, 'temperature');
        assert.strictEqual(json.data.depthMeters, 0);
        assert.strictEqual(json.data.provenance, 'DEMONSTRATION_DATA');
        assert.ok(Array.isArray(json.data.values));
        assert.ok(json.data.values.length > 10);
        assert.ok(json.data.values[0].length > 10);
        assert.ok(typeof json.data.minObserved === 'number');
        assert.ok(typeof json.data.maxObserved === 'number');
    });
    // 2. Deterministic Consistency
    test('Deterministic slice: duplicate queries return strictly identical values', async () => {
        const res1 = await fetch(`${baseUrl}/api/slice?variable=salinity&depth=100&time=2026-08-21T00:00:00Z`);
        const res2 = await fetch(`${baseUrl}/api/slice?variable=salinity&depth=100&time=2026-08-21T00:00:00Z`);
        const data1 = await res1.json();
        const data2 = await res2.json();
        assert.deepStrictEqual(data1.data.values, data2.data.values);
    });
    // 3. Invalid Variable (400 Bad Request)
    test('GET /api/slice with invalid variable returns 400 Bad Request', async () => {
        const res = await fetch(`${baseUrl}/api/slice?variable=nonexistent_var&depth=0`);
        assert.strictEqual(res.status, 400);
        const json = await res.json();
        assert.ok(json.error.includes('Invalid variable'));
    });
    // 4. Invalid Depth (400 Bad Request)
    test('GET /api/slice with invalid depth returns 400 Bad Request', async () => {
        const res = await fetch(`${baseUrl}/api/slice?variable=temperature&depth=-50`);
        assert.strictEqual(res.status, 400);
        const json = await res.json();
        assert.ok(json.error.includes('Invalid depth'));
    });
    // 5. Invalid Time Format (400 Bad Request)
    test('GET /api/slice with invalid time returns 400 Bad Request', async () => {
        const res = await fetch(`${baseUrl}/api/slice?variable=temperature&depth=0&time=invalid-date-string`);
        assert.strictEqual(res.status, 400);
        const json = await res.json();
        assert.ok(json.error.includes('Invalid time'));
    });
    // 6. Observation Lookup & 404
    test('GET /api/observations returns float catalog and GET /api/observations/:id returns single float', async () => {
        const resList = await fetch(`${baseUrl}/api/observations`);
        assert.strictEqual(resList.status, 200);
        const jsonList = await resList.json();
        assert.ok(jsonList.data.length >= 4);
        const firstId = jsonList.data[0].id;
        const resItem = await fetch(`${baseUrl}/api/observations/${firstId}`);
        assert.strictEqual(resItem.status, 200);
        const jsonItem = await resItem.json();
        assert.strictEqual(jsonItem.data.id, firstId);
        assert.strictEqual(jsonItem.data.provenance, 'DEMONSTRATION_DATA');
        // Missing float ID
        const resMissing = await fetch(`${baseUrl}/api/observations/UNKNOWN-FLOAT-9999`);
        assert.strictEqual(resMissing.status, 404);
    });
    // 7. Profile Lookup & Vertical Stratification
    test('GET /api/profiles/:id returns vertical stratified levels', async () => {
        const res = await fetch(`${baseUrl}/api/profiles/INCOIS-ARGO-2901842`);
        assert.strictEqual(res.status, 200);
        const json = await res.json();
        assert.ok(json.data.levels.length > 5);
        // Upper ocean warmer than deep ocean (thermocline test)
        const surfaceT = json.data.levels[0].temperature;
        const deepT = json.data.levels[json.data.levels.length - 1].temperature;
        assert.ok(surfaceT > deepT, 'Surface water should be warmer than abyssal depth');
    });
    // 8. Bathymetric Grid
    test('GET /api/grid returns elevations matrix with ocean depths', async () => {
        const res = await fetch(`${baseUrl}/api/grid`);
        assert.strictEqual(res.status, 200);
        const json = await res.json();
        assert.ok(json.data.elevations);
        assert.ok(json.data.rows > 10);
        assert.ok(json.data.cols > 10);
    });
    // 9. Platform Track Trajectory
    test('GET /api/tracks/:id returns drift trajectory points', async () => {
        const res = await fetch(`${baseUrl}/api/tracks/INCOIS-ARGO-2901842`);
        assert.strictEqual(res.status, 200);
        const json = await res.json();
        assert.ok(json.data.points.length > 0);
    });
    // 10. Metadata Response
    test('GET /api/metadata returns provenance and engine capabilities', async () => {
        const res = await fetch(`${baseUrl}/api/metadata`);
        assert.strictEqual(res.status, 200);
        const json = await res.json();
        assert.strictEqual(json.data.provenance, 'DEMONSTRATION_DATA');
        assert.strictEqual(json.data.offlineGuaranteed, true);
    });
    test('Stop test server', async () => {
        await new Promise((resolve) => server.close(() => resolve()));
    });
});
