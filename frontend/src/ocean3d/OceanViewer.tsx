/**
 * OceanViewer — React wrapper around the pure Three.js OceanViewerEngine.
 * 
 * Props-driven interface that isolates the 3D engine lifecycle from React.
 * The engine is mounted once into a ref container and controlled via
 * imperative calls rather than re-renders.
 */

import React, { useRef, useEffect, useCallback, useImperativeHandle, forwardRef } from 'react';
import { OceanViewerEngine, CAMERA_PRESETS } from './OceanViewerEngine';
import { VariableKey, ScientificSlice, Observation, Track } from '../types/contracts';
import { RotateCcw, MapPin, Navigation } from 'lucide-react';
import { DepthRuler } from '../components/DepthRuler';

export interface OceanViewerProps {
  dataset: string;
  variable: VariableKey;
  depth: number;
  time: string;
  showCurrents: boolean;
  showArgo: boolean;
  showBathymetry?: boolean;
  slice?: ScientificSlice | null;
  velocityU?: ScientificSlice | null;
  velocityV?: ScientificSlice | null;
  particleSpeed?: number;
  observations?: Observation[];
  selectedFloatId?: string | null;
  track?: Track | null;
  colormap?: string;
  reverseColor?: boolean;
  onProbeCoordinate?: (lat: number, lon: number) => void;
  onSelectFloat?: (id: string) => void;
}

export interface OceanViewerHandle {
  flyTo: (preset: string) => void;
  resetCamera: () => void;
  setGridVisible: (visible: boolean) => void;
  setColorScale: (palette: string, reverse: boolean) => void;
  setParticlesVisible: (visible: boolean) => void;
}

export const OceanViewer = forwardRef<OceanViewerHandle, OceanViewerProps>(
  function OceanViewer(props, ref) {
    const containerRef = useRef<HTMLDivElement>(null);
    const engineRef = useRef<OceanViewerEngine | null>(null);

    // Mount engine once
    useEffect(() => {
      if (!containerRef.current) return;
      const engine = new OceanViewerEngine(containerRef.current);
      engineRef.current = engine;

      return () => {
        engine.dispose();
        engineRef.current = null;
      };
    }, []);

    // Phase 5: Update 3D slice rendering when data/slice or colormap changes
    useEffect(() => {
      if (engineRef.current && props.slice) {
        engineRef.current.updateDataSlice(
          props.slice,
          props.colormap || 'Thermal',
          props.reverseColor || false
        );
      }
    }, [props.slice, props.colormap, props.reverseColor]);

    // Phase 6: Update 3D ocean particle velocity field
    useEffect(() => {
      if (engineRef.current) {
        engineRef.current.setParticlesVisible(props.showCurrents);
        engineRef.current.updateVelocityField(props.velocityU || null, props.velocityV || null);
        if (props.particleSpeed !== undefined) {
          engineRef.current.setParticleSpeed(props.particleSpeed);
        }
      }
    }, [props.showCurrents, props.velocityU, props.velocityV, props.particleSpeed]);

    // Phase 7: Update 3D float markers and drift tracks
    useEffect(() => {
      if (engineRef.current) {
        engineRef.current.setArgoFloatsVisible(props.showArgo);
        engineRef.current.updateArgoFloats(props.observations || [], props.selectedFloatId || null);
        engineRef.current.updateActiveTrack(props.track || null);
      }
    }, [props.showArgo, props.observations, props.selectedFloatId, props.track]);

    // Phase 9: Toggle bathymetry terrain layer
    useEffect(() => {
      if (engineRef.current) {
        engineRef.current.toggleBathymetry(props.showBathymetry || false);
      }
    }, [props.showBathymetry]);

    // Phase 9: Underwater camera mode and depth fog/lighting
    useEffect(() => {
      if (engineRef.current) {
        engineRef.current.setUnderwaterMode(props.depth);
      }
    }, [props.depth]);

    // Expose imperative methods via ref
    useImperativeHandle(ref, () => ({
      flyTo: (preset: string) => engineRef.current?.flyTo(preset),
      resetCamera: () => engineRef.current?.resetCamera(),
      setGridVisible: (v: boolean) => engineRef.current?.setGridVisible(v),
      setColorScale: (palette: string, reverse: boolean) => {
        if (engineRef.current && props.slice) {
          engineRef.current.updateDataSlice(props.slice, palette, reverse);
        }
      },
      setParticlesVisible: (v: boolean) => engineRef.current?.setParticlesVisible(v),
    }), [props.slice]);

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
        style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}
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

        {/* Controls Help Badge */}
        <div style={{
          position: 'absolute',
          bottom: '14px',
          right: '14px',
          background: 'rgba(15, 23, 42, 0.7)',
          backdropFilter: 'blur(8px)',
          padding: '5px 10px',
          borderRadius: '5px',
          border: '1px solid rgba(255, 255, 255, 0.06)',
          fontSize: '10px',
          color: 'var(--text-dim)',
          zIndex: 10,
          display: 'flex',
          gap: '12px',
        }}>
          <span>🖱️ Drag: Orbit</span>
          <span>⇧+Drag: Pan</span>
          <span>Scroll: Zoom</span>
        </div>

        {/* Phase 9: Depth Ruler HUD Overlay */}
        <DepthRuler depthMeters={props.depth} />
      </div>
    );
  }
);
