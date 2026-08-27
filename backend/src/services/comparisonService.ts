import { defaultDataService } from './dataService.js';
import { VariableKey, ProfileLevel } from '../models/contracts.js';

export interface ComparisonLevel {
  depthMeters: number;
  modelValue: number | null;
  observationValue: number | null;
  difference: number | null; // model - observation
}

export interface ComparisonStatistics {
  pairedCount: number;
  bias: number | null;
  rmse: number | null;
  mae: number | null;
}

export interface ComparisonResult {
  profileId: string;
  platformId: string;
  datasetId: string;
  variable: VariableKey;
  lat: number;
  lon: number;
  timestamp: string;
  provenance: {
    model: string;
    observation: string;
  };
  levels: ComparisonLevel[];
  statistics: ComparisonStatistics;
}

export class ComparisonService {
  async compareProfileWithModel(
    profileId: string,
    variable: VariableKey = 'temperature',
    datasetId = 'incois-demo-hindcast-01'
  ): Promise<ComparisonResult> {
    // 1. Fetch Observation Profile
    const profile = await defaultDataService.getProfile(profileId);
    if (!profile) {
      const err = new Error(`Observation profile '${profileId}' not found`);
      (err as any).status = 404;
      throw err;
    }

    // 2. Fetch dataset metadata
    const dataset = await defaultDataService.getDataset(datasetId);
    if (!dataset) {
      const err = new Error(`Dataset '${datasetId}' not found`);
      (err as any).status = 404;
      throw err;
    }

    const levels: ComparisonLevel[] = [];
    let sumDiff = 0;
    let sumSqDiff = 0;
    let sumAbsDiff = 0;
    let validCount = 0;

    // 3. Pair each depth level with model slice value at float coordinate
    for (const lvl of profile.levels) {
      const lvlMap = (lvl as unknown) as Record<string, number | undefined>;
      const obsVal = lvlMap[variable] !== undefined && lvlMap[variable] !== null ? lvlMap[variable]! : null;
      let modelVal: number | null = null;

      try {
        const slice = await defaultDataService.getSlice({
          datasetId,
          variable,
          depth: lvl.depthMeters,
          time: profile.timestamp
        });

        // Sample model slice at float (lat, lon)
        const row = Math.min(
          slice.resolution.rows - 1,
          Math.max(0, Math.round(((25.0 - profile.lat) / 40.0) * (slice.resolution.rows - 1)))
        );
        const col = Math.min(
          slice.resolution.cols - 1,
          Math.max(0, Math.round(((profile.lon - 45.0) / 55.0) * (slice.resolution.cols - 1)))
        );

        if (slice.values && slice.values[row] && slice.values[row][col] !== undefined) {
          modelVal = slice.values[row][col];
        }
      } catch {
        modelVal = null;
      }

      let diff: number | null = null;
      if (modelVal !== null && obsVal !== null) {
        diff = Math.round((modelVal - obsVal) * 100) / 100;
        sumDiff += diff;
        sumSqDiff += diff * diff;
        sumAbsDiff += Math.abs(diff);
        validCount++;
      }

      levels.push({
        depthMeters: lvl.depthMeters,
        modelValue: modelVal,
        observationValue: obsVal,
        difference: diff
      });
    }

    // 4. Calculate Statistics (Bias, RMSE, MAE) if valid paired count >= 3
    const stats: ComparisonStatistics = {
      pairedCount: validCount,
      bias: validCount >= 3 ? Math.round((sumDiff / validCount) * 100) / 100 : null,
      rmse: validCount >= 3 ? Math.round(Math.sqrt(sumSqDiff / validCount) * 100) / 100 : null,
      mae: validCount >= 3 ? Math.round((sumAbsDiff / validCount) * 100) / 100 : null
    };

    return {
      profileId: profile.id,
      platformId: profile.platformId,
      datasetId: dataset.id,
      variable,
      lat: profile.lat,
      lon: profile.lon,
      timestamp: profile.timestamp,
      provenance: {
        model: 'DEMONSTRATION_DATA (INCOIS Reanalysis Synthetic Engine)',
        observation: 'DEMONSTRATION_DATA (Argo Float Catalog Simulation)'
      },
      levels,
      statistics: stats
    };
  }
}

export const defaultComparisonService = new ComparisonService();
