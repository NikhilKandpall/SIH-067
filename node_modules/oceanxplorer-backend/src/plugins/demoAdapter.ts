import { IDatasetAdapter, SliceQueryParams } from './adapter.js';
import {
  Dataset,
  VariableMetadata,
  ScientificSlice,
  Observation,
  Profile,
  Track,
  SpatialBounds,
  VariableKey
} from '../models/contracts.js';
import { VARIABLE_REGISTRY } from '../models/variables.js';
import {
  DEMO_DATASET,
  DEMO_OBSERVATIONS,
  generateSliceGrid,
  generateProfileForPlatform,
  generateTrackForPlatform,
  computeBathymetry,
  INDIAN_OCEAN_BOUNDS,
  GRID_CONFIG
} from '../datasets/demoEngine.js';

export class DemoDatasetAdapter implements IDatasetAdapter {
  id = 'demo-incois-adapter';
  name = 'Deterministic Demo Ocean Engine';
  isLive = false;

  async getDatasets(): Promise<Dataset[]> {
    return [DEMO_DATASET];
  }

  async getDatasetById(id: string): Promise<Dataset | null> {
    if (id === DEMO_DATASET.id) return DEMO_DATASET;
    return null;
  }

  async getVariables(): Promise<VariableMetadata[]> {
    return Object.values(VARIABLE_REGISTRY);
  }

  async getVariableById(id: VariableKey): Promise<VariableMetadata | null> {
    return VARIABLE_REGISTRY[id] || null;
  }

  async getSlice(params: SliceQueryParams): Promise<ScientificSlice> {
    const bounds = params.bounds || INDIAN_OCEAN_BOUNDS;
    return generateSliceGrid(params.variable, params.depthMeters, params.timeIso, bounds);
  }

  async getObservations(platform?: string): Promise<Observation[]> {
    if (!platform) return DEMO_OBSERVATIONS;
    return DEMO_OBSERVATIONS.filter((o) => o.platform === platform);
  }

  async getObservationById(id: string): Promise<Observation | null> {
    const obs = DEMO_OBSERVATIONS.find((o) => o.id === id || o.platformId === id);
    return obs || null;
  }

  async getProfileById(id: string): Promise<Profile | null> {
    return generateProfileForPlatform(id);
  }

  async getTrackById(id: string): Promise<Track | null> {
    return generateTrackForPlatform(id);
  }

  async getBathymetry(bounds: SpatialBounds = INDIAN_OCEAN_BOUNDS) {
    const latCount = Math.floor((bounds.maxLat - bounds.minLat) / GRID_CONFIG.latStep) + 1;
    const lonCount = Math.floor((bounds.maxLon - bounds.minLon) / GRID_CONFIG.lonStep) + 1;
    const elevations: number[][] = [];

    for (let r = 0; r < latCount; r++) {
      const lat = bounds.maxLat - r * GRID_CONFIG.latStep;
      const row: number[] = [];
      for (let c = 0; c < lonCount; c++) {
        const lon = bounds.minLon + c * GRID_CONFIG.lonStep;
        row.push(computeBathymetry(lat, lon));
      }
      elevations.push(row);
    }

    return { bounds, rows: latCount, cols: lonCount, elevations };
  }

  async getMetadata(): Promise<Record<string, unknown>> {
    return {
      engine: 'OceanXplorer Demo Simulation Engine',
      version: '0.1.0',
      dataset: DEMO_DATASET.id,
      coordinateSystem: 'EPSG:4326',
      provenance: 'DEMONSTRATION_DATA',
      supportedVariables: DEMO_DATASET.availableVariables,
      spatialBounds: DEMO_DATASET.spatialBounds,
      depthLevelsCount: DEMO_DATASET.depths.length,
      timeStepsCount: DEMO_DATASET.timeSteps.length,
      activeFloats: DEMO_OBSERVATIONS.length,
      offlineGuaranteed: true
    };
  }
}
