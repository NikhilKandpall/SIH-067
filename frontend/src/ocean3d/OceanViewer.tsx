/**
 * OceanViewer — Embeddable 3D Ocean Visualization Component (Phase 12)
 * 
 * Production-ready, decoupled Three.js viewport wrapper designed for standalone use
 * or embedding inside host React applications.
 */

import React, { useRef, useEffect, useState, useCallback, useImperativeHandle, forwardRef } from 'react';
import { OceanViewerEngine, CAMERA_PRESETS } from './OceanViewerEngine';
import { VariableKey, ScientificSlice, Observation, Track, LayerConfig } from '../types/contracts';
import { ApiClient } from '../services/apiClient';
import { RotateCcw, MapPin, Navigation, AlertCircle } from 'lucide-react';
import { DepthRuler } from '../components/DepthRuler';

export interface OceanViewerProps {
  /** Dataset identifier (default: 'incois-demo-hindcast-01') */
  dataset?: string;
  /** Active scientific variable field */
  variable?: VariableKey;
  /** Active depth level in meters (0 to 2000) */
  depth?: number;
  /** ISO-8601 timestep string */
  time?: string;
  /** Toggle ocean current velocity flow particles */
  showCurrents?: boolean;
  /** Toggle in-situ Argo profiling float markers */
  showArgo?: boolean;
  /** Toggle 3D bathymetric floor terrain */
  showBathymetry?: boolean;
  /** Layer configuration record for granular opacity & visibility */
  layers?: Record<string, LayerConfig>;
  /** Direct 2D field slice (if managed externally) */
  slice?: ScientificSlice | null;
  /** Direct eastward velocity slice */
  velocityU?: ScientificSlice | null;
  /** Direct northward velocity slice */
  velocityV?: ScientificSlice | null;
  /** Particle advection speed multiplier (0.2 to 3.0) */
  particleSpeed?: number;
  /** Float observations array */
  observations?: Observation[];
  /** ID of selected float */
  selectedFloatId?: string | null;
  /** Active drift track */
  track?: Track | null;
  /** Colormap name ('Thermal' | 'Viridis' | 'Coolwarm' | 'Spectral') */
  colormap?: string;
  /** Invert colormap */
  reverseColor?: boolean;
  /** Automatically fetch scientific slice if not provided directly */
  autoFetch?: boolean;
  /** Hide built-in HUD overlays for headless embedding */
  hideHUD?: boolean;
  /** Container CSS style */
  style?: React.CSSProperties;
  /** Container CSS class */
  className?: string;

  // Callback hooks
  /** Invoked when a float pin marker is clicked */
  onSelectFloat?: (floatId: string) => void;
  /** Invoked when user clicks anywhere on the ocean surface */
  onProbeCoordinate?: (lat: number, lon: number) => void;
  /** Invoked when internal state changes */
  onStateChange?: (state: { variable: VariableKey; depth: number; time: string }) => void;
  /** Invoked if a data fetch or WebGL error occurs */
  onError?: (error: Error) => void;
}

export interface OceanViewerHandle {
  setVariable: (variable: VariableKey) => void;
  setDepth: (depthMeters: number) => void;
  setTime: (timeIso: string) => void;
  showLayer: (layerId: string, visible: boolean) => void;
  setLayerOpacity: (layerId: string, opacity: number) => void;
  flyTo: (preset: string) => void;
  setColorScale: (palette: string, reverse: boolean) => void;
  resetCamera: () => void;
  setGridVisible: (visible: boolean) => void;
  setParticlesVisible: (visible: boolean) => void;
  getEngine: () => OceanViewerEngine | null;
}

export const OceanViewer = forwardRef<OceanViewerHandle, OceanViewerProps>(
  function OceanViewer(props, ref) {
    const containerRef = useRef<HTMLDivElement>(null);
    const engineRef = useRef<OceanViewerEngine | null>(null);

    // Internal state for auto-fetch mode
    const [internalSlice, setInternalSlice] = useState<ScientificSlice | null>(null);
    const [internalU, setInternalU] = useState<ScientificSlice | null>(null);
    const [internalV, setInternalV] = useState<ScientificSlice | null>(null);
    const [internalObs, setInternalObs] = useState<Observation[]>([]);
    const [internalError, setInternalError] = useState<string | null>(null);

    const activeVariable = props.variable || 'temperature';
    const activeDepth = props.depth ?? 0;
    const activeTime = props.time || '2026-08-20T00:00:00Z';
    const activeDataset = props.dataset || 'incois-demo-hindcast-01';

    // Mount engine once into DOM container
    useEffect(() => {
      if (!containerRef.current) return;
      try {
        const engine = new OceanViewerEngine(containerRef.current);
        engineRef.current = engine;

        return () => {
          engine.dispose();
          engineRef.current = null;
        };
      } catch (err: any) {
        if (props.onError) props.onError(err);
        setInternalError(err.message || 'Failed to initialize WebGL context');
      }
    }, []);

    // Auto-fetch data if slice is not externally provided and autoFetch is enabled (or standalone mode)
    useEffect(() => {
      if (props.slice !== undefined || !props.autoFetch) return;

      let mounted = true;
      async function loadStandaloneData() {
        try {
          const [slice, uSlice, vSlice, obs] = await Promise.all([
            ApiClient.getSlice({
              variable: activeVariable,
              depthMeters: activeDepth,
              timeIso: activeTime,
              datasetId: activeDataset
            }),
            props.showCurrents !== false
              ? ApiClient.getSlice({
                  variable: 'current_u',
                  depthMeters: activeDepth,
                  timeIso: activeTime,
                  datasetId: activeDataset
                }).catch(() => null)
              : Promise.resolve(null),
            props.showCurrents !== false
              ? ApiClient.getSlice({
                  variable: 'current_v',
                  depthMeters: activeDepth,
                  timeIso: activeTime,
                  datasetId: activeDataset
                }).catch(() => null)
              : Promise.resolve(null),
            props.showArgo !== false ? ApiClient.getObservations().catch(() => []) : Promise.resolve([])
          ]);

          if (!mounted) return;
          setInternalSlice(slice);
          setInternalU(uSlice);
          setInternalV(vSlice);
          setInternalObs(obs);
          setInternalError(null);
        } catch (err: any) {
          if (mounted) {
            setInternalError(err.message || 'Data fetch failed');
            if (props.onError) props.onError(err);
          }
        }
      }

      loadStandaloneData();
      return () => { mounted = false; };
    }, [props.slice, props.autoFetch, activeVariable, activeDepth, activeTime, activeDataset, props.showCurrents, props.showArgo]);

    const activeSliceData = props.slice !== undefined ? props.slice : internalSlice;
    const activeUData = props.velocityU !== undefined ? props.velocityU : internalU;
    const activeVData = props.velocityV !== undefined ? props.velocityV : internalV;
    const activeObsData = props.observations !== undefined ? props.observations : internalObs;

    // Phase 5: Update 3D slice rendering when data/slice or colormap changes
    useEffect(() => {
      if (engineRef.current && activeSliceData) {
        engineRef.current.updateDataSlice(
          activeSliceData,
          props.colormap || 'Thermal',
          props.reverseColor || false
        );
      }
    }, [activeSliceData, props.colormap, props.reverseColor]);

    // Phase 6: Update 3D ocean particle velocity field
    useEffect(() => {
      if (engineRef.current) {
        const showCurrents = props.showCurrents ?? props.layers?.currents?.visible ?? true;
        engineRef.current.setParticlesVisible(showCurrents);
        engineRef.current.updateVelocityField(activeUData || null, activeVData || null);
        if (props.particleSpeed !== undefined) {
          engineRef.current.setParticleSpeed(props.particleSpeed);
        }
      }
    }, [props.showCurrents, props.layers?.currents?.visible, activeUData, activeVData, props.particleSpeed]);

    // Phase 7: Update 3D float markers and drift tracks
    useEffect(() => {
      if (engineRef.current) {
        const showArgo = props.showArgo ?? props.layers?.argoFloats?.visible ?? true;
        engineRef.current.setArgoFloatsVisible(showArgo);
        engineRef.current.updateArgoFloats(activeObsData, props.selectedFloatId || null);
        engineRef.current.updateActiveTrack(props.track || null);
      }
    }, [props.showArgo, props.layers?.argoFloats?.visible, activeObsData, props.selectedFloatId, props.track]);

    // Phase 9: Toggle bathymetry terrain layer
    useEffect(() => {
      if (engineRef.current) {
        engineRef.current.toggleBathymetry(props.showBathymetry ?? props.layers?.bathymetryMesh?.visible ?? false);
      }
    }, [props.showBathymetry, props.layers?.bathymetryMesh?.visible]);

    // Phase 9: Underwater camera mode and depth fog/lighting
    useEffect(() => {
      if (engineRef.current) {
        engineRef.current.setUnderwaterMode(activeDepth);
      }
    }, [activeDepth]);

    // Phase 10: Granular Layer Visibility & Opacity updates
    useEffect(() => {
      if (!engineRef.current || !props.layers) return;
      const l = props.layers;

      if (l.temperature) engineRef.current.setSurfaceOpacity(l.temperature.opacity);
      if (l.currents) {
        engineRef.current.setParticlesVisible(l.currents.visible);
        engineRef.current.setParticlesOpacity(l.currents.opacity);
      }
      if (l.bathymetryMesh) {
        engineRef.current.toggleBathymetry(l.bathymetryMesh.visible);
        engineRef.current.setBathymetryOpacity(l.bathymetryMesh.opacity);
      }
      if (l.coastline) {
        engineRef.current.setCoastlineVisible(l.coastline.visible);
        engineRef.current.setCoastlineOpacity(l.coastline.opacity);
      }
      if (l.eezBoundary) {
        engineRef.current.setEEZVisible(l.eezBoundary.visible);
        engineRef.current.setEEZOpacity(l.eezBoundary.opacity);
      }
    }, [props.layers]);

    // Expose programmatic methods via ref
    useImperativeHandle(ref, () => ({
      setVariable: (v: VariableKey) => {
        if (props.onStateChange) props.onStateChange({ variable: v, depth: activeDepth, time: activeTime });
      },
      setDepth: (d: number) => {
        engineRef.current?.setUnderwaterMode(d);
        if (props.onStateChange) props.onStateChange({ variable: activeVariable, depth: d, time: activeTime });
      },
      setTime: (t: string) => {
        if (props.onStateChange) props.onStateChange({ variable: activeVariable, depth: activeDepth, time: t });
      },
      showLayer: (layerId: string, visible: boolean) => {
        if (layerId === 'bathymetryMesh') engineRef.current?.toggleBathymetry(visible);
        else if (layerId === 'currents') engineRef.current?.setParticlesVisible(visible);
        else if (layerId === 'argoFloats') engineRef.current?.setArgoFloatsVisible(visible);
        else if (layerId === 'coastline') engineRef.current?.setCoastlineVisible(visible);
        else if (layerId === 'eezBoundary') engineRef.current?.setEEZVisible(visible);
      },
      setLayerOpacity: (layerId: string, opacity: number) => {
        if (layerId === 'bathymetryMesh') engineRef.current?.setBathymetryOpacity(opacity);
        else if (layerId === 'currents') engineRef.current?.setParticlesOpacity(opacity);
        else if (layerId === 'temperature') engineRef.current?.setSurfaceOpacity(opacity);
        else if (layerId === 'coastline') engineRef.current?.setCoastlineOpacity(opacity);
        else if (layerId === 'eezBoundary') engineRef.current?.setEEZOpacity(opacity);
      },
      flyTo: (preset: string) => engineRef.current?.flyTo(preset),
      resetCamera: () => engineRef.current?.resetCamera(),
      setGridVisible: (v: boolean) => engineRef.current?.setGridVisible(v),
      setColorScale: (palette: string, reverse: boolean) => {
        if (engineRef.current && activeSliceData) {
          engineRef.current.updateDataSlice(activeSliceData, palette, reverse);
        }
      },
      setParticlesVisible: (v: boolean) => engineRef.current?.setParticlesVisible(v),
      getEngine: () => engineRef.current
    }), [activeSliceData, activeVariable, activeDepth, activeTime, props.onStateChange]);

    const handleReset = useCallback(() => {
      engineRef.current?.resetCamera();
    }, []);

    const handleFlyTo = useCallback((preset: string) => {
      engineRef.current?.flyTo(preset);
    }, []);

    // Click-to-probe & 3D float pin raycast selection
    const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const fx = (e.clientX - rect.left) / rect.width;
      const fy = (e.clientY - rect.top) / rect.height;

      // Normalized Device Coordinates for 3D raycasting (-1 to +1)
      const ndcX = (fx * 2) - 1;
      const ndcY = -(fy * 2) + 1;

      // Raycast float pins
      if (engineRef.current && props.onSelectFloat) {
        const hitFloatId = engineRef.current.hitTestFloat(ndcX, ndcY);
        if (hitFloatId) {
          props.onSelectFloat(hitFloatId);
          return;
        }
      }

      // Fallback coordinate probing
      if (props.onProbeCoordinate) {
        const lon = 45.0 + fx * 55.0;
        const lat = 25.0 - fy * 40.0;
        props.onProbeCoordinate(
          Math.round(lat * 10) / 10,
          Math.round(lon * 10) / 10
        );
      }
    }, [props.onProbeCoordinate, props.onSelectFloat]);

    return (
      <div
        className={props.className}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          ...props.style
        }}
        aria-label="3D Ocean Visualization Viewport"
      >
        {/* Three.js canvas container */}
        <div
          ref={containerRef}
          onClick={handleClick}
          style={{
            position: 'absolute',
            inset: 0,
            cursor: 'grab',
          }}
        />

        {/* Error Notification if any */}
        {internalError && (
          <div style={{
            position: 'absolute',
            top: '12px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(239, 68, 68, 0.85)',
            color: '#ffffff',
            padding: '6px 12px',
            borderRadius: '6px',
            fontSize: '11px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            zIndex: 40
          }}>
            <AlertCircle size={14} />
            <span>{internalError}</span>
          </div>
        )}

        {/* Built-in HUD Overlays (hidden if hideHUD is true) */}
        {!props.hideHUD && (
          <>
            {/* Camera Controls HUD Overlay */}
            <div style={{
              position: 'absolute',
              top: '14px',
              right: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              zIndex: 10,
            }}>
              <button
                onClick={handleReset}
                title="Reset to Indian Ocean Overview"
                aria-label="Reset camera to Indian Ocean Overview"
                style={{
                  padding: '8px',
                  borderRadius: '6px',
                  background: 'rgba(15, 23, 42, 0.8)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(56, 189, 248, 0.25)',
                  color: '#38bdf8',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <RotateCcw size={16} />
              </button>

              {Object.entries(CAMERA_PRESETS).map(([key, preset]) => (
                <button
                  key={key}
                  onClick={() => handleFlyTo(key)}
                  title={`Fly to ${preset.name}`}
                  aria-label={`Fly camera to ${preset.name}`}
                  style={{
                    padding: '6px 10px',
                    borderRadius: '5px',
                    background: 'rgba(15, 23, 42, 0.8)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    fontSize: '10px',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <Navigation size={10} />
                  {preset.name}
                </button>
              ))}
            </div>

            {/* Geographic Coordinate Domain Badge */}
            <div style={{
              position: 'absolute',
              top: '14px',
              left: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(15, 23, 42, 0.8)',
              backdropFilter: 'blur(8px)',
              padding: '6px 12px',
              borderRadius: '6px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              fontSize: '11px',
              zIndex: 10,
            }}>
              <MapPin size={13} color="#06b6d4" />
              <span className="mono" style={{ color: 'var(--text-muted)' }}>INDIAN OCEAN</span>
              <span className="mono" style={{ color: '#06b6d4', fontWeight: 700 }}>15°S–25°N, 45°E–100°E</span>
            </div>

            {/* Depth Ruler HUD Overlay */}
            <DepthRuler depthMeters={activeDepth} />
          </>
        )}
      </div>
    );
  }
);

export default OceanViewer;
