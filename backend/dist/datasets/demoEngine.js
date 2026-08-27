/**
 * Deterministic Demonstration Data Engine for the Indian Ocean Basin
 *
 * Generates physically consistent, reproducible oceanographic fields:
 * - Sea Water Temperature (°C) with realistic thermocline profiles
 * - Practical Salinity (PSU) with Arabian Sea high-salinity vs Bay of Bengal freshwater lenses
 * - Zonal & Meridional Currents (m/s) with Somali Current & Equatorial Jet signatures
 * - Bathymetric elevation floor (m)
 * - In-situ Argo Float arrays and vertical profiles
 *
 * PROVENANCE: DEMONSTRATION_DATA (Simulated, offline, deterministic)
 */
import { VARIABLE_REGISTRY } from '../models/variables.js';
export const INDIAN_OCEAN_BOUNDS = {
    minLat: -15.0,
    maxLat: 25.0,
    minLon: 45.0,
    maxLon: 100.0
};
export const GRID_CONFIG = {
    latStep: 1.0,
    lonStep: 1.0,
    rows: 41, // from -15 to +25
    cols: 56 // from 45 to 100
};
export const DEMO_DEPTHS = [
    { id: 'depth_0', depthMeters: 0, label: '0 m (Surface)', zone: 'EPIPELAGIC' },
    { id: 'depth_50', depthMeters: 50, label: '50 m (Mixed Layer)', zone: 'EPIPELAGIC' },
    { id: 'depth_100', depthMeters: 100, label: '100 m (Upper Thermocline)', zone: 'MESOPELAGIC' },
    { id: 'depth_200', depthMeters: 200, label: '200 m (Main Thermocline)', zone: 'MESOPELAGIC' },
    { id: 'depth_500', depthMeters: 500, label: '500 m (Intermediate Water)', zone: 'MESOPELAGIC' },
    { id: 'depth_1000', depthMeters: 1000, label: '1000 m (Antarctic Intermediate)', zone: 'MESOPELAGIC' },
    { id: 'depth_2000', depthMeters: 2000, label: '2000 m (Deep North Indian Water)', zone: 'BATHYPELAGIC' }
];
export const DEMO_TIMESTEPS = [
    { isoString: '2026-08-20T00:00:00Z', epochMs: 1787184000000, label: '2026-08-20 00:00 UTC' },
    { isoString: '2026-08-21T00:00:00Z', epochMs: 1787270400000, label: '2026-08-21 00:00 UTC' },
    { isoString: '2026-08-22T00:00:00Z', epochMs: 1787356800000, label: '2026-08-22 00:00 UTC' },
    { isoString: '2026-08-23T00:00:00Z', epochMs: 1787443200000, label: '2026-08-23 00:00 UTC' },
    { isoString: '2026-08-24T00:00:00Z', epochMs: 1787529600000, label: '2026-08-24 00:00 UTC' },
    { isoString: '2026-08-25T00:00:00Z', epochMs: 1787616000000, label: '2026-08-25 00:00 UTC' }
];
export const DEMO_DATASET = {
    id: 'incois-demo-hindcast-01',
    title: 'INCOIS Indian Ocean Numerical Reanalysis (Simulation Dataset)',
    description: 'Deterministic 3D hydrodynamics demonstration dataset encompassing the Arabian Sea, Bay of Bengal, and Equatorial Indian Ocean basin.',
    source: 'OceanXplorer Deterministic Simulation Model (INCOIS Schema Aligned)',
    provenance: 'DEMONSTRATION_DATA',
    spatialBounds: INDIAN_OCEAN_BOUNDS,
    depths: DEMO_DEPTHS,
    timeSteps: DEMO_TIMESTEPS,
    availableVariables: ['temperature', 'salinity', 'current_u', 'current_v'],
    isDemo: true
};
/**
 * Geometric Land Mask for the Northern Indian Ocean
 * Returns true if the coordinate falls on land (Indian subcontinent, Arabia, Africa, Indochina)
 */
export function isLand(lat, lon) {
    // Indian Peninsula
    if (lat >= 8.2 && lat <= 25.0) {
        // Southern wedge of India
        if (lat < 16.0 && lon >= 74.0 + (lat - 8.0) * 0.3 && lon <= 80.5 - (lat - 8.0) * 0.1)
            return true;
        // Central & Northern India
        if (lat >= 16.0 && lat <= 24.0 && lon >= 69.5 && lon <= 87.5)
            return true;
        // Northwest Gujarat / Rajasthan
        if (lat >= 20.0 && lat <= 25.0 && lon >= 68.0 && lon <= 74.0)
            return true;
    }
    // Sri Lanka
    if (lat >= 5.9 && lat <= 9.8 && lon >= 79.5 && lon <= 81.9)
        return true;
    // Arabian Peninsula (Oman, Yemen, Saudi Arabia)
    if (lat >= 12.0 && lat <= 25.0 && lon >= 45.0 && lon <= 58.0) {
        if (lon < 58.0 - (lat - 12.0) * 0.4)
            return true;
    }
    // Horn of Africa & East Africa
    if (lat <= 12.0 && lon <= 51.0) {
        if (lat >= -5.0 && lon < 45.0 + (12.0 - lat) * 0.6)
            return true;
        if (lat < -5.0 && lon < 42.0)
            return true;
    }
    // Southeast Asia / Myanmar / Malay Peninsula / Sumatra
    if (lat >= 10.0 && lat <= 25.0 && lon >= 94.0)
        return true;
    if (lat >= -5.0 && lat < 10.0 && lon >= 95.0 + (lat + 5.0) * 0.4)
        return true;
    return false;
}
/**
 * Synthetic Bathymetric Floor (elevation in meters below sea level)
 */
export function computeBathymetry(lat, lon) {
    if (isLand(lat, lon))
        return 150.0; // Above sea level
    // Base abyssal plain depth
    let depth = -3800.0;
    // Ninety East Ridge (long narrow north-south ridge along ~88°E to 90°E)
    const distNinetyEast = Math.abs(lon - 89.0);
    if (distNinetyEast < 2.0 && lat >= -15.0 && lat <= 10.0) {
        depth += 2000.0 * (1.0 - distNinetyEast / 2.0);
    }
    // Central Indian Ridge / Carlsberg Ridge (NW-SE trending ridge in western basin)
    const carlsbergAxis = 58.0 - lat * 0.8;
    const distCarlsberg = Math.abs(lon - carlsbergAxis);
    if (distCarlsberg < 3.0 && lat >= -15.0 && lat <= 12.0) {
        depth += 1800.0 * (1.0 - distCarlsberg / 3.0);
    }
    // Shallow continental shelves near coasts
    if (lat > 18.0 && lon > 85.0 && lon < 92.0) {
        // Northern Bay of Bengal / Bengal Delta shelf
        depth = Math.max(depth, -120.0 - (22.0 - lat) * 150.0);
    }
    if (lat > 18.0 && lon > 68.0 && lon < 73.0) {
        // Gulf of Khambhat / Bombay High shelf
        depth = Math.max(depth, -90.0 - (21.0 - lat) * 120.0);
    }
    // Java / Sunda Deep Trench in SE
    if (lon > 96.0 && lat < 0.0) {
        depth -= 2200.0;
    }
    return Math.min(-20.0, depth);
}
/**
 * Deterministic Oceanographic Physics Simulation Functions
 */
export function computeScientificValue(variable, lat, lon, depthMeters, timeIndex) {
    if (isLand(lat, lon))
        return null;
    // Time harmonic phase oscillation (diurnal / inertial cycle)
    const timePhase = (timeIndex * Math.PI) / 6.0;
    // Vertical decay fraction: 1.0 at surface, drops to 0.0 at depth
    const decayExp = Math.exp(-depthMeters / 220.0);
    const deepFraction = 1.0 - decayExp;
    switch (variable) {
        case 'temperature': {
            // Surface pool: warm Bay of Bengal (30°C), slightly cooler Arabian upwelling (26.5°C), equatorial pool (28.5°C)
            const latGradient = Math.cos((lat * Math.PI) / 60.0);
            const isBoB = lon > 80.0 && lat > 5.0 ? 1.5 : 0.0;
            const isSomaliUpwelling = lon < 60.0 && lat > 5.0 && lat < 16.0 ? -2.2 : 0.0;
            const timeWave = Math.sin(lat * 0.2 + timePhase) * 0.4;
            const surfaceT = 27.5 + 2.0 * latGradient + isBoB + isSomaliUpwelling + timeWave;
            const deepT = 3.6 + Math.cos(lat * 0.05) * 0.4;
            // Strict thermocline formulation
            const temp = surfaceT * decayExp + deepT * deepFraction;
            return Math.round(temp * 100) / 100;
        }
        case 'salinity': {
            // Arabian Sea: High evaporation -> high surface salinity (36.4 PSU)
            // Bay of Bengal: High precipitation and river discharge -> low surface salinity (32.2 PSU)
            // Deep ocean converges towards ~34.75 PSU
            const arabianSeaBonus = lon < 76.0 && lat > 8.0 ? 1.6 : 0.0;
            const bayOfBengalDeficit = lon > 82.0 && lat > 10.0 ? -2.6 : 0.0;
            const surfaceSal = 34.6 + arabianSeaBonus + bayOfBengalDeficit + Math.cos(lon * 0.1 + timePhase) * 0.15;
            const deepSal = 34.78;
            const salinity = surfaceSal * decayExp + deepSal * deepFraction;
            return Math.round(salinity * 100) / 100;
        }
        case 'current_u': {
            // Zonal velocity: Eastward Equatorial Jet (+0.7 m/s at lat ~ 0), westward equatorial counter-currents
            const eqJet = Math.exp(-Math.pow(lat / 3.0, 2)) * 0.85;
            const subSurfaceDecay = Math.exp(-depthMeters / 150.0);
            const eddy = Math.sin(lat * 0.4 + lon * 0.3 + timePhase) * 0.25;
            const u = (eqJet + eddy) * subSurfaceDecay;
            return Math.round(u * 1000) / 1000;
        }
        case 'current_v': {
            // Meridional velocity: Strong northeastward Somali Current along East Africa (lat 0 to 12, lon 48 to 55)
            let somaliV = 0.0;
            if (lon >= 48.0 && lon <= 56.0 && lat >= 0.0 && lat <= 14.0) {
                somaliV = 1.1 * Math.sin(((lat - 0.0) / 14.0) * Math.PI);
            }
            const coastalEastIndia = (lon > 80.0 && lon < 85.0 && lat > 10.0 && lat < 18.0) ? -0.4 : 0.0;
            const subSurfaceDecay = Math.exp(-depthMeters / 150.0);
            const eddy = Math.cos(lat * 0.4 + lon * 0.3 + timePhase) * 0.2;
            const v = (somaliV + coastalEastIndia + eddy) * subSurfaceDecay;
            return Math.round(v * 1000) / 1000;
        }
        case 'chlorophyll':
        case 'oxygen':
        default:
            return null;
    }
}
/**
 * Generate 2D Horizontal Slice Grid for a specific variable, depth, and timestep
 */
export function generateSliceGrid(variable, depthMeters, timeIso, bounds = INDIAN_OCEAN_BOUNDS) {
    const timeIdx = DEMO_TIMESTEPS.findIndex((t) => t.isoString === timeIso);
    const safeTimeIdx = timeIdx >= 0 ? timeIdx : 0;
    const latCount = Math.floor((bounds.maxLat - bounds.minLat) / GRID_CONFIG.latStep) + 1;
    const lonCount = Math.floor((bounds.maxLon - bounds.minLon) / GRID_CONFIG.lonStep) + 1;
    const values = [];
    let minObs = Infinity;
    let maxObs = -Infinity;
    for (let r = 0; r < latCount; r++) {
        const lat = bounds.maxLat - r * GRID_CONFIG.latStep; // top to bottom
        const rowValues = [];
        for (let c = 0; c < lonCount; c++) {
            const lon = bounds.minLon + c * GRID_CONFIG.lonStep;
            const val = computeScientificValue(variable, lat, lon, depthMeters, safeTimeIdx);
            rowValues.push(val);
            if (val !== null) {
                if (val < minObs)
                    minObs = val;
                if (val > maxObs)
                    maxObs = val;
            }
        }
        values.push(rowValues);
    }
    return {
        datasetId: DEMO_DATASET.id,
        variable,
        depthMeters,
        timeIso: DEMO_TIMESTEPS[safeTimeIdx].isoString,
        provenance: 'DEMONSTRATION_DATA',
        bounds,
        resolution: {
            latStep: GRID_CONFIG.latStep,
            lonStep: GRID_CONFIG.lonStep,
            rows: latCount,
            cols: lonCount
        },
        values,
        minObserved: isFinite(minObs) ? minObs : VARIABLE_REGISTRY[variable].minVal,
        maxObserved: isFinite(maxObs) ? maxObs : VARIABLE_REGISTRY[variable].maxVal
    };
}
/**
 * Simulated In-situ Argo Floats & Moored Buoys Catalog
 */
export const DEMO_OBSERVATIONS = [
    {
        id: 'INCOIS-ARGO-2901842',
        platform: 'ARGO_FLOAT',
        platformId: '2901842',
        lat: 12.5,
        lon: 66.2,
        depthMeters: 0,
        timestamp: '2026-08-24T06:00:00Z',
        provenance: 'DEMONSTRATION_DATA',
        measurements: { temperature: 28.45, salinity: 36.15, current_u: 0.12, current_v: 0.28 }
    },
    {
        id: 'INCOIS-ARGO-2901843',
        platform: 'ARGO_FLOAT',
        platformId: '2901843',
        lat: 14.8,
        lon: 87.4,
        depthMeters: 0,
        timestamp: '2026-08-24T08:30:00Z',
        provenance: 'DEMONSTRATION_DATA',
        measurements: { temperature: 29.82, salinity: 32.74, current_u: -0.15, current_v: -0.08 }
    },
    {
        id: 'INCOIS-ARGO-2901844',
        platform: 'ARGO_FLOAT',
        platformId: '2901844',
        lat: 1.2,
        lon: 78.5,
        depthMeters: 0,
        timestamp: '2026-08-24T10:15:00Z',
        provenance: 'DEMONSTRATION_DATA',
        measurements: { temperature: 28.91, salinity: 34.62, current_u: 0.78, current_v: 0.05 }
    },
    {
        id: 'INCOIS-ARGO-2901845',
        platform: 'ARGO_FLOAT',
        platformId: '2901845',
        lat: 8.4,
        lon: 53.8,
        depthMeters: 0,
        timestamp: '2026-08-24T11:45:00Z',
        provenance: 'DEMONSTRATION_DATA',
        measurements: { temperature: 25.18, salinity: 35.88, current_u: 0.45, current_v: 1.05 }
    },
    {
        id: 'INCOIS-ARGO-2901846',
        platform: 'ARGO_FLOAT',
        platformId: '2901846',
        lat: -8.5,
        lon: 72.0,
        depthMeters: 0,
        timestamp: '2026-08-24T12:00:00Z',
        provenance: 'DEMONSTRATION_DATA',
        measurements: { temperature: 27.24, salinity: 34.91, current_u: -0.32, current_v: -0.14 }
    },
    {
        id: 'INCOIS-MOORED-BD08',
        platform: 'MOORED_BUOY',
        platformId: 'BD08',
        lat: 18.2,
        lon: 89.6,
        depthMeters: 0,
        timestamp: '2026-08-25T00:00:00Z',
        provenance: 'DEMONSTRATION_DATA',
        measurements: { temperature: 29.54, salinity: 32.18, current_u: -0.22, current_v: 0.11 }
    },
    {
        id: 'INCOIS-MOORED-AD02',
        platform: 'MOORED_BUOY',
        platformId: 'AD02',
        lat: 15.0,
        lon: 69.0,
        depthMeters: 0,
        timestamp: '2026-08-25T00:00:00Z',
        provenance: 'DEMONSTRATION_DATA',
        measurements: { temperature: 28.12, salinity: 36.32, current_u: 0.08, current_v: 0.18 }
    }
];
/**
 * Generate Vertical Profile for a given float / platform ID
 */
export function generateProfileForPlatform(platformId) {
    const obs = DEMO_OBSERVATIONS.find((o) => o.id === platformId || o.platformId === platformId);
    if (!obs)
        return null;
    const profileDepths = [0, 10, 25, 50, 75, 100, 150, 200, 300, 500, 750, 1000, 1500, 2000];
    const levels = profileDepths.map((depth) => {
        const temp = computeScientificValue('temperature', obs.lat, obs.lon, depth, 0) ?? 20.0;
        const sal = computeScientificValue('salinity', obs.lat, obs.lon, depth, 0) ?? 34.5;
        const density = 1000.0 + 28.0 - (temp - 4.0) * 0.25 + (sal - 35.0) * 0.78;
        return {
            depthMeters: depth,
            temperature: temp,
            salinity: sal,
            density: Math.round(density * 100) / 100
        };
    });
    return {
        id: `PROF-${obs.id}`,
        platformId: obs.id,
        lat: obs.lat,
        lon: obs.lon,
        timestamp: obs.timestamp,
        provenance: 'DEMONSTRATION_DATA',
        levels
    };
}
/**
 * Generate Drift Track for a platform
 */
export function generateTrackForPlatform(platformId) {
    const obs = DEMO_OBSERVATIONS.find((o) => o.id === platformId || o.platformId === platformId);
    if (!obs)
        return null;
    const points = [];
    for (let i = 0; i < 6; i++) {
        const t = DEMO_TIMESTEPS[i];
        const latOffset = (i - 2) * 0.18;
        const lonOffset = (i - 2) * 0.24;
        points.push({
            lat: Math.round((obs.lat + latOffset) * 100) / 100,
            lon: Math.round((obs.lon + lonOffset) * 100) / 100,
            depthMeters: 0,
            timestamp: t.isoString
        });
    }
    return {
        id: `TRACK-${obs.id}`,
        platformId: obs.id,
        label: `10-Day Drift Trajectory (${obs.id})`,
        provenance: 'DEMONSTRATION_DATA',
        points
    };
}
