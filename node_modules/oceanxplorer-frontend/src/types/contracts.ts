/**
 * OceanXplorer / INCOIS Digital Twin — Core Scientific Contracts & Schemas
 */

export type ProvenanceType = 
  | 'REAL_DATA'
  | 'DEMONSTRATION_DATA'
  | 'EDUCATIONAL_SIMULATION'
  | 'VISUAL_EFFECT';

export type VariableKey = 
  | 'temperature' 
  | 'salinity' 
  | 'current_u' 
  | 'current_v' 
  | 'chlorophyll' 
  | 'oxygen';

export interface SpatialBounds {
  minLat: number;
  maxLat: number;
  minLon: number;
  maxLon: number;
}

export interface GridResolution {
  latStep: number;
  lonStep: number;
  rows: number;
  cols: number;
}

export interface VariableMetadata {
  id: VariableKey;
  name: string;
  standardName: string;
  units: string;
  minVal: number;
  maxVal: number;
  colorPalette: string;
  description: string;
  isAvailable: boolean;
  provenance: ProvenanceType;
}

export interface DepthLevel {
  id: string;
  depthMeters: number;
  label: string;
  zone: 'EPIPELAGIC' | 'MESOPELAGIC' | 'BATHYPELAGIC' | 'ABYSSOPELAGIC';
}

export interface TimeStep {
  isoString: string;
  epochMs: number;
  label: string;
}

export interface Dataset {
  id: string;
  title: string;
  description: string;
  source: string;
  provenance: ProvenanceType;
  spatialBounds: SpatialBounds;
  depths: DepthLevel[];
  timeSteps: TimeStep[];
  availableVariables: VariableKey[];
  isDemo: boolean;
}

export interface ScientificDataPoint {
  lat: number;
  lon: number;
  depth: number;
  value: number | null; // null for missing/land
  variable: VariableKey;
  units: string;
  qualityFlag: 'GOOD' | 'QUESTIONABLE' | 'MISSING' | 'LAND';
}

export interface ScientificSlice {
  datasetId: string;
  variable: VariableKey;
  depthMeters: number;
  timeIso: string;
  provenance: ProvenanceType;
  bounds: SpatialBounds;
  resolution: GridResolution;
  values: (number | null)[][]; // 2D grid: [lat_idx][lon_idx]
  minObserved: number;
  maxObserved: number;
}

export interface Observation {
  id: string;
  platform: 'ARGO_FLOAT' | 'MOORED_BUOY' | 'RESEARCH_VESSEL' | 'SATELLITE_PASS';
  platformId: string;
  lat: number;
  lon: number;
  depthMeters: number;
  timestamp: string;
  provenance: ProvenanceType;
  measurements: Partial<Record<VariableKey, number>>;
}

export interface ProfileLevel {
  depthMeters: number;
  temperature?: number;
  salinity?: number;
  oxygen?: number;
  chlorophyll?: number;
  density?: number;
}

export interface Profile {
  id: string;
  platformId: string;
  lat: number;
  lon: number;
  timestamp: string;
  provenance: ProvenanceType;
  levels: ProfileLevel[];
}

export interface TrackPoint {
  lat: number;
  lon: number;
  depthMeters: number;
  timestamp: string;
}

export interface Track {
  id: string;
  platformId: string;
  label: string;
  provenance: ProvenanceType;
  points: TrackPoint[];
}

export interface LayerConfig {
  id: string;
  label: string;
  visible: boolean;
  opacity: number;
  type: 'HEATMAP' | 'VECTOR_FLOW' | 'BATHYMETRY' | 'ARGO_PINS' | 'ISOSURFACE' | 'VESSEL_TRACK' | 'COASTLINE' | 'BOUNDARY';
  variableKey?: VariableKey;
  units?: string;
  provenance?: ProvenanceType;
  legendPalette?: string;
}

export interface CameraState {
  position: [number, number, number];
  target: [number, number, number];
  zoom: number;
  preset: 'INDIAN_OCEAN_OVERVIEW' | 'ARABIAN_SEA' | 'BAY_OF_BENGAL' | 'EQUATORIAL_PROFILE' | 'UNDERWATER_EXPLORE';
}

export interface VisualizationState {
  selectedDatasetId: string;
  selectedVariable: VariableKey;
  selectedDepthIndex: number;
  selectedTimeIndex: number;
  selectedLocation: { lat: number; lon: number; depth: number } | null;
  camera: CameraState;
  layers: Record<string, LayerConfig>;
  isPlayingTime: boolean;
  playbackSpeed: number;
}

export interface ComparisonLevel {
  depthMeters: number;
  modelValue: number | null;
  observationValue: number | null;
  difference: number | null;
}

export interface ComparisonStatistics {
  pairedCount: number;
  bias: number | null;
  rmse: number | null;
  mae: number | null;
}

export interface ComparisonResult {
  profileId: string;
  platformId: string;
  datasetId: string;
  variable: VariableKey;
  lat: number;
  lon: number;
  timestamp: string;
  provenance: {
    model: string;
    observation: string;
  };
  levels: ComparisonLevel[];
  statistics: ComparisonStatistics;
}
