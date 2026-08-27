import { IDatasetAdapter } from '../plugins/adapter.js';
import { DemoDatasetAdapter } from '../plugins/demoAdapter.js';
import { VariableKey, SpatialBounds } from '../models/contracts.js';
import { VARIABLE_REGISTRY } from '../models/variables.js';
import { DEMO_DEPTHS, DEMO_TIMESTEPS } from '../datasets/demoEngine.js';

export class DataService {
  private adapter: IDatasetAdapter;

  constructor(adapter?: IDatasetAdapter) {
    this.adapter = adapter || new DemoDatasetAdapter();
  }

  async listDatasets() {
    return this.adapter.getDatasets();
  }

  async getDataset(id: string) {
    const ds = await this.adapter.getDatasetById(id);
    if (!ds) {
      throw { status: 404, message: `Dataset not found: '${id}'` };
    }
    return ds;
  }

  async listVariables() {
    return this.adapter.getVariables();
  }

  async getVariable(id: string) {
    const key = id as VariableKey;
    const v = await this.adapter.getVariableById(key);
    if (!v) {
      throw { status: 404, message: `Variable not found: '${id}'` };
    }
    return v;
  }

  async listTimes() {
    return DEMO_TIMESTEPS;
  }

  async listDepths() {
    return DEMO_DEPTHS;
  }

  async getBathymetryGrid(bounds?: SpatialBounds) {
    return this.adapter.getBathymetry(bounds);
  }

  async getSlice(query: {
    datasetId?: string;
    variable?: string;
    depth?: string | number;
    time?: string;
    minLat?: string | number;
    maxLat?: string | number;
    minLon?: string | number;
    maxLon?: string | number;
  }) {
    // 1. Variable validation
    if (!query.variable) {
      throw { status: 400, message: "Missing required query parameter: 'variable'" };
    }
    const varKey = query.variable as VariableKey;
    const varMeta = VARIABLE_REGISTRY[varKey];
    if (!varMeta) {
      throw { 
        status: 400, 
        message: `Invalid variable '${query.variable}'. Supported: ${Object.keys(VARIABLE_REGISTRY).join(', ')}` 
      };
    }
    if (!varMeta.isAvailable) {
      throw {
        status: 400,
        message: `Variable '${query.variable}' is configured in registry but not available in active dataset.`
      };
    }

    // 2. Depth validation
    const depthMeters = query.depth !== undefined ? Number(query.depth) : 0;
    if (isNaN(depthMeters) || depthMeters < 0 || depthMeters > 6000) {
      throw { 
        status: 400, 
        message: `Invalid depth '${query.depth}'. Depth must be a non-negative number between 0 and 6000 meters.` 
      };
    }

    // 3. Time validation
    const timeIso = query.time || DEMO_TIMESTEPS[0].isoString;
    const isValidTime = DEMO_TIMESTEPS.some((t) => t.isoString === timeIso);
    if (!isValidTime && isNaN(Date.parse(timeIso))) {
      throw {
        status: 400,
        message: `Invalid time format '${query.time}'. Must be a valid ISO 8601 string.`
      };
    }

    // 4. Optional Spatial Bounds
    let bounds: SpatialBounds | undefined;
    if (query.minLat !== undefined && query.maxLat !== undefined && query.minLon !== undefined && query.maxLon !== undefined) {
      bounds = {
        minLat: Number(query.minLat),
        maxLat: Number(query.maxLat),
        minLon: Number(query.minLon),
        maxLon: Number(query.maxLon)
      };
      if (bounds.minLat >= bounds.maxLat || bounds.minLon >= bounds.maxLon) {
        throw { status: 400, message: 'Invalid spatial bounds: minLat/minLon must be less than maxLat/maxLon' };
      }
    }

    return this.adapter.getSlice({
      datasetId: query.datasetId,
      variable: varKey,
      depthMeters,
      timeIso,
      bounds
    });
  }

  async listObservations(platform?: string) {
    return this.adapter.getObservations(platform);
  }

  async getObservation(id: string) {
    const obs = await this.adapter.getObservationById(id);
    if (!obs) {
      throw { status: 404, message: `Observation platform '${id}' not found` };
    }
    return obs;
  }

  async getProfile(id: string) {
    const prof = await this.adapter.getProfileById(id);
    if (!prof) {
      throw { status: 404, message: `Vertical profile for platform '${id}' not found` };
    }
    return prof;
  }

  async getTrack(id: string) {
    const track = await this.adapter.getTrackById(id);
    if (!track) {
      throw { status: 404, message: `Trajectory track for platform '${id}' not found` };
    }
    return track;
  }

  async getMetadata() {
    return this.adapter.getMetadata();
  }
}

export const defaultDataService = new DataService();
