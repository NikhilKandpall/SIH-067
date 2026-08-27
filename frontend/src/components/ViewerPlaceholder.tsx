import React, { useRef } from 'react';
import { VariableKey, ScientificSlice } from '../types/contracts';
import { VARIABLE_REGISTRY } from '../types/variables';
import { Compass, Crosshair, Navigation, Sparkles } from 'lucide-react';

interface ViewerPlaceholderProps {
  variable: VariableKey;
  depthMeters: number;
  timeIso: string;
  slice: ScientificSlice | null;
  isLoading: boolean;
  onProbeCoordinate: (lat: number, lon: number) => void;
}

export const ViewerPlaceholder: React.FC<ViewerPlaceholderProps> = ({
  variable,
  depthMeters,
  timeIso,
  slice,
  isLoading,
  onProbeCoordinate
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const meta = VARIABLE_REGISTRY[variable];

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    // Map viewport coordinates into Indian Ocean geographic domain (-15 to 25 Lat, 45 to 100 Lon)
    const lat = 25.0 - y * (25.0 - (-15.0));
    const lon = 45.0 + x * (100.0 - 45.0);

    onProbeCoordinate(Math.round(lat * 10) / 10, Math.round(lon * 10) / 10);
  };

  return (
    <section
      aria-label="3D Ocean Visualization Area"
      ref={containerRef}
      onClick={handleCanvasClick}
      className="glass-panel-glow"
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        cursor: 'crosshair',
        background: 'radial-gradient(ellipse at center, #082f49 0%, #030712 75%)'
      }}
    >
      {/* Background Radar / Lat-Lon Reticle Grid Lines */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(to right, rgba(56, 189, 248, 0.07) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(56, 189, 248, 0.07) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        pointerEvents: 'none'
      }} />

      {/* Indian Ocean Basin Watermark Silhouette Indicator */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        background: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(8px)',
        padding: '6px 12px',
        borderRadius: '6px',
        border: '1px solid var(--border-subtle)',
        fontSize: '11px',
        zIndex: 5
      }}>
        <Navigation size={13} color="#38bdf8" />
        <span className="mono" style={{ color: 'var(--text-muted)' }}>INDIAN OCEAN BASIN</span>
        <span className="mono" style={{ color: '#06b6d4', fontWeight: 700 }}>[45°E – 100°E | 15°S – 25°N]</span>
      </div>

      {/* Camera Orientation HUD */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        background: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(8px)',
        padding: '6px 12px',
        borderRadius: '6px',
        border: '1px solid var(--border-subtle)',
        fontSize: '11px',
        zIndex: 5
      }}>
        <Compass size={13} color="#38bdf8" />
        <span className="mono" style={{ color: 'var(--text-muted)' }}>VIEW:</span>
        <span className="mono" style={{ color: '#38bdf8', fontWeight: 600 }}>NADIR / 3D ORBITAL</span>
      </div>

      {/* Central Viewport Information HUD */}
      <div style={{
        position: 'relative',
        zIndex: 4,
        textAlign: 'center',
        padding: '24px 32px',
        maxWidth: '500px',
        background: 'rgba(15, 23, 42, 0.65)',
        backdropFilter: 'blur(12px)',
        borderRadius: '12px',
        border: '1px solid rgba(56, 189, 248, 0.2)'
      }}>
        <div style={{
          width: 56,
          height: 56,
          margin: '0 auto 16px auto',
          borderRadius: '50%',
          background: 'rgba(6, 182, 212, 0.1)',
          border: '1px solid rgba(6, 182, 212, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Crosshair size={28} color="#06b6d4" />
        </div>

        <h3 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 6px 0', letterSpacing: '-0.01em' }}>
          3D Ocean Viewport Workspace
        </h3>
        
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5, margin: '0 0 16px 0' }}>
          Interactive coordinate probing active. Click anywhere on the viewport grid to sample physical parameters at depth <span style={{ color: '#38bdf8', fontWeight: 600 }}>{depthMeters} m</span>.
        </p>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px',
          fontSize: '11px'
        }}>
          <div className="glass-panel" style={{ padding: '4px 10px' }}>
            <span style={{ color: 'var(--text-dim)' }}>FIELD: </span>
            <span className="mono" style={{ color: '#38bdf8', fontWeight: 700 }}>{meta.name}</span>
          </div>
          <div className="glass-panel" style={{ padding: '4px 10px' }}>
            <span style={{ color: 'var(--text-dim)' }}>DEPTH: </span>
            <span className="mono" style={{ color: '#38bdf8', fontWeight: 700 }}>{depthMeters} m</span>
          </div>
          <div className="glass-panel" style={{ padding: '4px 10px' }}>
            <span style={{ color: 'var(--text-dim)' }}>TIME: </span>
            <span className="mono" style={{ color: '#38bdf8', fontWeight: 700 }}>{timeIso.split('T')[0]}</span>
          </div>
          {slice && (
            <div className="glass-panel" style={{ padding: '4px 10px' }}>
              <span style={{ color: 'var(--text-dim)' }}>GRID: </span>
              <span className="mono" style={{ color: '#34d399', fontWeight: 700 }}>
                {slice.resolution.rows}×{slice.resolution.cols} ({slice.minObserved} to {slice.maxObserved} {meta.units})
              </span>
            </div>
          )}
        </div>

        {isLoading && (
          <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '11px', color: '#fbbf24' }}>
            <Sparkles size={13} className="animate-spin" />
            <span>Interpolating 2D spatial slice from simulation engine...</span>
          </div>
        )}
      </div>

      {/* Coordinate Crosshairs at center */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '180px',
        height: '180px',
        border: '1px dashed rgba(56, 189, 248, 0.15)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />
    </section>
  );
};
