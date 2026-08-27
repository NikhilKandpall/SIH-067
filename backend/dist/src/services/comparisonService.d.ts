import { VariableKey } from '../models/contracts.js';
export interface ComparisonLevel {
    depthMeters: number;
    modelValue: number | null;
    observationValue: number | null;
    difference: number | null;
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
export declare class ComparisonService {
    compareProfileWithModel(profileId: string, variable?: VariableKey, datasetId?: string): Promise<ComparisonResult>;
}
export declare const defaultComparisonService: ComparisonService;
