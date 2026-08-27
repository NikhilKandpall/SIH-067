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
import { Dataset, DepthLevel, TimeStep, SpatialBounds, GridResolution, ScientificSlice, Observation, Profile, Track, VariableKey } from '../models/contracts.js';
export declare const INDIAN_OCEAN_BOUNDS: SpatialBounds;
export declare const GRID_CONFIG: GridResolution;
export declare const DEMO_DEPTHS: DepthLevel[];
export declare const DEMO_TIMESTEPS: TimeStep[];
export declare const DEMO_DATASET: Dataset;
/**
 * Geometric Land Mask for the Northern Indian Ocean
 * Returns true if the coordinate falls on land (Indian subcontinent, Arabia, Africa, Indochina)
 */
export declare function isLand(lat: number, lon: number): boolean;
/**
 * Synthetic Bathymetric Floor (elevation in meters below sea level)
 */
export declare function computeBathymetry(lat: number, lon: number): number;
/**
 * Deterministic Oceanographic Physics Simulation Functions
 */
export declare function computeScientificValue(variable: VariableKey, lat: number, lon: number, depthMeters: number, timeIndex: number): number | null;
/**
 * Generate 2D Horizontal Slice Grid for a specific variable, depth, and timestep
 */
export declare function generateSliceGrid(variable: VariableKey, depthMeters: number, timeIso: string, bounds?: SpatialBounds): ScientificSlice;
/**
 * Simulated In-situ Argo Floats & Moored Buoys Catalog
 */
export declare const DEMO_OBSERVATIONS: Observation[];
/**
 * Generate Vertical Profile for a given float / platform ID
 */
export declare function generateProfileForPlatform(platformId: string): Profile | null;
/**
 * Generate Drift Track for a platform
 */
export declare function generateTrackForPlatform(platformId: string): Track | null;
