# OceanXplorer — Dataset Adapter Plugin Architecture

## 1. Motivation

OceanXplorer is designed for plug-and-play integration with real operational ocean data feeds (such as INCOIS THREDDS, ERDDAP, OPeNDAP, CMEMS, or NetCDF4 archive stores) while maintaining total offline reliability via the deterministic demonstration adapter.

All dataset backends implement the standard `IDatasetAdapter` interface.

---

## 2. The `IDatasetAdapter` Interface

```typescript
// backend/src/plugins/adapter.ts

import {
  Dataset,
  DepthLevel,
  TimeStep,
  VariableKey,
  ScientificSlice,
  Observation,
  Profile,
  Track
} from '../models/types';

export interface IDatasetAdapter {
  readonly id: string;
  readonly name: string;

  getDatasets(): Promise<Dataset[]>;
  getDepths(datasetId: string): Promise<DepthLevel[]>;
  getTimes(datasetId: string): Promise<TimeStep[]>;
  getSlice(
    datasetId: string,
    variable: VariableKey,
    depthMeters: number,
    timeIso: string
  ): Promise<ScientificSlice>;
  getObservations(): Promise<Observation[]>;
  getObservationById(id: string): Promise<Observation | null>;
  getProfile(observationId: string): Promise<Profile | null>;
  getTrack(observationId: string): Promise<Track | null>;
}
```

---

## 3. Existing Implementation: `IncoisDemoAdapter`

The `IncoisDemoAdapter` (`backend/src/plugins/demoAdapter.ts`) delegates to `demoEngine.ts` to compute physically realistic, spatially consistent 2D grids and vertical Argo profiles using analytical oceanographic equations:

```typescript
// backend/src/plugins/demoAdapter.ts
export class IncoisDemoAdapter implements IDatasetAdapter {
  readonly id = 'incois-demo-adapter';
  readonly name = 'INCOIS Deterministic Simulation Adapter';
  ...
}
```

---

## 4. How to Implement a Live INCOIS / OPeNDAP Adapter

To connect real live INCOIS OPeNDAP / ERDDAP servers:

1. Create a new file `backend/src/plugins/incoisLiveAdapter.ts`.
2. Implement `IDatasetAdapter`:
   ```typescript
   import { IDatasetAdapter } from './adapter';

   export class IncoisLiveAdapter implements IDatasetAdapter {
     readonly id = 'incois-live-opendap';
     readonly name = 'INCOIS Live Operational Telemetry';

     async getSlice(datasetId, variable, depthMeters, timeIso) {
       // 1. Fetch subset from INCOIS OPeNDAP server (DODS protocol)
       // 2. Parse binary / NetCDF array into 2D float matrix
       // 3. Mark provenance as "REAL_DATA"
       // 4. Return formatted ScientificSlice
     }
     ...
   }
   ```
3. Register the new adapter in `backend/src/services/dataService.ts`.
