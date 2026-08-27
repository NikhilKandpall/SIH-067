/**
 * OceanViewer — React wrapper around the pure Three.js OceanViewerEngine.
 * 
 * Props-driven interface that isolates the 3D engine lifecycle from React.
 * The engine is mounted once into a ref container and controlled via
 * imperative calls rather than re-renders.
 */

import React, { useRef, useEffect, useCallback, useImperativeHandle, forwardRef } from 'react';
import { OceanViewerEngine, CAMERA_PRESETS } from './OceanViewerEngine';
import { VariableKey } from '../types/contracts';
import { RotateCcw, MapPin, Navigation } from 'lucide-react';

export interface OceanViewerProps {
  dataset: string;
  variable: VariableKey;
  depth: number;
  time: string;
  showCurrents: boolean;
  showArgo: boolean;
  onProbeCoordinate?: (lat: number, lon: number) => void;
}

export interface OceanViewerHandle {
  flyTo: (preset: string) => void;
  resetCamera: () => void;
  setGridVisible: (visible: boolean) => void;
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

    // Expose imperative methods via ref
    useImperativeHandle(ref, () => ({
      flyTo: (preset: string) => engineRef.current?.flyTo(preset),
      resetCamera: () => engineRef.current?.resetCamera(),
      setGridVisible: (v: boolean) => engineRef.current?.setGridVisible(v),
    }), []);

    const handleReset = useCallback(() => {
      engineRef.current?.resetCamera();
    }, []);

    const handleFlyTo = useCallback((preset: string) => {
      engineRef.current?.flyTo(preset);
    }, []);

    // Click-to-probe: map viewport click → geographic coordinates
    const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
      if (!containerRef.current || !props.onProbeCoordinate) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      // Map viewport fractional position to Indian Ocean domain
      const lon = 45.0 + x * 55.0;
      const lat = 25.0 - y * 40.0;

      props.onProbeCoordinate(
        Math.round(lat * 10) / 10,
        Math.round(lon * 10) / 10
      );
    }, [props.onProbeCoordinate]);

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
      </div>
    );
  }
);
