import { IDatasetAdapter } from '../plugins/adapter.js';
import { SpatialBounds } from '../models/contracts.js';
export declare class DataService {
    private adapter;
    constructor(adapter?: IDatasetAdapter);
    listDatasets(): Promise<import("../models/contracts.js").Dataset[]>;
    getDataset(id: string): Promise<import("../models/contracts.js").Dataset>;
    listVariables(): Promise<import("../models/contracts.js").VariableMetadata[]>;
    getVariable(id: string): Promise<import("../models/contracts.js").VariableMetadata>;
    listTimes(): Promise<import("../models/contracts.js").TimeStep[]>;
    listDepths(): Promise<import("../models/contracts.js").DepthLevel[]>;
    getBathymetryGrid(bounds?: SpatialBounds): Promise<{
        bounds: SpatialBounds;
        rows: number;
        cols: number;
        elevations: number[][];
    }>;
    getSlice(query: {
        datasetId?: string;
        variable?: string;
        depth?: string | number;
        time?: string;
        minLat?: string | number;
        maxLat?: string | number;
        minLon?: string | number;
        maxLon?: string | number;
    }): Promise<import("../models/contracts.js").ScientificSlice>;
    listObservations(platform?: string): Promise<import("../models/contracts.js").Observation[]>;
    getObservation(id: string): Promise<import("../models/contracts.js").Observation>;
    getProfile(id: string): Promise<import("../models/contracts.js").Profile>;
    getTrack(id: string): Promise<import("../models/contracts.js").Track>;
    getMetadata(): Promise<Record<string, unknown>>;
}
export declare const defaultDataService: DataService;
