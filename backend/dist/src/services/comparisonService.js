import { defaultDataService } from './dataService.js';
export class ComparisonService {
    async compareProfileWithModel(profileId, variable = 'temperature', datasetId = 'incois-demo-hindcast-01') {
        // 1. Fetch Observation Profile
        const profile = await defaultDataService.getProfile(profileId);
        if (!profile) {
            const err = new Error(`Observation profile '${profileId}' not found`);
            err.status = 404;
            throw err;
        }
        // 2. Fetch dataset metadata
        const dataset = await defaultDataService.getDataset(datasetId);
        if (!dataset) {
            const err = new Error(`Dataset '${datasetId}' not found`);
            err.status = 404;
            throw err;
        }
        const levels = [];
        let sumDiff = 0;
        let sumSqDiff = 0;
        let sumAbsDiff = 0;
        let validCount = 0;
        // 3. Pair each depth level with model slice value at float coordinate
        for (const lvl of profile.levels) {
            const lvlMap = lvl;
            const obsVal = lvlMap[variable] !== undefined && lvlMap[variable] !== null ? lvlMap[variable] : null;
            let modelVal = null;
            try {
                const slice = await defaultDataService.getSlice({
                    datasetId,
                    variable,
                    depth: lvl.depthMeters,
                    time: profile.timestamp
                });
                // Sample model slice at float (lat, lon)
                const row = Math.min(slice.resolution.rows - 1, Math.max(0, Math.round(((25.0 - profile.lat) / 40.0) * (slice.resolution.rows - 1))));
                const col = Math.min(slice.resolution.cols - 1, Math.max(0, Math.round(((profile.lon - 45.0) / 55.0) * (slice.resolution.cols - 1))));
                if (slice.values && slice.values[row] && slice.values[row][col] !== undefined) {
                    modelVal = slice.values[row][col];
                }
            }
            catch {
                modelVal = null;
            }
            let diff = null;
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
        const stats = {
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
