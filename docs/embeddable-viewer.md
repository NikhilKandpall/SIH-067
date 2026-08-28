# OceanViewer Component — Embeddable API Reference

The `OceanViewer` is a standalone, decoupled React component that wraps the high-performance Three.js `OceanViewerEngine` for 3D/4D oceanographic data visualization.

---

## 1. Quick Start

### Basic Standalone Embedding (with Auto-Fetch)

```tsx
import React from 'react';
import { OceanViewer } from './ocean3d/OceanViewer';

export const MyMarineApp = () => {
  return (
    <div style={{ width: '100vw', height: '600px', position: 'relative' }}>
      <OceanViewer
        dataset="incois-demo-hindcast-01"
        variable="temperature"
        depth={0}
        time="2026-08-20T00:00:00Z"
        showCurrents={true}
        showArgo={true}
        showBathymetry={true}
        autoFetch={true}
        onSelectFloat={(floatId) => console.log('Selected float:', floatId)}
        onProbeCoordinate={(lat, lon) => console.log('Probed:', lat, lon)}
      />
    </div>
  );
};
```

---

## 2. Component Props Interface

```typescript
export interface OceanViewerProps {
  /** Dataset identifier (e.g. 'incois-demo-hindcast-01') */
  dataset?: string;
  /** Active scientific variable ('temperature' | 'salinity' | 'current_u' | 'current_v' | 'chlorophyll' | 'oxygen') */
  variable?: VariableKey;
  /** Active depth level in meters (0 to 2000) */
  depth?: number;
  /** ISO-8601 timestamp string */
  time?: string;
  /** Toggle ocean current velocity particle animation */
  showCurrents?: boolean;
  /** Toggle in-situ Argo profiling float markers */
  showArgo?: boolean;
  /** Toggle 3D seabed bathymetric floor relief */
  showBathymetry?: boolean;
  /** Granular layer visibility & opacity state */
  layers?: Record<string, LayerConfig>;
  /** Direct 2D field slice (for externally-managed state) */
  slice?: ScientificSlice | null;
  /** Eastward velocity slice (u-component) */
  velocityU?: ScientificSlice | null;
  /** Northward velocity slice (v-component) */
  velocityV?: ScientificSlice | null;
  /** Particle speed multiplier (default: 1.0) */
  particleSpeed?: number;
  /** Array of float observations */
  observations?: Observation[];
  /** Identifier of currently selected float */
  selectedFloatId?: string | null;
  /** Active float trajectory track */
  track?: Track | null;
  /** Active colormap palette ('Thermal' | 'Viridis' | 'Coolwarm' | 'Spectral') */
  colormap?: string;
  /** Reverse colormap progression */
  reverseColor?: boolean;
  /** Automatically fetch scientific slices if not passed via props */
  autoFetch?: boolean;
  /** Hide built-in HUD overlays for minimal/custom host UI */
  hideHUD?: boolean;
  /** Custom container styling */
  style?: React.CSSProperties;
  /** Custom container CSS class */
  className?: string;

  // Callbacks
  /** Triggered when user clicks an in-situ float pin */
  onSelectFloat?: (floatId: string) => void;
  /** Triggered when user clicks anywhere on the ocean surface */
  onProbeCoordinate?: (lat: number, lon: number) => void;
  /** Triggered on internal viewport state changes */
  onStateChange?: (state: { variable: VariableKey; depth: number; time: string }) => void;
  /** Triggered if a WebGL context or data fetch error occurs */
  onError?: (error: Error) => void;
}
```

---

## 3. Imperative Ref Handle (`OceanViewerHandle`)

```typescript
export interface OceanViewerHandle {
  setVariable: (variable: VariableKey) => void;
  setDepth: (depthMeters: number) => void;
  setTime: (timeIso: string) => void;
  showLayer: (layerId: string, visible: boolean) => void;
  setLayerOpacity: (layerId: string, opacity: number) => void;
  flyTo: (preset: 'ARABIAN_SEA' | 'BAY_OF_BENGAL' | 'EQUATORIAL_PROFILE' | 'BATHYMETRY_PERSPECTIVE') => void;
  setColorScale: (palette: string, reverse: boolean) => void;
  resetCamera: () => void;
  setGridVisible: (visible: boolean) => void;
  setParticlesVisible: (visible: boolean) => void;
  getEngine: () => OceanViewerEngine | null;
}
```

### Example: Programmatic Control

```tsx
const viewerRef = useRef<OceanViewerHandle>(null);

// Fly camera to Arabian Sea
viewerRef.current?.flyTo('ARABIAN_SEA');

// Set colormap to Viridis (colorblind safe)
viewerRef.current?.setColorScale('Viridis', false);

// Change layer opacity
viewerRef.current?.setLayerOpacity('currents', 0.8);
```

---

## 4. Container Sizing & WebGL Lifecycle Rules

1. **Relative/Absolute Container**: The parent element enclosing `<OceanViewer />` MUST have an explicit `width` and `height` (e.g. `width: '100%'`, `height: '500px'`) and `position: 'relative'`.
2. **Lifecycle Isolation**: The Three.js engine and WebGL canvas lifecycle are completely isolated from React re-renders. Property updates translate into imperative Three.js scene mutations rather than canvas re-mounting.
3. **Disposal**: When unmounted, `OceanViewer` automatically disposes geometry buffers, shaders, particle systems, and event listeners, preventing WebGL context memory leaks.
