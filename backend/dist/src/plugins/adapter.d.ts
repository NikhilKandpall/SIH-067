/**
 * Dataset Adapter Interface
 * Enables pluggable data sources (Deterministic Demo, NetCDF files, Live INCOIS OGC services)
 */
import { Dataset, VariableMetadata, ScientificSlice, Observation, Profile, Track, SpatialBounds, VariableKey } from '../models/contracts.js';
export interface SliceQueryParams {
    datasetId?: string;
    variable: VariableKey;
    depthMeters: number;
    timeIso: string;
    bounds?: SpatialBounds;
}
export interface IDatasetAdapter {
    id: string;
    name: string;
    isLive: boolean;
    getDatasets(): Promise<Dataset[]>;
    getDatasetById(id: string): Promise<Dataset | null>;
    getVariables(): Promise<VariableMetadata[]>;
    getVariableById(id: VariableKey): Promise<VariableMetadata | null>;
    getSlice(params: SliceQueryParams): Promise<ScientificSlice>;
    getObservations(platform?: string): Promise<Observation[]>;
    getObservationById(id: string): Promise<Observation | null>;
    getProfileById(id: string): Promise<Profile | null>;
    getTrackById(id: string): Promise<Track | null>;
    getBathymetry(bounds?: SpatialBounds): Promise<{
        bounds: SpatialBounds;
        rows: number;
        cols: number;
        elevations: number[][];
    }>;
    getMetadata(): Promise<Record<string, unknown>>;
}
