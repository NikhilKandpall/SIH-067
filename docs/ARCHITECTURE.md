# OceanXplorer Architecture & Developer Guide

## 1. Overview
OceanXplorer is a browser-based 3D ocean visualization and digital twin platform modeled for the Indian National Centre for Ocean Information Services (INCOIS).

The system models the Indian Ocean basin (Arabian Sea, Bay of Bengal, and Equatorial Indian Ocean) across multiple vertical depth strata and temporal dimensions.

---

## 2. Core Architectural Principles

### A. Separation of 3D Engine & Business Logic
- **Presentation / Shell**: React components (`frontend/src/components`) manage user input, HUD panels, coordinate readouts, and state dispatch.
- **3D Graphics Engine**: Pure WebGL / Three.js modules (`frontend/src/ocean3d`) render the scene, manage vertex/fragment shaders, bathymetric elevations, and particle advection without React lifecycle overhead.
- **Scientific Interpolation & Colormaps**: Independent numerical functions map discrete simulation arrays into continuous visual shaders with strict physical bounds.

### B. Scientific Data Provenance & Trust
- All data ingested and rendered is tagged with an explicit provenance level:
  - `REAL_DATA`: Authenticated telemetry from in-situ platforms (Argo, moored buoys, RAMA array) or INCOIS numerical hindcasts.
  - `DEMONSTRATION_DATA`: Deterministic offline simulation datasets with physically consistent ranges.
  - `EDUCATIONAL_SIMULATION`: Simplified synthetic models for learning (e.g. pycnocline/thermocline profiles).
  - `VISUAL_EFFECT`: Non-measured aesthetic enhancements (e.g., surface sun glint, caustic animation).
- **Rule**: Never fabricate readings or imply synthetic data originates from live INCOIS feeds.

---

## 3. Directory Layout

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

## 4. Central Variable Registry

| Variable Key | Standard Name | Units | Range | Status | Provenance |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `temperature` | `sea_water_temperature` | °C | 4.0 – 32.0 | Available | `DEMONSTRATION_DATA` |
| `salinity` | `sea_water_practical_salinity` | PSU | 32.0 – 37.0 | Available | `DEMONSTRATION_DATA` |
| `current_u` | `eastward_sea_water_velocity` | m/s | -1.5 – 1.5 | Available | `DEMONSTRATION_DATA` |
| `current_v` | `northward_sea_water_velocity` | m/s | -1.5 – 1.5 | Available | `DEMONSTRATION_DATA` |
| `chlorophyll` | `mass_concentration_of_chlorophyll_a_in_sea_water` | mg/m³ | 0.01 – 10.0 | Planned | `DEMONSTRATION_DATA` |
| `oxygen` | `volume_fraction_of_oxygen_in_sea_water` | μmol/kg | 10.0 – 260.0 | Planned | `DEMONSTRATION_DATA` |

---

## 5. Development & Build Commands

- **Install dependencies**:
  ```bash
  npm install
  ```
- **Typecheck frontend and backend**:
  ```bash
  npm run typecheck
  ```
- **Run Backend**:
  ```bash
  npm run dev:backend
  ```
- **Run Frontend**:
  ```bash
  npm run dev:frontend
  ```
- **Build Frontend & Backend**:
  ```bash
  npm run build:backend
  npm run build:frontend
  ```
