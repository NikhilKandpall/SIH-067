# OceanXplorer — REST API Reference

Base URL: `http://localhost:3001` (or relative path `/api` when served via Vite proxy).

---

## 1. System & Health

### `GET /api/health`
Returns backend health status, capability flags, and service metadata.

**Response `200 OK`**:
```json
{
  "status": "HEALTHY",
  "engine": "OceanXplorer Deterministic Data Engine",
  "version": "0.1.0-mvp",
  "capabilities": {
    "offlineMode": true,
    "sliceCaching": true,
    "comparisonEngine": true,
    "inSituProfiling": true
  }
}
```

---

## 2. Catalog & Metadata

### `GET /api/datasets`
Returns the list of available oceanographic model reanalysis datasets.

**Response `200 OK`**:
```json
[
  {
    "id": "incois-demo-hindcast-01",
    "title": "INCOIS Indian Ocean Numerical Reanalysis",
    "source": "INCOIS Numerical Modeling Division (Simulated)",
    "provenance": "DEMONSTRATION_DATA",
    "isDemo": true,
    "timeRange": {
      "start": "2026-08-20T00:00:00Z",
      "end": "2026-08-27T00:00:00Z"
    },
    "spatialBounds": {
      "latMin": -15.0,
      "latMax": 25.0,
      "lonMin": 45.0,
      "lonMax": 100.0
    }
  }
]
```

### `GET /api/depths`
Returns supported discrete vertical hydrographic depth levels.

**Response `200 OK`**:
```json
[
  { "id": "0", "depthMeters": 0, "label": "Surface (0m)", "zone": "EPIPELAGIC" },
  { "id": "50", "depthMeters": 50, "label": "50m", "zone": "EPIPELAGIC" },
  { "id": "100", "depthMeters": 100, "label": "100m", "zone": "THERMOCLINE" },
  { "id": "200", "depthMeters": 200, "label": "200m", "zone": "MESOPELAGIC" },
  { "id": "500", "depthMeters": 500, "label": "500m", "zone": "MESOPELAGIC" },
  { "id": "1000", "depthMeters": 1000, "label": "1000m", "zone": "BATHYPELAGIC" },
  { "id": "2000", "depthMeters": 2000, "label": "2000m", "zone": "ABYSSOPELAGIC" }
]
```

### `GET /api/times`
Returns available hindcast snapshots.

**Response `200 OK`**:
```json
[
  { "isoString": "2026-08-20T00:00:00Z", "label": "2026-08-20 00:00 UTC", "epochMs": 1787184000000 },
  { "isoString": "2026-08-21T00:00:00Z", "label": "2026-08-21 00:00 UTC", "epochMs": 1787270400000 },
  ...
]
```

---

## 3. 2D Field Slices

### `GET /api/slice`
Fetches a 2D geographic raster grid of ocean variables at a specific depth and time.

**Query Parameters**:
- `variable` (required): `temperature` | `salinity` | `current_u` | `current_v` | `chlorophyll` | `ssh`
- `depthMeters` (required): Integer depth (e.g. `0`, `50`, `100`, `200`, `500`, `1000`, `2000`)
- `timeIso` (required): ISO-8601 UTC timestamp
- `datasetId` (optional): Dataset identifier (default: `incois-demo-hindcast-01`)

**Response `200 OK`**:
```json
{
  "datasetId": "incois-demo-hindcast-01",
  "variable": "temperature",
  "depthMeters": 100,
  "timeIso": "2026-08-20T00:00:00Z",
  "grid": {
    "latMin": -15.0,
    "latMax": 25.0,
    "lonMin": 45.0,
    "lonMax": 100.0,
    "latResolution": 1.0,
    "lonResolution": 1.0,
    "rows": 41,
    "cols": 56
  },
  "values": [
    [22.4, 22.6, null, ...],
    ...
  ],
  "minObserved": 12.8,
  "maxObserved": 28.9,
  "provenance": "DEMONSTRATION_DATA"
}
```

---

## 4. In-Situ Observing Platforms & Profiles

### `GET /api/observations`
Returns catalog of active Argo floats and oceanographic buoys.

### `GET /api/observations/:id`
Returns single float metadata by ID (e.g. `WMO-6902765`).

### `GET /api/profiles/:id`
Returns vertical profile data ($0–2000\text{m}$) for the specified float.

### `GET /api/tracks/:id`
Returns 30-day historical drift trajectory points.

---

## 5. Scientific Comparison Engine

### `GET /api/comparison`
Computes statistical collocation comparison between model reanalysis field and in-situ Argo profile.

**Query Parameters**:
- `profileId` (required): Float ID (e.g. `WMO-6902765`)
- `variable` (optional): `temperature` (default) or `salinity`
- `datasetId` (optional): Model dataset ID

**Response `200 OK`**:
```json
{
  "profileId": "WMO-6902765",
  "variable": "temperature",
  "units": "°C",
  "floatLat": 12.5,
  "floatLon": 66.2,
  "timeIso": "2026-08-20T00:00:00Z",
  "bias": -0.24,
  "rmse": 0.48,
  "mae": 0.36,
  "pairedLevels": [
    { "depthMeters": 0, "observedValue": 28.6, "modelValue": 28.4, "difference": -0.2 },
    { "depthMeters": 50, "observedValue": 26.8, "modelValue": 26.5, "difference": -0.3 },
    { "depthMeters": 100, "observedValue": 22.1, "modelValue": 21.8, "difference": -0.3 },
    ...
  ],
  "provenance": "DEMONSTRATION_DATA"
}
```
