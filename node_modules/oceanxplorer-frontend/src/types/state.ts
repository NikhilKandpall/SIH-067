import { LayerConfig, VariableKey, CameraState } from './contracts';

export interface AppState {
  // Active Data Selection
  selectedDatasetId: string;
  selectedVariable: VariableKey;
  selectedDepthIndex: number;
  selectedTimeIndex: number;

  // Spatial & Point Probing State
  probedLocation: {
    lat: number;
    lon: number;
    depthMeters: number;
    value: number | null;
    variable: VariableKey;
    units: string;
    timestamp: string;
    quality: 'GOOD' | 'LAND' | 'MISSING';
  } | null;

  // Active Observation / Argo Profile Selection
  selectedObservationId: string | null;
  selectedProfileId: string | null;

  // 3D Viewport & Camera
  camera: CameraState;

  // Visual Layers
  layers: {
    temperature: LayerConfig;
    currents: LayerConfig;
    salinity: LayerConfig;
    chlorophyll: LayerConfig;
    argoFloats: LayerConfig;
    bathymetryMesh: LayerConfig;
    coastline: LayerConfig;
    eezBoundary: LayerConfig;
  };

  // Time & Animation Control
  isPlayingTime: boolean;
  playbackFps: number;

  // UI State
  activePanel: 'CONTROLS' | 'CHARTS' | 'COMPARISON' | 'EDUCATION' | 'SETTINGS';
  isInspectMode: boolean;
  isProvenanceOpen: boolean;
  provenanceLayerId: string | null;
}

export const INITIAL_CAMERA_STATE: CameraState = {
  position: [0, 45, 60],
  target: [0, 0, 0],
  zoom: 1.0,
  preset: 'INDIAN_OCEAN_OVERVIEW',
};

export const INITIAL_APP_STATE: AppState = {
  selectedDatasetId: 'incois-demo-hindcast-01',
  selectedVariable: 'temperature',
  selectedDepthIndex: 0, // 0m surface
  selectedTimeIndex: 0,
  probedLocation: null,
  selectedObservationId: null,
  selectedProfileId: null,
  camera: INITIAL_CAMERA_STATE,
  layers: {
    temperature: { id: 'temperature', label: 'Sea Temperature Field', visible: true, opacity: 0.95, type: 'HEATMAP', variableKey: 'temperature', units: '°C', provenance: 'DEMONSTRATION_DATA', legendPalette: 'Thermal' },
    currents: { id: 'currents', label: 'Ocean Current Vectors', visible: true, opacity: 0.85, type: 'VECTOR_FLOW', variableKey: 'current_u', units: 'm/s', provenance: 'DEMONSTRATION_DATA', legendPalette: 'Viridis' },
    salinity: { id: 'salinity', label: 'Practical Salinity Field', visible: false, opacity: 0.85, type: 'HEATMAP', variableKey: 'salinity', units: 'PSU', provenance: 'DEMONSTRATION_DATA', legendPalette: 'Coolwarm' },
    chlorophyll: { id: 'chlorophyll', label: 'Chlorophyll-a (Ocean Color)', visible: false, opacity: 0.80, type: 'HEATMAP', variableKey: 'chlorophyll', units: 'mg/m³', provenance: 'DEMONSTRATION_DATA', legendPalette: 'Spectral' },
    argoFloats: { id: 'argoFloats', label: 'Argo In-Situ Floats & Tracks', visible: true, opacity: 1.0, type: 'ARGO_PINS', provenance: 'DEMONSTRATION_DATA' },
    bathymetryMesh: { id: 'bathymetryMesh', label: '3D Bathymetry Floor Relief', visible: true, opacity: 0.90, type: 'BATHYMETRY', units: 'meters', provenance: 'DEMONSTRATION_DATA' },
    coastline: { id: 'coastline', label: 'Coastline & Shorelines', visible: true, opacity: 1.0, type: 'COASTLINE', provenance: 'DEMONSTRATION_DATA' },
    eezBoundary: { id: 'eezBoundary', label: 'Indian Ocean EEZ Context', visible: true, opacity: 0.60, type: 'BOUNDARY', provenance: 'DEMONSTRATION_DATA' },
  },
  isPlayingTime: false,
  playbackFps: 1.0,
  activePanel: 'CONTROLS',
  isInspectMode: true,
  isProvenanceOpen: false,
  provenanceLayerId: null,
};
