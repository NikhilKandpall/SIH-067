# OceanXplorer — Data Model & Schema Reference

## 1. Coordinate Reference System (CRS)

- **Geographic CRS**: `EPSG:4326` (WGS 84 Ellipsoid).
- **Spatial Bounds (Indian Ocean Basin)**:
  - Latitude: $-15.0^\circ\text{S}$ to $+25.0^\circ\text{N}$ (41 rows, $1.0^\circ$ resolution).
  - Longitude: $+45.0^\circ\text{E}$ to $+100.0^\circ\text{E}$ (56 columns, $1.0^\circ$ resolution).
- **Grid Dimensions**: $41 \times 56 = 2,296$ horizontal grid nodes.

---

## 2. Vertical Hydrographic Strata

The vertical domain is discretized into 7 standard oceanographic levels matching international WOCE/Argo standards:

| Depth Level (m) | Hydrographic Zone | Typical Water Mass Characteristics |
|:---|:---|:---|
| **0 m** | Epipelagic (Surface Mixed Layer) | High solar heating, wind-driven mixing |
| **50 m** | Sub-surface / Upper Thermocline | Seasonal pycnocline barrier layer |
| **100 m** | Permanent Thermocline | Steep temperature and density gradient |
| **200 m** | Mesopelagic Upper Boundary | Deep chlorophyll maximum / oxygen minimum zone |
| **500 m** | Central Mesopelagic | Intermediate water masses (Red Sea / Persian Gulf outflow) |
| **1000 m** | Deep Mesopelagic | Antarctic Intermediate Water (AAIW) influence |
| **2000 m** | Bathypelagic | Cold, stable deep ocean abyss |

---

## 3. Variable Registry & Physical Units

| Key | Variable Name | Standard Name (CF-1.8) | Units | Valid Range | Colormap |
|:---|:---|:---|:---|:---|:---|
| `temperature` | Sea Water Potential Temperature | `sea_water_potential_temperature` | $^\circ\text{C}$ | $2.0 – 32.0$ | Thermal / Turbo |
| `salinity` | Sea Water Practical Salinity | `sea_water_practical_salinity` | $\text{PSU}$ | $32.0 – 37.0$ | Haline / Viridis |
| `current_u` | Eastward Sea Water Velocity | `eastward_sea_water_velocity` | $\text{m/s}$ | $-1.5 – +1.5$ | Coolwarm |
| `current_v` | Northward Sea Water Velocity | `northward_sea_water_velocity` | $\text{m/s}$ | $-1.5 – +1.5$ | Coolwarm |
| `chlorophyll` | Chlorophyll-a Concentration | `mass_concentration_of_chlorophyll_a_in_sea_water` | $\text{mg/m}^3$ | $0.01 – 5.0$ | Algae / Chlorophyll |
| `ssh` | Sea Surface Height Anomaly | `sea_surface_height_above_sea_level` | $\text{m}$ | $-0.5 – +0.5$ | Spectral / Balance |

---

## 4. Primary Data Schemas (TypeScript)

### 4.1 Scientific Slice (`ScientificSlice`)
```typescript
export interface ScientificSlice {
  datasetId: string;
  variable: VariableKey;
  depthMeters: number;
  timeIso: string;
  grid: {
    latMin: number;
    latMax: number;
    lonMin: number;
    lonMax: number;
    latResolution: number;
    lonResolution: number;
    rows: number;
    cols: number;
  };
  values: (number | null)[][]; // row-major [latIndex][lonIndex]
  minObserved: number;
  maxObserved: number;
  provenance: ProvenanceType;
}
```

### 4.2 Argo Observing Float (`Observation`)
```typescript
export interface Observation {
  id: string;             // e.g. "WMO-6902765"
  wmoNumber: string;      // e.g. "6902765"
  platformType: 'ARGO_FLOAT' | 'MOORED_BUOY' | 'GLIDER' | 'DRIFTER';
  lat: number;
  lon: number;
  lastUpdatedIso: string;
  program: string;        // e.g. "INCOIS-India / Argo International"
  status: 'ACTIVE' | 'INACTIVE';
  cycleNumber: number;
  dac: string;            // Data Assembly Centre (e.g. "INCOIS")
  provenance: ProvenanceType;
}
```

### 4.3 Vertical Profile (`Profile`)
```typescript
export interface ProfileLevel {
  depthMeters: number;
  temperature?: number;
  salinity?: number;
  pressureDbar?: number;
  qcFlag: number; // 1: Good, 2: Probably Good, 3: Bad, 4: Missing
}

export interface Profile {
  id: string;
  floatId: string;
  lat: number;
  lon: number;
  timeIso: string;
  levels: ProfileLevel[];
  provenance: ProvenanceType;
}
```
