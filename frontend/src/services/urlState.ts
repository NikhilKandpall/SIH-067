/**
 * URL State Serialization and Restoration Service
 * Encodes and decodes the OceanXplorer workspace state into URL search parameters.
 */

import { AppState } from '../types/state';
import { VariableKey } from '../types/contracts';

export interface UrlQueryState {
  lat?: number;
  lon?: number;
  depthMeters?: number;
  variable?: VariableKey;
  timeIso?: string;
  datasetId?: string;
  layers?: string[];
  floatId?: string;
}

export class UrlStateService {
  /**
   * Serializes active visualization state into URL search parameters string
   */
  static serialize(
    state: AppState,
    activeDepthMeters: number,
    activeTimeIso: string
  ): string {
    const params = new URLSearchParams();

    if (state.probedLocation) {
      params.set('lat', state.probedLocation.lat.toFixed(2));
      params.set('lon', state.probedLocation.lon.toFixed(2));
    }
    params.set('depth', activeDepthMeters.toString());
    params.set('var', state.selectedVariable);
    params.set('time', activeTimeIso);
    params.set('ds', state.selectedDatasetId);

    if (state.selectedObservationId) {
      params.set('float', state.selectedObservationId);
    }

    const visibleLayers = Object.values(state.layers)
      .filter((l) => l.visible)
      .map((l) => l.id)
      .join(',');
    if (visibleLayers) {
      params.set('layers', visibleLayers);
    }

    return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
  }

  /**
   * Parses URL search parameters into structured query state
   */
  static parse(searchString: string = window.location.search): UrlQueryState {
    const params = new URLSearchParams(searchString);
    const result: UrlQueryState = {};

    const lat = params.get('lat');
    const lon = params.get('lon');
    if (lat && lon && !isNaN(Number(lat)) && !isNaN(Number(lon))) {
      result.lat = Number(lat);
      result.lon = Number(lon);
    }

    const depth = params.get('depth');
    if (depth && !isNaN(Number(depth))) {
      result.depthMeters = Number(depth);
    }

    const v = params.get('var');
    if (v) {
      result.variable = v as VariableKey;
    }

    const time = params.get('time');
    if (time) {
      result.timeIso = time;
    }

    const ds = params.get('ds');
    if (ds) {
      result.datasetId = ds;
    }

    const floatId = params.get('float');
    if (floatId) {
      result.floatId = floatId;
    }

    const layers = params.get('layers');
    if (layers) {
      result.layers = layers.split(',');
    }

    return result;
  }
}
