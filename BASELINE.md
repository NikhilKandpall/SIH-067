# OceanXplorer / INCOIS Ocean Digital Twin — Baseline Assessment

## 1. Current Repository Inspection & State
- **Status**: Newly initialized / empty workspace.
- **Existing Files**:
  - `OceanXplorer_Antigravity_Build_Protocol.md` (Step-by-step phased build specification)
  - `index.txt` (Local reference path)
- **Frontend Framework**: None yet (TypeScript + React / Vite proposed for Phase 1).
- **Backend Framework**: None yet (Node.js/Express or Python/FastAPI; Node/Express TypeScript proposed to keep unified typed contracts across frontend/backend).
- **Package Manager**: `npm` (Node.js `v22.18.0`, npm `10.9.3` available in environment; Python `3.13.11` available).
- **Current Entry Points / Routes / Pages**: None.
- **Current 3D Implementation**: None.
- **Current Data Layer**: None.
- **Current Test Setup**: None.
- **Current Build / Dev Commands**: None configured yet.
- **Current Environment Variables**: None configured.
- **Existing Assets & Dependencies**: None.

---

## 2. Reusable Assets & Identification
- Since this is a greenfield repository, there is no legacy code or technical debt to refactor.
- Strict adherence to the `OceanXplorer_Antigravity_Build_Protocol.md` specification dictates the structure and architectural boundaries.

---

## 3. Architectural Risks & Mitigations
1. **Scientific Data Coupling**: Risk of mixing 3D mesh generation/rendering directly with raw scientific observation and simulation calculations.
   - *Mitigation*: Enforce a strict layered model: `Data Layer (Adapters / Demo Engine)` -> `Typed Shared Contracts` -> `Scientific Processing & Colormap/Grid Interpolators` -> `3D Ocean Engine (Three.js / WebGL / Canvas)` -> `React Scientific UI Shell`.
2. **Missing / Simulated vs. Real Data Provenance**: Risk of presenting mock/demo scientific fields as actual INCOIS oceanographic telemetry.
   - *Mitigation*: Every data point and layer must carry unambiguous provenance tags (`DEMONSTRATION DATA / SIMULATED DATA`). No fake readings presented as real observations.
3. **3D Performance & Memory Leaks**: Continuous rendering of ocean volume slices, particle velocity vectors, and bathymetry grids can choke WebGL context if not properly disposed of.
   - *Mitigation*: Use pure Three.js engines inside encapsulated viewport controllers with explicit geometry/material disposal lifecycles, separated from React re-render cycles.
4. **Offline / Local Runnability**: INCOIS live APIs may not be reachable or exist locally.
   - *Mitigation*: Build a deterministic local demo data engine serving realistic Indian Ocean / Bay of Bengal / Arabian Sea spatial grids (temperature, salinity, currents, Argo floats, bathymetry).

---

## 4. Intended MVP Directory Structure (Phase 1 Target)

```text
ocean/
├── frontend/
│   ├── src/
│   │   ├── components/       # Scientific UI panels, depth/time controls, HUD
│   │   ├── ocean3d/          # 3D viewport, shaders, ocean surface, bathymetry, particles
│   │   ├── charts/           # Vertical profiles, time-series, TS-diagrams
│   │   ├── layers/           # Raster layers, vector fields, float markers
│   │   ├── education/        # Educational storyboards, thermocline explainer
│   │   ├── gamification/     # Research vessel missions, exploration challenges
│   │   ├── services/         # API client, cache layer, data adapters
│   │   └── types/            # Shared TypeScript contracts & schemas
│   ├── public/
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── backend/
│   ├── src/
│   │   ├── api/              # REST routes (/datasets, /slice, /observations, /health)
│   │   ├── datasets/         # In-memory / synthetic Indian Ocean grid generator
│   │   ├── models/           # Typed domain models
│   │   ├── services/         # Slicing, sub-setting, spatial filtering
│   │   ├── processing/       # Scientific transformations & grid interpolation
│   │   └── plugins/          # Extensible data adapters (INCOIS, Argo, NetCDF)
│   ├── tests/
│   ├── package.json
│   └── tsconfig.json
│
├── data/
│   ├── demo/                 # Deterministic mock datasets & Argo float catalogs
│   └── samples/              # Reference bathymetry and colormaps
│
├── docs/                     # Architecture & API documentation
├── scripts/                  # Seed, benchmark, and build verification scripts
├── BASELINE.md
└── OceanXplorer_Antigravity_Build_Protocol.md
```

---

## 5. Decisions Made in Phase 0
- Confirmed greenfield status with Node.js `v22.18.0` and npm `10.9.3`.
- Locked MVP architecture separating presentation, 3D rendering engine, scientific processing, and data sourcing.
- Locked rule: No speculative features or unvetted external dependencies installed in Phase 0.
- Scaffold initialization is reserved for Phase 1.
