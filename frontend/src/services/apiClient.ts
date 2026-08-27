import {
  Dataset,
  VariableMetadata,
  DepthLevel,
  TimeStep,
  ScientificSlice,
  Observation,
  Profile,
  Track,
  ComparisonResult,
  VariableKey
} from '../types/contracts';

const API_BASE = '/api';

export class ApiClient {
  static async getHealth() {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) throw new Error(`Health check failed (${res.status})`);
    return res.json();
  }

  static async getDatasets(): Promise<Dataset[]> {
    const res = await fetch(`${API_BASE}/datasets`);
    if (!res.ok) throw new Error(`Failed to load datasets (${res.status})`);
    const json = await res.json();
    return json.data;
  }

  static async getVariables(): Promise<VariableMetadata[]> {
    const res = await fetch(`${API_BASE}/variables`);
    if (!res.ok) throw new Error(`Failed to load variables (${res.status})`);
    const json = await res.json();
    return json.data;
  }

  static async getDepths(): Promise<DepthLevel[]> {
    const res = await fetch(`${API_BASE}/depths`);
    if (!res.ok) throw new Error(`Failed to load depths (${res.status})`);
    const json = await res.json();
    return json.data;
  }

  static async getTimes(): Promise<TimeStep[]> {
    const res = await fetch(`${API_BASE}/times`);
    if (!res.ok) throw new Error(`Failed to load timesteps (${res.status})`);
    const json = await res.json();
    return json.data;
  }

  static async getSlice(params: {
    variable: VariableKey;
    depthMeters: number;
    timeIso: string;
    datasetId?: string;
  }): Promise<ScientificSlice> {
    const query = new URLSearchParams({
      variable: params.variable,
      depth: String(params.depthMeters),
      time: params.timeIso,
      ...(params.datasetId ? { datasetId: params.datasetId } : {})
    });
    const res = await fetch(`${API_BASE}/slice?${query.toString()}`);
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Unknown slice fetch error' }));
      throw new Error(err.error || `Failed to load slice (${res.status})`);
    }
    const json = await res.json();
    return json.data;
  }

  static async getObservations(): Promise<Observation[]> {
    const res = await fetch(`${API_BASE}/observations`);
    if (!res.ok) throw new Error(`Failed to load observations (${res.status})`);
    const json = await res.json();
    return json.data;
  }

  static async getProfile(id: string): Promise<Profile> {
    const res = await fetch(`${API_BASE}/profiles/${encodeURIComponent(id)}`);
    if (!res.ok) throw new Error(`Failed to load profile for ${id} (${res.status})`);
    const json = await res.json();
    return json.data;
  }

  static async getTrack(id: string): Promise<Track> {
    const res = await fetch(`${API_BASE}/tracks/${encodeURIComponent(id)}`);
    if (!res.ok) throw new Error(`Failed to load track for ${id} (${res.status})`);
    const json = await res.json();
    return json.data;
  }

  static async getComparison(params: {
    profileId: string;
    variable?: VariableKey;
    datasetId?: string;
  }): Promise<ComparisonResult> {
    const query = new URLSearchParams({
      profileId: params.profileId,
      ...(params.variable ? { variable: params.variable } : {}),
      ...(params.datasetId ? { datasetId: params.datasetId } : {})
    });
    const res = await fetch(`${API_BASE}/comparison?${query.toString()}`);
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Failed to compute comparison' }));
      throw new Error(err.error || `Failed comparison query (${res.status})`);
    }
    const json = await res.json();
    return json.data;
  }

  static async getMetadata(): Promise<Record<string, unknown>> {
    const res = await fetch(`${API_BASE}/metadata`);
    if (!res.ok) throw new Error(`Failed to load metadata (${res.status})`);
    const json = await res.json();
    return json.data;
  }
}
