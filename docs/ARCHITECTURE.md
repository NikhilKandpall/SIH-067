# OceanXplorer — Architecture Specification

## 1. Architectural Philosophy

OceanXplorer is engineered around three non-negotiable architectural principles:
1. **Strict Engine/UI Decoupling**: The 3D WebGL rendering engine (`OceanViewerEngine.ts`) is completely isolated from React lifecycle re-renders. React acts strictly as an imperative controller via a clean Handle API (`OceanViewerHandle`).
2. **Deterministic Data Independence**: The platform runs 100% offline using a mathematical simulation engine modeling the Indian Ocean basin ($15^\circ\text{S}–25^\circ\text{N}, 45^\circ\text{E}–100^\circ\text{E}$) with zero external infrastructure dependencies.
3. **Uncompromising Scientific Provenance**: Every visualization pixel and numerical value is traceable to an explicit source classification (`REAL_DATA`, `DEMONSTRATION_DATA`, `EDUCATIONAL_SIMULATION`, `VISUAL_EFFECT`).

---

## 2. Layered Architecture Diagram

```text
┌────────────────────────────────────────────────────────────────────────┐
│                          PRESENTATION LAYER                            │
│                                                                        │
│   React UI Workstation Shell (App.tsx)                                 │
│   ├── Navigation & Telemetry: Header.tsx, ScientificColorbar.tsx       │
│   ├── Control Overlays: DepthControl.tsx, TimeControl.tsx, Timeline    │
│   ├── Data Inspection: TelemetryInspector.tsx, ComparisonPanel.tsx     │
│   ├── Modals: SearchModal, ShareModal, ExportModal, AccessibilityModal │
│   └── Trust & Lineage: ProvenanceDrawer.tsx, DemoTourOverlay.tsx       │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    │ Props & Imperative OceanViewerHandle
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                        3D VISUALIZATION ENGINE                         │
│                                                                        │
│   OceanViewer.tsx (Embeddable Component Wrapper)                       │
│   └── OceanViewerEngine.ts (Three.js WebGL Controller)                 │
│       ├── Camera Controller (Orbit, Pan, Smooth Slerp FlyTo)           │
│       ├── Geographic Projector (Lat/Lon -> Spherical/Cartesian 3D)     │
│       ├── Dynamic Surface Mesh & Custom Color Shader                   │
│       ├── Velocity Particle Streamlines (GPU Points)                   │
│       ├── In-Situ Float Billboards & Drift Lines                       │
│       └── ETOPO1 Topography Mesh & Bathymetric Relief                  │
│                                                                        │
│   Graceful Fallback: Map2DFallback.tsx (2D HTML5 Canvas)               │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    │ Async API Invocations
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                         CLIENT SERVICE LAYER                           │
│                                                                        │
│   ApiClient (apiClient.ts)                                             │
│   ├── In-Memory LRU Cache (Slice, Profile, Track caches)               │
│   └── Request Cancellation & Debounce Handling                         │
│                                                                        │
│   UrlStateService (urlState.ts)                                        │
│   └── Query String Encoder / Decoder (Deep Linking)                    │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    │ HTTP REST / JSON (:3001)
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                           API & SERVER LAYER                           │
│                                                                        │
│   Express Backend (backend/src/index.ts)                               │
│   ├── Route Handlers: /api/datasets, /api/slice, /api/observations...  │
│   ├── Comparison Service: Model vs Float Collocation & Validation      │
│   ├── Dataset Adapter Plugin Interface (IDatasetAdapter)               │
│   │   └── IncoisDemoAdapter -> Deterministic Demo Engine               │
│   └── In-Memory Synthetic Spatial Grid Generator (41×56, 7 Depths)     │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Component Communication Model

### Imperative 3D Handle
To prevent expensive WebGL scene rebuilds during rapid slider interactions, the React layer communicates with `OceanViewerEngine` via the `OceanViewerHandle` interface:

```typescript
export interface OceanViewerHandle {
  flyTo: (preset: CameraPreset) => void;
  setVariable: (variable: VariableKey) => void;
  setDepth: (depthMeters: number) => void;
  setTime: (timeIso: string) => void;
  setColormap: (colormap: string, reverse?: boolean) => void;
  toggleLayer: (layerId: string, visible: boolean) => void;
  setLayerOpacity: (layerId: string, opacity: number) => void;
  resetCamera: () => void;
  getCanvas: () => HTMLCanvasElement | null;
  takeScreenshot: () => string | null;
}
```

---

## 4. State Management Strategy

1. **Workspace State (`AppState`)**: Centralized in `types/state.ts`. Captures selected dataset, variable, depth index, time index, active layer visibility/opacity, probed coordinate, selected float ID, and active UI panels.
2. **URL Query Serialization**: Two-way synchronization via `UrlStateService`. Every scientific view can be shared via a URL link:
   `http://localhost:5173/?var=temperature&depth=100&time=2026-08-22T00:00:00Z&lat=12.5&lon=66.2&floatId=WMO-6902765`
3. **Caching Layer**: `ApiClient` maintains separate LRU caches for 2D slices (`sliceCache`), vertical profiles (`profileCache`), and drift tracks (`trackCache`), guaranteeing instant navigation when scrubbing between previously loaded timesteps.
