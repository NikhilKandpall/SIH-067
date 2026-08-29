# OceanXplorer — INCOIS Ocean Digital Twin

> **Browser-Based 3D Oceanographic Scientific Visualization & Telemetry Workstation**  
> Focused on the **Indian Ocean, Arabian Sea, and Bay of Bengal**.

---

## 🌊 Overview

**OceanXplorer** is a scientific-grade, browser-native 3D ocean digital twin built for oceanographers, researchers, maritime operators, and educators. It renders 4D oceanographic fields (spatial 3D + temporal depth slicing), in-situ observing assets (Argo floats, drift trajectories), bathymetric seafloor morphology, and model-vs-observation comparative analytics with zero plugins or desktop installation required.

---

## 🔬 Core Capabilities

- **3D Interactive Ocean Globe**: Real-time rendering with WebGL / Three.js, geographic coordinate projection, and underwater immersion mode.
- **Stratified Depth Navigation**: 7 discrete hydrographic depth strata (0m, 50m, 100m, 200m, 500m, 1000m, 2000m) with automatic thermocline detection.
- **Temporal 4D Evolution**: Interactive playback and timeline scrubbing across 8 daily hindcast timesteps.
- **Animated Ocean Currents**: GPU-accelerated particle streamlines driven by vector field components ($u, v$).
- **In-Situ Argo Float Telemetry**: 22 simulated Argo observing platforms with vertical temperature/salinity profiles and drift tracks.
- **Scientific Model vs Observation Comparison**: Direct point-to-point comparison with statistical validation metrics ($\text{Bias}, \text{RMSE}, \text{MAE}$).
- **Bathymetry & Seafloor Topography**: Indian Ocean basin relief including Carlsberg Ridge, Ninety East Ridge, and Sunda Trench.
- **Embeddable Component API**: Reusable `<OceanViewer />` component for seamless integration into third-party host applications.
- **Deterministic Offline Data Engine**: Self-contained simulation engine enabling 100% functionality without external INCOIS dependencies.
- **Zero Silent Interpolation**: Strict scientific trust policies with unambiguous demonstration data provenance labeling.

---

## 🏛️ System Architecture

```text
┌────────────────────────────────────────────────────────────────────────┐
│                          HOST / WEB BROWSER                            │
│                                                                        │
│   ┌────────────────────────────────────────────────────────────────┐   │
│   │                      React UI Workstation                      │   │
│   │  VariableSelector │ DepthControl │ TimeControl │ LayerManager  │   │
│   │  TelemetryInspector │ ComparisonPanel │ ProvenanceDrawer       │   │
│   └───────────────────────────────┬────────────────────────────────┘   │
│                                   │                                    │
│   ┌───────────────────────────────▼────────────────────────────────┐   │
│   │                     3D Engine Controller                       │   │
│   │   OceanViewerEngine (Three.js / WebGL)                         │   │
│   │   ├── Surface Mesh & Custom Color Shader (Thermal/Viridis/...) │   │
│   │   ├── Velocity Particle Streamlines (GPU Points)               │   │
│   │   ├── In-Situ Argo Float Billboards & Drift Trajectory Lines   │   │
│   │   └── ETOPO1 Bathymetric Topography Grid                       │   │
│   │   (Graceful 2D Cartesian Canvas Fallback on low-power devices) │   │
│   └───────────────────────────────┬────────────────────────────────┘   │
│                                   │                                    │
│   ┌───────────────────────────────▼────────────────────────────────┐   │
│   │             ApiClient & In-Memory LRU Cache                    │   │
│   └───────────────────────────────┬────────────────────────────────┘   │
└───────────────────────────────────┼────────────────────────────────────┘
                                    │ HTTP REST / JSON
┌───────────────────────────────────▼────────────────────────────────────┐
│                    NODE.JS / EXPRESS BACKEND                           │
│                                                                        │
│   ┌───────────────────────┐    ┌───────────────────────────────────┐   │
│   │   REST API Routes     │    │       Dataset Plugin Layer        │   │
│   │   /api/health         │───►│   IDatasetAdapter Interface       │   │
│   │   /api/datasets       │    │   ├── IncoisDemoAdapter           │   │
│   │   /api/slice          │    │   └── (Future Live INCOIS Plugin) │   │
│   │   /api/observations   │    └─────────────────┬─────────────────┘   │
│   │   /api/profiles/:id   │                      │                     │
│   │   /api/tracks/:id     │    ┌─────────────────▼─────────────────┐   │
│   │   /api/comparison     │    │   Deterministic Demo Engine       │   │
│   │   /api/metadata       │    │   (41×56 grid · 7 depths · 8 days)│   │
│   └───────────────────────┘    └───────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start (Local Setup)

### Prerequisites
- **Node.js**: `v18.0.0` or higher (`v22.x` recommended)
- **npm**: `v9.x` or higher

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/Prayas536/sih-ocean.git
cd sih-ocean

# Install root, frontend, and backend packages
npm install
npm run install:all
```

### 2. Run in Development Mode
To start both the Express backend API (`:3001`) and Vite frontend dev server (`:5173`) concurrently:
```bash
npm run dev
```
Open your browser at **[http://localhost:5173](http://localhost:5173)**.

### 3. Run Tests & Validation
```bash
# Type check both TypeScript projects
npm run typecheck

# Run backend API & scientific calculation unit tests
npm run test:backend

# Build frontend production distribution
npm run build:frontend
```

---

## 📁 Repository Structure

```text
sih-ocean/
├── frontend/
│   ├── src/
│   │   ├── components/       # 22 React UI panels, modal dialogs, and controls
│   │   │   ├── AccessibilityModal.tsx # High-contrast, A11y, and 2D mode controls
│   │   │   ├── ComparisonPanel.tsx    # Model vs Observation bias charts & metrics
│   │   │   ├── DemoTourOverlay.tsx    # 3-minute guided jury tour sequence
│   │   │   ├── DepthControl.tsx       # 7-level discrete hydrographic depth slider
│   │   │   ├── EmbedExampleHost.tsx   # Sandbox host demo for reusable OceanViewer
│   │   │   ├── ErrorBoundary.tsx      # WebGL & React subtree crash isolation
│   │   │   ├── ExportModal.tsx        # CSV and PNG data export tools
│   │   │   ├── Header.tsx             # Command bar, mission title, and tool buttons
│   │   │   ├── LayerManager.tsx       # Independent layer toggles & opacity sliders
│   │   │   ├── LoadingOverlay.tsx     # Context-aware progressive skeleton loader
│   │   │   ├── Map2DFallback.tsx      # Canvas 2D fallback for low-power devices
│   │   │   ├── ProfileChart.tsx       # Stratified depth vs temperature/salinity chart
│   │   │   ├── ProvenanceDrawer.tsx   # Auditable data lineage & scientific metadata
│   │   │   ├── ScientificColorbar.tsx # Variable-calibrated colormaps with probe readout
│   │   │   ├── SearchModal.tsx        # Deterministic spatial, entity, and float search
│   │   │   ├── ShareModal.tsx         # URL state serialization & clipboard sharing
│   │   │   ├── TelemetryInspector.tsx # In-situ float metadata & coordinate probe
│   │   │   ├── TimeControl.tsx        # 8-step temporal animation player
│   │   │   └── VariableSelector.tsx   # Temperature, Salinity, Currents, Chl-a, SSH
│   │   ├── ocean3d/
│   │   │   ├── OceanViewer.tsx        # Embeddable React component wrapper & Ref API
│   │   │   └── OceanViewerEngine.ts   # Lifecycle-isolated Three.js 3D render engine
│   │   ├── services/
│   │   │   ├── apiClient.ts           # REST client with LRU caching
│   │   │   └── urlState.ts            # State encoding and decoding into URL query parameters
│   │   └── types/                     # Shared TypeScript schemas, variables, and state
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── backend/
│   ├── src/
│   │   ├── api/              # Express route handlers
│   │   ├── datasets/         # Deterministic data simulation engine
│   │   ├── models/           # Domain data models & query schemas
│   │   ├── plugins/          # Dataset adapter interfaces & implementations
│   │   └── services/         # Slicing, sub-setting, and comparison services
│   ├── tests/                # Automated Node.js native test suite (17 tests)
│   ├── package.json
│   └── tsconfig.json
│
├── docs/                     # Technical documentation & API references
│   ├── architecture.md       # Full architectural specification
│   ├── data-model.md         # Grid schemas, coordinate systems, and data types
│   ├── api.md                # REST API endpoint reference
│   ├── dataset-adapters.md   # Adapter architecture for external live data
│   ├── 3d-engine.md          # Three.js rendering pipeline, shaders & WebGL
│   ├── scientific-integrity.md # Provenance, QC flags, and trust policies
│   ├── embeddable-viewer.md  # Public <OceanViewer /> integration guide
│   ├── development.md        # Contributor guide and testing workflow
│   ├── deployment.md         # Production deployment & containerization
│   └── demo.md               # 3-minute jury demo walkthrough script
│
├── BASELINE.md               # Initial baseline assessment & requirements
├── OceanXplorer_Antigravity_Build_Protocol.md # Complete build protocol specification
└── package.json              # Monorepo workspace configuration
```

---

## 🎯 3-Minute Jury Demo

Click the **"Jury Demo (3-min)"** button in the header toolbar to launch the automated guided walkthrough.

The tour steps through:
1. **Indian Ocean Overview**: Geographic orientation over the Arabian Sea & Bay of Bengal.
2. **Sea Surface Temperature (SST)**: Calibrated scientific colormap mapping.
3. **Demo Data Provenance**: Explicit trust policies and simulated data labeling.
4. **Depth Transect (100m)**: Subsurface thermocline stratification.
5. **Timeline Animation**: Temporal evolution across 8 hindcast snapshots.
6. **Current Vector Streamlines**: GPU particle animation driven by $u, v$ velocity fields.
7. **Argo Observing Network**: 22 simulated profiling floats.
8. **Vertical Profile Inspection**: Float selection and $0–2000\text{m}$ hydrographic charts.
9. **Model vs Observation Comparison**: Bias, RMSE, and MAE statistical analysis.
10. **Underwater Immersion Mode**: Subsurface camera flight below the thermocline.
11. **Bathymetry Topography**: Seafloor relief of Indian Ocean ridges and trenches.
12. **Point Coordinate Probing**: Interactive lat/lon grid sampling.
13. **Data Export**: CSV data table and visualization image generation.
14. **State URL Sharing**: 1-click state persistence and restoration.
15. **Integration Readiness**: Extensible plugin layer ready for operational INCOIS services.

---

## 🔒 Scientific Trust & Integrity Statement

1. **Demonstration Data**: All values in demo mode are deterministically computed via physics-informed mathematical models of the Indian Ocean basin.
2. **No Invented Endpoints**: The application never fabricates connection to external INCOIS servers that do not exist in the codebase.
3. **Explicit Provenance**: Every layer carries one of four auditable lineage badges: `REAL_DATA`, `DEMONSTRATION_DATA`, `EDUCATIONAL_SIMULATION`, or `VISUAL_EFFECT`.
4. **Zero Silent Interpolation**: Missing data and land intersections are explicitly masked and never cosmetically interpolated.

---

## 📄 License

MIT License. Designed for INCOIS Ocean Digital Twin operations and research.

# How to Run

## Frontend (FE)

Navigate to the frontend directory:

```powershell
cd frontend
```

If dependencies need to be reinstalled, remove the existing `node_modules` and lock file:

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
```

Install dependencies:

```powershell
npm install
```

Start the frontend development server:

```powershell
npm run dev --workspace=oceanxplorer-frontend
```

## Backend (BE)

Navigate to the backend directory:

```powershell
cd backend
```

Install dependencies:

```bash
npm install
```

Start the backend development server:

```bash
npm run dev
```
