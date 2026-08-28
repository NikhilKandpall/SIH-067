# OceanXplorer — 3D Engine & Rendering Pipeline

## 1. Overview

The 3D visualization subsystem (`frontend/src/ocean3d/OceanViewerEngine.ts`) is powered by **Three.js** (WebGL 2.0). It renders the spherical globe, 4D scalar slice textures, velocity particle streamlines, in-situ platform markers, and seafloor topography meshes with high visual fidelity and 60 FPS performance.

---

## 2. Rendering Layers

```text
3D Ocean Scene (Three.js)
├── 1. Celestial / Starfield Background
├── 2. Base Earth Sphere (Radius R = 100 units)
│   ├── Continents & Coastline Landmask Mesh
│   └── Bathymetric Topography Displacement (Carlsberg Ridge, Sunda Trench)
├── 3. Dynamic Ocean Surface Scalar Field Mesh
│   ├── Custom Data Texture Shader (GPU-interpolated Colormap)
│   └── Depth-mapped Opacity & Translucency
├── 4. Vector Current Streamlines
│   └── GPU Points / LineSegments with velocity-proportional advection
├── 5. In-Situ Argo Observing Assets
│   ├── 3D Billboard Pins & Status Rings
│   └── 30-Day Historical Drift Polyline Trajectories
├── 6. Territorial Maritime Boundaries
│   └── Indian EEZ & High Seas Boundary Lines
└── 7. Scientific Lighting & Underwater Fog
    └── Depth-dependent light attenuation (Photocline simulation)
```

---

## 3. Coordinate Transformation: Geographic to 3D Cartesian

Geographic coordinates $(\text{lat}, \text{lon})$ are mapped onto a sphere of radius $R$ via standard spherical trigonometry:

$$\phi = \left(90^\circ - \text{lat}\right) \times \frac{\pi}{180^\circ}$$
$$\theta = \left(\text{lon} + 180^\circ\right) \times \frac{\pi}{180^\circ}$$
$$x = -R \sin(\phi) \cos(\theta)$$
$$y = R \cos(\phi)$$
$$z = R \sin(\phi) \sin(\theta)$$

For planar or localized transect modes, Cartesian projection is used with depth exaggeration factor $E_z = 2.5\times$ to render subtle bathymetric relief visible to human observers.

---

## 4. Colormaps & Shader Architecture

The engine implements GLSL colormap lookup tables directly on the GPU for instant switching without re-uploading raster geometries:
- **Thermal / Turbo**: Sea Surface Temperature ($^\circ\text{C}$)
- **Haline / Viridis**: Practical Salinity ($\text{PSU}$)
- **Algae / Chlorophyll**: Chlorophyll-a ($\text{mg/m}^3$)
- **Balance / Spectral**: Sea Surface Height Anomaly ($\text{m}$)

---

## 5. Performance Optimizations & 2D Fallback

1. **Geometry Reuse**: Plane and spherical geometries are pre-allocated and updated via `Float32Array` buffer attributes rather than being re-created on each frame.
2. **Context Loss & Error Isolation**: `ViewportErrorBoundary` catches WebGL context loss and presents a clean switch to `Map2DFallback.tsx` (HTML5 2D Canvas).
3. **Chunk Splitting**: Three.js core is split into a separate bundle chunk (`three.js`, ~120 KB gzip) ensuring fast initial page load times.
