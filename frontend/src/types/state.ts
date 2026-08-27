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
    surfaceRaster: LayerConfig;
    subsurfaceSlice: LayerConfig;
    velocityVectors: LayerConfig;
    bathymetryMesh: LayerConfig;
    argoFloats: LayerConfig;
    vesselTracks: LayerConfig;
  };

  // Time & Animation Control
  isPlayingTime: boolean;
  playbackFps: number;

  // UI State
  activePanel: 'CONTROLS' | 'CHARTS' | 'COMPARISON' | 'EDUCATION' | 'SETTINGS';
  isInspectMode: boolean;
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
    surfaceRaster: { id: 'surfaceRaster', label: 'Sea Surface Grid', visible: true, opacity: 0.95, type: 'HEATMAP' },
    subsurfaceSlice: { id: 'subsurfaceSlice', label: 'Depth Slice', visible: true, opacity: 0.85, type: 'HEATMAP' },
    velocityVectors: { id: 'velocityVectors', label: 'Current Flow Vectors', visible: true, opacity: 0.75, type: 'VECTOR_FLOW' },
    bathymetryMesh: { id: 'bathymetryMesh', label: '3D Bathymetry Floor', visible: true, opacity: 0.9, type: 'BATHYMETRY' },
    argoFloats: { id: 'argoFloats', label: 'Argo Floats & Buoys', visible: true, opacity: 1.0, type: 'ARGO_PINS' },
    vesselTracks: { id: 'vesselTracks', label: 'Research Tracks', visible: false, opacity: 0.8, type: 'VESSEL_TRACK' },
  },
  isPlayingTime: false,
  playbackFps: 1.0,
  activePanel: 'CONTROLS',
  isInspectMode: true,
};
